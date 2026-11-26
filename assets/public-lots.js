/* Public snapshot only includes map fields, never audit entries or contact data. */
(function(root){
  const fields=['id','lotNumber','status','x','y','w','h','rotation','stampScale','stampOffsetX','stampOffsetY','points','geometryType'];
  function clean(lot){
    const result={};
    fields.forEach(k=>{if(lot[k]!==undefined)result[k]=lot[k];});
    if(result.points)result.points=result.points.map(p=>({x:p.x,y:p.y}));
    return result;
  }
  function decode(data){
    if(!data || data.schemaVersion!==1 || typeof data.lotsJson!=='string')throw new Error('Invalid public snapshot.');
    const lots=JSON.parse(data.lotsJson);
    if(!Array.isArray(lots))throw new Error('Invalid public lots.');
    const overrides=data.statusOverrides || {};
    return lots.map(l=>Object.prototype.hasOwnProperty.call(overrides,l.id)?{...l,status:overrides[l.id]}:l);
  }
  function create(db,serverTimestamp){
    const ref=db.collection('public').doc('masterplan');
    let read;
    return {
      readOnce(){
        if(!read)read=ref.get({source:'server'}).then(s=>{
          if(!s.exists)throw new Error('The public map has not been published yet.');
          return decode(s.data());
        });
        return read;
      },
      publish(current,changed,deleted,role='full',history){
        if(!['full','statusEditor'].includes(role))return Promise.reject(new Error('Admin access required.'));
        if(role==='statusEditor' && (changed.length!==1 || deleted.length))return Promise.reject(new Error('Status Editors can only change one lot status at a time.'));
        if(changed.length+deleted.length>499)return Promise.reject(new Error('Maximum 499 lot changes per save, plus the public snapshot.'));
        return db.runTransaction(async tx=>{
          const snapshot=await tx.get(ref);
          const audits=[];
          if(history){
            const names=['Mr. Mohammed Aldossary','Mohammad Ali','Engr. Mahdy Albasher','Ahmed Elgohary'];
            if(!names.includes(history.requestedBy) || typeof history.notes!=='string' || history.notes.length>1000)throw new Error('Choose a requester and keep notes under 1,000 characters.');
            if(changed.length>8)throw new Error('Save at most 8 lots at a time when recording history.');
            for(const lot of changed){
              const original=await tx.get(db.collection('lots').doc(lot.id));
              const oldStatus=original.exists?original.data().status:'new';
              if(oldStatus!==lot.status)audits.push({lotId:lot.id,lotNumber:lot.lotNumber,block:lot.block,oldStatus,newStatus:lot.status,requestedBy:history.requestedBy,notes:history.notes,changedBy:history.changedBy,changedAt:serverTimestamp()});
            }
          }
          if(role==='statusEditor'){
            if(!snapshot.exists)throw new Error('Full Admin must publish the public map first.');
            const lot=changed[0],lotRef=db.collection('lots').doc(lot.id);
            const original=await tx.get(lotRef);
            if(!original.exists)throw new Error('Status Editors cannot create lots.');
            if(!['available','rented','reserved','unverified'].includes(lot.status))throw new Error('Invalid status.');
            const before={...original.data()},after={...lot};
            delete before.status;delete after.status;
            const keys=new Set([...Object.keys(before),...Object.keys(after)]);
            if([...keys].some(k=>JSON.stringify(before[k])!==JSON.stringify(after[k])))throw new Error('Status Editors cannot change lot details, boundaries or stamps.');
            const data=snapshot.data();
            const statusOverrides={...(data.statusOverrides||{}),[lot.id]:lot.status};
            tx.update(lotRef,{status:lot.status});
            tx.update(ref,{statusOverrides,lastStatusLotId:lot.id,updatedAt:serverTimestamp()});
            audits.forEach(entry=>tx.set(db.collection('auditLog').doc(),entry));
            return decode({...data,statusOverrides});
          }
          // Merge only this admin's changes into the latest published snapshot.
          // Transaction retries prevent two editors from losing unrelated changes.
          const lots=new Map((snapshot.exists?decode(snapshot.data()):current.map(clean)).map(l=>[l.id,l]));
          changed.forEach(l=>lots.set(l.id,clean(l)));
          deleted.forEach(id=>lots.delete(id));
          const lotsJson=JSON.stringify([...lots.values()]);
          if(new TextEncoder().encode(lotsJson).length>900000)throw new Error('Public snapshot exceeds the safe size limit. Nothing was saved.');
          changed.forEach(l=>tx.set(db.collection('lots').doc(l.id),l));
          deleted.forEach(id=>tx.delete(db.collection('lots').doc(id)));
          tx.set(ref,{schemaVersion:1,lotsJson,lotCount:lots.size,statusOverrides:{},lastStatusLotId:'',updatedAt:serverTimestamp?serverTimestamp():new Date().toISOString()});
          audits.forEach(entry=>tx.set(db.collection('auditLog').doc(),entry));
          return [...lots.values()];
        });
      }
    };
  }
  root.PublicLots={create,clean,decode};
  if(typeof module!=='undefined')module.exports=root.PublicLots;
})(typeof window==='undefined'?globalThis:window);
