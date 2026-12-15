const A4={portrait:{w:210,h:297},landscape:{w:297,h:210}},PASS_RATIO=1774/887,PRINT_MARGIN=10,CUT_GAP=3;
const layoutInput=document.getElementById('print-layout'),customWrap=document.getElementById('custom-size-wrap'),customWidth=document.getElementById('custom-width'),previewCanvas=document.getElementById('print-preview');
function printLayout(){
 const mode=layoutInput.value;
 if(mode==='natural')return{orientation:'portrait',w:156,h:156/PASS_RATIO,cols:1,rows:4,label:'Натуральный размер'};
 if(mode==='large')return{orientation:'portrait',w:180,h:180/PASS_RATIO,cols:1,rows:3,label:'Увеличенный размер'};
 if(mode==='compact')return{orientation:'landscape',w:66.5,h:66.5/PASS_RATIO,cols:4,rows:2,label:'Компактная раскладка'};
 const w=Math.min(190,Math.max(40,Number(customWidth.value)||120)),h=w/PASS_RATIO;
 const candidates=Object.entries(A4).map(([orientation,p])=>{const cols=Math.floor((p.w-2*PRINT_MARGIN+CUT_GAP)/(w+CUT_GAP)),rows=Math.floor((p.h-2*PRINT_MARGIN+CUT_GAP)/(h+CUT_GAP));return{orientation,w,h,cols,rows,capacity:Math.max(0,cols)*Math.max(0,rows)}}).sort((a,b)=>b.capacity-a.capacity);
 return{...candidates[0],label:'Свой размер'};
}
function layoutPositions(layout){
 const page=A4[layout.orientation],count=Math.max(1,layout.cols*layout.rows),gridW=layout.cols*layout.w+(layout.cols-1)*CUT_GAP,gridH=layout.rows*layout.h+(layout.rows-1)*CUT_GAP;
 const left=(page.w-gridW)/2,top=(page.h-gridH)/2;
 return Array.from({length:count},(_,i)=>({x:left+(i%layout.cols)*(layout.w+CUT_GAP),y:top+Math.floor(i/layout.cols)*(layout.h+CUT_GAP)}));
}
async function updatePrintPreview(){
 await Promise.all([passTemplate.decode(),vipTemplate.decode()]);
 customWrap.hidden=layoutInput.value!=='custom';const l=printLayout(),perPage=l.cols*l.rows,totalPages=Math.ceil(guests.length/perPage),page=A4[l.orientation],positions=layoutPositions(l);
 const summary=document.getElementById('print-summary');
 if(!l.capacity&&layoutInput.value==='custom'){summary.textContent='Выбранная ширина не помещается на лист A4. Уменьшите размер.';return}
 summary.textContent=`${l.label}: ${l.w.toFixed(1)} × ${l.h.toFixed(1)} мм · ${perPage} на листе · ${totalPages} листов A4 (${l.orientation==='portrait'?'книжная':'альбомная'} ориентация).`;
 const scale=3,ctx=previewCanvas.getContext('2d');previewCanvas.width=page.w*scale;previewCanvas.height=page.h*scale;previewCanvas.style.aspectRatio=`${page.w}/${page.h}`;ctx.fillStyle='#fff';ctx.fillRect(0,0,previewCanvas.width,previewCanvas.height);
 ctx.setLineDash([5,4]);ctx.strokeStyle='#7d7159';ctx.lineWidth=1.5;
 positions.forEach((p,i)=>{const x=p.x*scale,y=p.y*scale,w=l.w*scale,h=l.h*scale;ctx.strokeRect(x,y,w,h);if(i<guests.length){drawTicket(guests[i]);ctx.drawImage(document.getElementById('ticket'),x,y,w,h)}});ctx.setLineDash([]);
}
layoutInput.addEventListener('change',updatePrintPreview);customWidth.addEventListener('input',updatePrintPreview);
document.getElementById('download-pdf').addEventListener('click',async()=>{
 const button=document.getElementById('download-pdf'),status=document.getElementById('print-status');
 if(!window.jspdf?.jsPDF){status.textContent='Не удалось загрузить создание PDF. Проверьте подключение к интернету и обновите страницу.';return}
 const l=printLayout(),perPage=l.cols*l.rows,totalPages=Math.ceil(guests.length/perPage),page=A4[l.orientation];button.disabled=true;status.textContent='Собираем PDF…';
 try{
  await Promise.all([passTemplate.decode(),vipTemplate.decode()]);const {jsPDF}=window.jspdf,pdf=new jsPDF({orientation:l.orientation,unit:'mm',format:'a4',compress:true}),positions=layoutPositions(l),canvas=document.getElementById('ticket');
  for(let i=0;i<guests.length;i++){
   if(i>0&&i%perPage===0)pdf.addPage('a4',l.orientation);
   const g=guests[i],slot=positions[i%perPage];drawTicket(g);pdf.addImage(canvas.toDataURL('image/jpeg',.9),'JPEG',slot.x,slot.y,l.w,l.h,undefined,'FAST');
   pdf.setDrawColor(120,110,90);pdf.setLineDashPattern([1,1],0);pdf.rect(slot.x,slot.y,l.w,l.h);
   status.textContent=`Подготовлено ${i+1} из ${guests.length} пропусков…`;
  }
  pdf.save('Chicago_passes_A4.pdf');status.textContent=`PDF готов: ${totalPages} листов, ${guests.length} пропусков. Печатайте в масштабе 100%.`;
 }catch(error){status.textContent='Не удалось сформировать PDF. Попробуйте ещё раз.'}
 finally{button.disabled=false}
});
Promise.all([passTemplate.decode(),vipTemplate.decode()]).then(updatePrintPreview).catch(()=>{document.getElementById('print-summary').textContent='Не удалось загрузить шаблон пропуска для предпросмотра.'});
