/* Pure merge helper: existing records always win; repeated imports add nothing. */
function prepareLotNumberImport(current, incoming) {
  const lots=current.slice();let added=0;
  const ids=new Set(current.map(l=>l.id));
  for(const lot of incoming){
    if(!lot || typeof lot.id!=='string' || !/^\d+$/.test(String(lot.lotNumber)) ||
       !['available','reserved','rented','unverified'].includes(lot.status) ||
       !['x','y','w','h'].every(k=>Number.isFinite(lot[k])) || lot.w<=0 || lot.h<=0){
      throw new Error('Invalid lot-number record');
    }
    const cx=lot.x+lot.w/2,cy=lot.y+lot.h/2;
    const present=ids.has(lot.id) || lots.some(l=>String(l.lotNumber)===String(lot.lotNumber) &&
      cx>=l.x-12 && cx<=l.x+l.w+12 && cy>=l.y-12 && cy<=l.y+l.h+12);
    if(present)continue;
    lots.push({...lot});ids.add(lot.id);added++;
  }
  return {lots,added};
}
if(typeof window!=='undefined')window.prepareLotNumberImport=prepareLotNumberImport;
if(typeof module!=='undefined')module.exports=prepareLotNumberImport;
