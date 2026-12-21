const el=id=>document.getElementById(id);
const vip={'CHI-019':'VIP-003','CHI-031':'VIP-002','CHI-049':'VIP-001','CHI-052':'VIP-004'};
const positions=[[78,41],[78.5,69],[23,34],[23,52],[22,74]];
let guests=[],selected;
const input=el('name'),room=el('room');
function button(parent,label,click){
 const b=document.createElement('button');
 b.textContent=label;b.onclick=click;parent.append(b);return b;
}
function show(n){
 const [x,y]=positions[n-1]||[50,50];
 const clamp=v=>Math.min(50,Math.max(-50,v));
 room.style.transform=n?'translate('+clamp(100-2*x)+'%,'+clamp(100-2*y)+'%) scale(2)':'none';
 document.querySelectorAll('[data-table]').forEach(b=>{
   b.setAttribute('aria-pressed',+b.dataset.table===n);
   b.classList.toggle('own',+b.dataset.table===selected?.table);
 });
 const people=el('people');
 people.replaceChildren();
 el('heading').textContent=n?'Стол № '+n:'План рассадки';
 if(!n){people.textContent='Нажмите на стол, чтобы узнать, кто за ним сидит.';return}
 for(const g of guests.filter(g=>g.table===n)){
   const row=document.createElement('div');
   row.textContent=g.name;
   if(g===selected){row.className='you';row.textContent+=' · Вы'}
   people.append(row);
 }
}
function select(g){
 selected=g;input.value=g.name;el('results').replaceChildren();el('status').textContent='';
 el('valid').textContent='✓ Вы в списке! Пропуск № '+(vip[g.id]||g.id)+' действителен.';
 el('mine').textContent=g.table?'Ваш стол № '+g.table:'Стол уточняется';
 el('confirm').hidden=false;
 show(g.table||0);el('confirm').scrollIntoView({block:'start'});
}
function search(){
 selected=null;el('confirm').hidden=true;show(0);
 const normalize=s=>s.toLowerCase().replaceAll('ё','е').replace(/\s+/g,' ').trim();
 const q=normalize(input.value),results=el('results');
 results.replaceChildren();el('status').textContent='';
 if(q.length<2)return;
 for(const g of guests){
   const name=normalize(g.name);
   if(name.includes(q)||name.replace('кочанов','качанов').includes(q))
     button(results,g.name,()=>select(g));
 }
 if(!results.children.length)el('status').textContent='Совпадений нет. Проверьте написание имени.';
}
input.disabled=true;
el('status').textContent='Загружаем список…';
fetch('guests.json?v=5',{cache:'no-store'}).then(r=>r.json()).then(data=>{
 guests=data.guests;
 positions.forEach(([x,y],i)=>{
   for(const parent of [room,el('controls')]){
     const b=button(parent,i+1,()=>show(i+1));
     b.dataset.table=i+1;b.setAttribute('aria-label','Стол № '+(i+1));
     b.style.left=x+'%';b.style.top=y+'%';
   }
 });
 el('all').onclick=()=>show(0);
 input.disabled=false;input.oninput=search;search();
}).catch(()=>el('status').textContent='Список не загрузился. Обновите страницу.');
