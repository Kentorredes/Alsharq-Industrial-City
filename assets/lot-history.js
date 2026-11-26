/* Runtime Excel export. Only the explicit report columns enter the workbook. */
(function(root){
  'use strict';
  const names=['Mr. Mohammed Aldossary','Mohammad Ali','Engr. Mahdy Albasher','Ahmed Elgohary'];
  function mountFields(overlay,ar){
    let box=overlay.querySelector('.request-fields');
    if(!box){box=document.createElement('div');box.className='request-fields';overlay.querySelector('.modal .row').before(box);}
    box.replaceChildren();
    const label=document.createElement('label'),select=document.createElement('select');
    label.className='fieldLabel';label.textContent=ar?'بناءً على طلب':'Requested by';
    select.id=overlay.id+'Requester';label.htmlFor=select.id;select.dataset.requester='';
    select.add(new Option(ar?'اختر الاسم':'Choose a name',''));
    names.forEach(name=>select.add(new Option(name,name)));
    const remarkLabel=document.createElement('label'),remarks=document.createElement('textarea');
    remarkLabel.className='fieldLabel';remarkLabel.textContent=ar?'ملاحظات (اختياري)':'Remarks (optional)';
    remarks.id=overlay.id+'Remarks';remarkLabel.htmlFor=remarks.id;remarks.dataset.remarks='';
    remarks.maxLength=1000;remarks.rows=3;
    remarks.style.cssText='width:100%;box-sizing:border-box;padding:10px;font:inherit;border:1px solid #bfc2dc;border-radius:6px;resize:vertical';
    const hint=document.createElement('p');hint.className='sub';hint.textContent=ar?'يُحفظ اسم مقدم الطلب والملاحظات مع تغيير الحالة في السجل.':'Requester and remarks are recorded with the status change.';
    const error=document.createElement('p');error.dataset.requestError='';error.setAttribute('role','alert');error.style.color='#a32323';
    box.append(label,select,remarkLabel,remarks,hint,error);
  }
  function readFields(overlay){
    const select=overlay.querySelector('[data-requester]'),remarks=overlay.querySelector('[data-remarks]');
    select.required=true;
    if(!select.reportValidity() || !remarks.reportValidity())return null;
    return {requestedBy:select.value,notes:remarks.value.trim()};
  }
  function formError(overlay,message){overlay.querySelector('[data-request-error]').textContent=message || '';}
  function ask(){
    return new Promise(resolve=>{
      const ar=document.documentElement.lang==='ar';
      const dialog=document.createElement('dialog');
      dialog.style.cssText='width:min(420px,90vw);box-sizing:border-box;border:1px solid #bbb;border-radius:12px;padding:24px;color:#292954;z-index:10000';
      const form=document.createElement('form');form.method='dialog';
      const title=document.createElement('h2');title.textContent=ar?'\u062a\u0641\u0627\u0635\u064a\u0644 \u0637\u0644\u0628 \u0627\u0644\u062a\u063a\u064a\u064a\u0631':'Change request';form.append(title);
      const label=document.createElement('label');label.textContent=ar?'\u0628\u0646\u0627\u0621\u064b \u0639\u0644\u0649 \u0637\u0644\u0628':'Requested by';label.htmlFor='historyRequester';form.append(label);
      const select=document.createElement('select');select.id='historyRequester';select.required=true;
      select.style.cssText='display:block;width:100%;margin:8px 0 20px;padding:12px;font:inherit';
      select.add(new Option(ar?'\u0627\u062e\u062a\u0631 \u0627\u0644\u0627\u0633\u0645':'Choose a name',''));
      names.forEach(name=>select.add(new Option(name,name)));form.append(select);
      const notesLabel=document.createElement('label');notesLabel.htmlFor='historyNotes';notesLabel.textContent=ar?'\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)':'Notes (optional)';form.append(notesLabel);
      const notes=document.createElement('textarea');notes.id='historyNotes';notes.maxLength=1000;notes.rows=3;notes.style.cssText='display:block;width:100%;box-sizing:border-box;margin:8px 0 20px;padding:10px;font:inherit';form.append(notes);
      const cancel=document.createElement('button');cancel.type='button';cancel.textContent=ar?'\u0625\u0644\u063a\u0627\u0621':'Cancel';cancel.className='ghostBtn';
      const save=document.createElement('button');save.type='submit';save.textContent=ar?'\u062d\u0641\u0638 \u0627\u0644\u062a\u063a\u064a\u064a\u0631':'Save change';save.className='ghostBtn';save.style.marginInlineStart='12px';
      form.append(cancel,save);dialog.append(form);document.body.append(dialog);
      const finish=value=>{dialog.close();dialog.remove();resolve(value);};
      cancel.onclick=()=>finish(null);dialog.addEventListener('cancel',e=>{e.preventDefault();finish(null);});
      form.onsubmit=e=>{e.preventDefault();if(form.reportValidity())finish({requestedBy:select.value,notes:notes.value.trim()});};
      dialog.showModal();select.focus();
    });
  }
  const xml=v=>String(v==null?'':v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  function isAvailability(e){return ['available','reserved','rented','unverified'].includes(e.oldStatus) && ['available','reserved','rented','unverified'].includes(e.newStatus) && e.oldStatus!==e.newStatus;}
  function rows(entries){
    return entries.map(e=>{
      const date=e.changedAt && typeof e.changedAt.toDate==='function'?e.changedAt.toDate():null;
      const serial=date && Number.isFinite(date.getTime())?(date.getTime()+10800000)/86400000+25569:null;
      return [String(e.lotNumber || ''),e.oldStatus==='new'?'New lot':e.oldStatus,e.newStatus,e.requestedBy || 'Not recorded',serial===null?'':Math.floor(serial),serial===null?'':serial-Math.floor(serial),e.notes || ''];
    });
  }
  async function workbook(entries,type='blob'){
    entries=entries.filter(isAvailability);
    const zip=new root.JSZip();
    const headers=['Lot number','Previous status','New status','Requested by','Date (Saudi Arabia)','Time (Saudi Arabia)','Notes'];
    const values=[headers,...rows(entries)],end=values.length;
    const rowHeight=row=>Math.max(30,Math.min(409,18*String(row[6]).split('\n').reduce((n,line)=>n+Math.max(1,Math.ceil(line.length/65)),0)));
    const cells=values.map((row,r)=>'<row r="'+(r+1)+'" ht="'+(r===0?36:rowHeight(row))+'" customHeight="1">'+row.map((v,c)=>{
      const ref=String.fromCharCode(65+c)+(r+1),style=r===0?1:c===4?2:c===5?3:0;
      return typeof v==='number'?`<c r="${ref}" s="${style}"><v>${v}</v></c>`:`<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
    }).join('')+'</row>').join('');
    zip.file('[Content_Types].xml','<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
    zip.file('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
    zip.file('xl/workbook.xml','<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Lot history" sheetId="1" r:id="rId1"/></sheets></workbook>');
    zip.file('xl/_rels/workbook.xml.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
    zip.file('xl/styles.xml','<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="yyyy-mm-dd"/><numFmt numFmtId="165" formatCode="hh:mm:ss"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF343887"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>');
    zip.file('xl/worksheets/sheet1.xml',`<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><dimension ref="A1:G${end}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="3" width="19" customWidth="1"/><col min="4" max="4" width="30" customWidth="1"/><col min="5" max="6" width="23" customWidth="1"/><col min="7" max="7" width="60" customWidth="1"/></cols><sheetData>${cells}</sheetData><autoFilter ref="A1:G${end}"/></worksheet>`);
    if(end>1){
      const path='xl/worksheets/sheet1.xml';
      const sheet=await zip.file(path).async('string');
      const validation=`<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" errorTitle="Choose a requester" error="Select a name from the list." sqref="D2:D${end}"><formula1>${xml('"'+names.join(',')+'"')}</formula1></dataValidation></dataValidations>`;
      zip.file(path,sheet.replace('</worksheet>',validation+'</worksheet>'));
    }
    if(root.ModificationLog)await root.ModificationLog.apply(zip,entries,names,xml);
    return zip.generateAsync({type,compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }
  async function download(entries){
    const blob=await workbook(entries),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='Al-Sharq-Lot-History-'+new Date().toISOString().slice(0,10)+'.xlsx';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  root.LotHistory={isAvailability,names,ask,rows,workbook,download,mountFields,readFields,formError};
  if(typeof module!=='undefined')module.exports=root.LotHistory;
})(typeof window==='undefined'?globalThis:window);
