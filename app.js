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
const passTemplate=new Image();passTemplate.src='assets/pass-template.png';
function drawTicket(g){
const c=$('ticket');c.width=1774;c.height=887;const x=c.getContext('2d');
x.drawImage(passTemplate,0,0,c.width,c.height);
x.save();x.beginPath();x.ellipse(887,479,194,242,0,0,Math.PI*2);x.clip();
x.drawImage(portrait,portrait.width*.55,0,portrait.width*.43,portrait.height,689,230,396,500);x.restore();
x.textAlign='center';x.fillStyle='#25271e';
function text(t,cx,cy,size,width){do{x.font='bold '+size+'px Georgia';if(x.measureText(t).width<=width)break;size--}while(size>12);x.fillText(t,cx,cy)}
g.name.split(' ').forEach((part,i)=>text(part,360,447+i*59,37,430));
x.fillStyle='#235b39';text(g.id,451,280,25,158);text(g.id,1514,692,25,158);
x.fillStyle='#25271e';
const words=(g.message||'').split(' ');let lines=[],line='';x.font='bold 19px Georgia';
for(const word of words){const test=line?line+' '+word:word;if(x.measureText(test).width>420&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);
lines.forEach((s,i)=>text(s,1382,722+i*21,19,420));
}
$('form').onsubmit=async e=>{e.preventDefault();if(!selected)return;const guest=selected;$('issue').disabled=true;$('status').textContent='Готовим Ваш пропуск…';
try{await document.fonts.ready;await Promise.all([portrait.decode(),passTemplate.decode()]);drawTicket(guest);$('greeting').textContent=guest.greeting;$('message').textContent=guest.message;$('result').hidden=false;$('status').textContent='Пропуск готов.';$('result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}catch{$('status').textContent='Не удалось загрузить изображение. Попробуйте ещё раз.'}finally{$('issue').disabled=!selected}};
$('download').onclick=()=>{$('ticket').toBlob(blob=>{if(!blob)return;const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='Chicago-'+selected.id+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)},'image/png')};
