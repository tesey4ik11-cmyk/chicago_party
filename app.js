let guests=[
{id:'VIP-002',name:'Паномаренко Маргарита Александровна',greeting:'Маргарита Александровна, Вам пропуск?',message:'Вас пропустят куда угодно. Но такую купюру приятно оставить на память.',status:'ОСОБЫЙ СТАТУС'},
{id:'VIP-001',name:'Паноморенко Владимир Михайлович',greeting:'Добро пожаловать, глава семьи.',message:'Вам открыты все двери. Это Вы решаете, кого сюда пропускать.',status:'ГЛАВА СЕМЬИ'},
{id:'VIP-003',name:'Бурец Никита',greeting:'Никита, какие формальности?',message:'Для Вас все двери открыты. Проходите, семья уже ждёт.',status:'ДОВЕРЕННОЕ ЛИЦО'},
{id:'VIP-004',name:'Вешкина Виктория',greeting:'Виктория, Вам открыты все двери.',message:'Охрана предупреждена. Ваше присутствие — лучшее украшение вечера.',status:'ОСОБАЯ ГОСТЬЯ'}];
const $=id=>document.getElementById(id);
const normalize=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
const copyForRole=role=>{
 const r=role.toLocaleLowerCase('ru');
 if(r.includes('директор')) return {status:'РУКОВОДСТВО',greeting:'Добро пожаловать, глава команды.',message:'Ваш пропуск открывает двери быстрее любого распоряжения.'};
 if(r.includes('бухгалтер')) return {status:'ФИНАНСОВЫЙ КРУГ',greeting:'Ваша бухгалтерия одобрена.',message:'Баланс вечера сходится: танцы, джаз и только свои.'};
 if(r.includes('водител')) return {status:'СЛУЖБА ДОСТАВКИ',greeting:'Машина у входа, пропуск в руках.',message:'Доставьте себя на вечеринку — остальное организуем мы.'};
 if(r.includes('кадр')) return {status:'КАДРОВЫЙ КРУГ',greeting:'Ваше имя в списке без исправлений.',message:'Вы официально допущены к неофициальной части вечера.'};
 if(r.includes('инженер')||r.includes('мастер')||r.includes('геодез')) return {status:'ТЕХНИЧЕСКИЙ КРУГ',greeting:'Схема вечера согласована.',message:'Все линии ведут в клуб «Чикаго». Ваша — тоже.'};
 if(r.includes('охран')||r.includes('защит')) return {status:'БЕЗОПАСНОСТЬ',greeting:'Охрана уже знает ваше имя.',message:'Вход без лишних вопросов. Вопросы оставим до тоста.'};
 if(r.includes('убор')) return {status:'ЗОЛОТОЙ ФОНД',greeting:'Для вас — красная дорожка.',message:'После такой ночи даже порядок захочет танцевать.'};
 if(r.includes('юрист')) return {status:'ЮРИДИЧЕСКИЙ КРУГ',greeting:'Все формальности соблюдены.',message:'Это приглашение составлено так, что отказаться невозможно.'};
 return {status:'ТОЛЬКО СВОИ',greeting:'Ваш пропуск готов.',message:'Вас ждут джаз, танцы и закрытая вечеринка без посторонних.'};
};
const enrich=g=>Object.assign(g,copyForRole(g.role||''));
let selected=null;
const portrait=new Image();portrait.src='assets/boss.png';
fetch('guests.json').then(response=>response.ok?response.json():null).then(data=>{if(data&&Array.isArray(data.guests)&&data.guests.length) guests=data.guests.map(enrich)}).catch(()=>{});
$('name').addEventListener('input',()=>{
selected=null;$('issue').disabled=true;$('results').replaceChildren();$('result').hidden=true;
const q=normalize($('name').value);if(q.length<2){$('name').setAttribute('aria-expanded','false');return}
const matches=guests.filter(g=>normalize(g.name).includes(q));
for(const g of matches){const button=document.createElement('button');button.type='button';button.textContent=g.name;button.onclick=()=>{selected=g;$('name').value=g.name;$('results').replaceChildren();$('name').setAttribute('aria-expanded','false');$('issue').disabled=false};$('results').append(button)}
$('name').setAttribute('aria-expanded',String(matches.length>0));
$('status').textContent=matches.length?'Выберите своё имя из списка.':'Имя пока не найдено в подключённом списке.';
});
function drawTicket(g){
const c=$('ticket'),x=c.getContext('2d');x.fillStyle='#eee1bc';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#282d23';
for(const inset of [12,25,40,52]){x.lineWidth=inset===25?7:2;x.strokeRect(inset,inset,1800-inset*2,850-inset*2)}
x.globalAlpha=.25;x.lineWidth=3;for(let i=0;i<16;i++){x.beginPath();x.arc(120,425,100+i*9,-Math.PI/2,Math.PI/2);x.stroke();x.beginPath();x.arc(1680,425,100+i*9,Math.PI/2,Math.PI*1.5);x.stroke()}x.globalAlpha=1;
x.textAlign='center';x.fillStyle='#20281e';x.font='bold 28px Georgia';x.fillText('FEDERAL RESERVE NOTE',900,52);x.font='bold 92px Georgia';x.fillText('GANGSTER PARTY',900,150);
for(const [a,b] of [[125,140],[1675,140],[125,770],[1675,770]]){x.font='bold 70px Georgia';x.fillText('100',a,b)}
x.save();x.beginPath();x.ellipse(900,440,208,251,0,0,Math.PI*2);x.clip();
x.drawImage(portrait,portrait.width*.55,0,portrait.width*.43,portrait.height,690,185,420,520);x.restore();x.beginPath();x.ellipse(900,440,215,258,0,0,Math.PI*2);x.lineWidth=7;x.stroke();
// engraved panels matching the reference pass
x.lineWidth=3;x.strokeRect(70,235,620,305);x.strokeRect(1110,235,620,305);x.lineWidth=1;x.strokeRect(82,247,596,281);x.strokeRect(1122,247,596,281);
function text(t,cx,cy,size,max=530){while(size>18){x.font='bold '+size+'px Georgia';if(x.measureText(t).width<=max)break;size--}x.fillText(t,cx,cy)}
text('ПРОПУСК ПРИНАДЛЕЖИТ',380,270,31,590);g.name.split(' ').forEach((part,i)=>text(part,380,355+i*58,43,590));
text('ИНДИВИДУАЛЬНАЯ ФРАЗА',380,545,22,590);x.strokeStyle='#282d23';x.lineWidth=2;x.strokeRect(90,555,580,105);
const words=(g.message||'').split(' ');let line='',ly=585;for(const word of words){const test=line?line+' '+word:word;if(x.measureText(test).width>540){text(line,380,ly,20,560);line=word;ly+=26}else line=test}if(line)text(line,380,ly,20,560);
text('НОЧНОЙ КЛУБ',1400,300,42);text('«ЧИКАГО»',1400,365,65);text('29 ДЕКАБРЯ 2026',1400,450,39);text('17:00 · АКТОВЫЙ ЗАЛ',1400,515,36);
x.fillStyle='#235b39';text('НОМЕР ПРОПУСКА',380,705,25,590);text(g.id,380,745,40,590);text(g.status,1400,640,29);
x.fillStyle='#20281e';x.fillRect(250,780,1300,42);x.fillStyle='#eee1bc';x.font='bold 30px Georgia';x.fillText('ONE HUNDRED DOLLARS',900,812);x.fillStyle='#20281e';text('ЭТО ПРИГЛАШЕНИЕ, ОТ КОТОРОГО НЕВОЗМОЖНО ОТКАЗАТЬСЯ',900,755,25,1380);
}
$('form').onsubmit=async e=>{e.preventDefault();if(!selected)return;const guest=selected;$('issue').disabled=true;$('status').textContent='Готовим Ваш пропуск…';
try{await document.fonts.ready;await portrait.decode();drawTicket(guest);$('greeting').textContent=guest.greeting;$('message').textContent=guest.message;$('result').hidden=false;$('status').textContent='Пропуск готов.';$('result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}catch{$('status').textContent='Не удалось загрузить изображение. Попробуйте ещё раз.'}finally{$('issue').disabled=!selected}};
$('download').onclick=()=>{$('ticket').toBlob(blob=>{if(!blob)return;const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='Chicago-'+selected.id+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)},'image/png')};
