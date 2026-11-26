/* Excel report layout based on the supplied Modification Log reference. */
(function(root){
  const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  function apply(zip,entries,names,escape){
    const text=(ref,value,style=0)=>`<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${escape(value)}</t></is></c>`;
    const num=(ref,value,style=0)=>`<c r="${ref}" s="${style}"><v>${value}</v></c>`;
    const headers=['No.','System Admin','Lot No.','Block No.','Remarks','Person In Charge','Date','Time'];
    let body='<row r="1" ht="38" customHeight="1">'+text('A1','Al Sharq Industrial City',4)+'</row>';
    body+='<row r="2" ht="26" customHeight="1">'+text('A2','34358 Dammam, KSA',5)+'</row><row r="3" ht="16" customHeight="1"/>';
    body+='<row r="4" ht="38" customHeight="1">'+text('A4','MODIFICATION LOG',4)+'</row><row r="5" ht="16" customHeight="1"/>';
    body+='<row r="6" ht="30" customHeight="1">'+headers.map((h,i)=>text(String.fromCharCode(65+i)+'6',h,1)).join('')+'</row>';
    entries.forEach((e,i)=>{
      const r=i+7,date=e.changedAt?.toDate?.(),serial=date && Number.isFinite(date.getTime())?(date.getTime()+10800000)/86400000+25569:null;
      const labels={available:'Available',rented:'Rented',reserved:'Reserved',unverified:'Unverified'};
      const status=labels[e.newStatus] || e.newStatus || 'Not recorded';
      const notes=String(e.notes || '').trim(),remarks=notes?status+' — '+notes:status;
      const style=notes?9:({available:6,rented:7,reserved:8}[e.newStatus] || 0);
      const height=Math.min(409,Math.max(28,18*Math.ceil(remarks.length/45)));
      body+=`<row r="${r}" ht="${height}" customHeight="1">`+num('A'+r,i+1)+
        text('B'+r,e.changedByName || e.changedBy || 'Not recorded')+text('C'+r,String(e.lotNumber || ''))+
        text('D'+r,String(e.block || ''))+text('E'+r,remarks,style)+
        text('F'+r,e.requestedBy==='Engr. Mahdy'?'Engr. Mahdy Albasher':e.requestedBy || 'Not recorded')+
        (serial===null?text('G'+r,''):num('G'+r,Math.floor(serial),2))+
        (serial===null?text('H'+r,''):num('H'+r,serial-Math.floor(serial),3))+'</row>';
    });
    const end=Math.max(6,entries.length+6);
    const dropdown=entries.length?`<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="F7:F${end}"><formula1>${escape('"'+names.join(',')+'"')}</formula1></dataValidation></dataValidations>`:'';
    zip.file('xl/worksheets/sheet1.xml',`<worksheet xmlns="${ns}"><dimension ref="A1:H${end}"/><sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="6" topLeftCell="A7" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${[6,32,12,13,48,33,25,12].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${body}</sheetData><autoFilter ref="A6:H${end}"/><mergeCells count="3"><mergeCell ref="A1:H1"/><mergeCell ref="A2:H2"/><mergeCell ref="A4:H4"/></mergeCells>${dropdown}<printOptions horizontalCentered="1"/><pageMargins left="0.25" right="0.25" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup orientation="landscape" paperSize="9" fitToWidth="1" fitToHeight="0"/></worksheet>`);
    const font=(size,bold,color)=>`<font><sz val="${size}"/><name val="Arial"/>${bold?'<b/>':''}<color rgb="FF${color}"/></font>`;
    const xf=(fontId=0,fillId=0,numFmtId=0,borderId=1)=>`<xf numFmtId="${numFmtId}" fontId="${fontId}" fillId="${fillId}" borderId="${borderId}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>`;
    zip.file('xl/styles.xml',`<styleSheet xmlns="${ns}"><numFmts count="2"><numFmt numFmtId="164" formatCode="mmmm d, yyyy"/><numFmt numFmtId="165" formatCode="h:mm"/></numFmts><fonts count="7">${font(12,false,'000000')+font(12,true,'000000')+font(24,true,'000000')+font(14,false,'000000')+font(12,true,'FF0000')+font(12,true,'38761D')+font(12,true,'FF9900')}</fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD9D2E9"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border/><border><left style="thin"><color rgb="FF000000"/></left><right style="thin"><color rgb="FF000000"/></right><top style="thin"><color rgb="FF000000"/></top><bottom style="thin"><color rgb="FF000000"/></bottom></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="10">${xf()+xf(1)+xf(0,0,164)+xf(0,0,165)+xf(2,0,0,0)+xf(3,0,0,0)+xf(4)+xf(5)+xf(6)+xf(0,2)}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`);
    const original=zip.file('xl/workbook.xml');
    return original.async('string').then(content=>zip.file('xl/workbook.xml',content.replace('name="Lot history"','name="Modification Log"')));
  }
  root.ModificationLog={apply};
  if(typeof module!=='undefined')module.exports=root.ModificationLog;
})(typeof window==='undefined'?globalThis:window);
