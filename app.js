let guests=[
{id:'CHI-031',name:'Панаморенко Маргарита Александровна',role:'Генеральный директор',greeting:'Маргарита Александровна, Вам пропуск?',message:'Вас пропустят куда угодно. Но такую купюру приятно оставить на память.',status:'ОСОБЫЙ СТАТУС',passNumber:'VIP-002',vip:true},
{id:'CHI-049',name:'Панаморенко Виталий Михайлович',role:'Генеральный директор',greeting:'Добро пожаловать, глава семьи.',message:'Вам открыты все двери. Это Вы решаете, кого сюда пропускать.',status:'ГЛАВА СЕМЬИ',passNumber:'VIP-001',vip:true},
{id:'CHI-019',name:'Бурец Никита Сергеевич',role:'Коммерческий директор',greeting:'Никита, какие формальности?',message:'Для Вас все двери открыты. Проходите, семья уже ждёт.',status:'ДОВЕРЕННОЕ ЛИЦО',passNumber:'VIP-003',vip:true},
{id:'CHI-052',name:'Вешкина Виктория Владимировна',role:'Исполнительный директор',greeting:'Виктория, Вам открыты все двери.',message:'Охрана предупреждена. Ваше присутствие — лучшее украшение вечера.',status:'ОСОБАЯ ГОСТЬЯ',passNumber:'VIP-004',vip:true}];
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
const vipPasses={'CHI-019':'VIP-003','CHI-031':'VIP-002','CHI-049':'VIP-001','CHI-052':'VIP-004'};
const enrich=g=>Object.assign(g,copyForRole(g.role||''),{message:personalMessages[g.id],passNumber:vipPasses[g.id]||g.id,vip:Boolean(vipPasses[g.id])});
let selected=null;
const portrait=new Image();portrait.src='assets/boss.png?v=3';
fetch('guests.json?v=4',{cache:'no-store'}).then(response=>response.ok?response.json():null).then(data=>{if(data&&Array.isArray(data.guests)&&data.guests.length){guests=data.guests.map(enrich);if(typeof updatePrintPreview==='function')updatePrintPreview()}}).catch(()=>{});
$('name').addEventListener('input',()=>{
selected=null;$('issue').disabled=true;$('results').replaceChildren();$('result').hidden=true;
const q=normalize($('name').value);if(q.length<2){$('name').setAttribute('aria-expanded','false');return}
const matches=guests.filter(g=>normalize(g.name).includes(q));
for(const g of matches){const button=document.createElement('button');button.type='button';button.textContent=g.name;button.onclick=()=>{selected=g;$('name').value=g.name;$('results').replaceChildren();$('name').setAttribute('aria-expanded','false');$('issue').disabled=false};$('results').append(button)}
$('name').setAttribute('aria-expanded',String(matches.length>0));
$('status').textContent=matches.length?'Выберите своё имя из списка.':'Имя пока не найдено в подключённом списке.';
});
const passTemplate=new Image();passTemplate.src='assets/pass-template.png?v=5';
const vipTemplate=new Image();vipTemplate.src='assets/pass-template-vip.png?v=5';
const indeclinableSurnames=new Set(['Красненко','Панаморенко','Панамаренко']);
const explicitDative={
'Бурец Никита Сергеевич':'Бурцу Никите Сергеевичу','Вешкина Виктория Владимировна':'Вешкиной Виктории Владимировне','Красненко Мила Александровна':'Красненко Миле Александровне','Юрлова Юлия Борисовна':'Юрловой Юлии Борисовне','Пешкова Виктория Викторовна':'Пешковой Виктории Викторовне','Адескалица Денис Николаевич':'Адескалице Денису Николаевичу','Лыскова Виктория Сергеевна':'Лысковой Виктории Сергеевне','Рулёва Юлия Анатольевна':'Рулёвой Юлии Анатольевне','Рулева Юлия Анатольевна':'Рулёвой Юлии Анатольевне','Шубина Ксения Александровна':'Шубиной Ксении Александровне','Жданов Павел Николаевич':'Жданову Павлу Николаевичу','Митусова Наталия Геннадьевна':'Митусовой Наталии Геннадьевне','Яремыч Дмитрий Юрьевич':'Яремычу Дмитрию Юрьевичу','Коленченко Игорь Васильевич':'Коленченко Игорю Васильевичу','Дуенко Евгения Вячеславовна':'Дуенко Евгении Вячеславовне'};
function dativeName(full){
 if(explicitDative[full])return explicitDative[full];
 const p=full.split(/\s+/);if(p.length<2)return full;let [surname,first,patronymic]=p;
 if(!indeclinableSurnames.has(surname)){if(/енко$|ко$/.test(surname)){}else if(/ова$/.test(surname))surname=surname.slice(0,-1)+'ой';else if(/ева$/.test(surname))surname=surname.slice(0,-1)+'ой';else if(/ина$/.test(surname))surname=surname.slice(0,-1)+'ой';else if(/ая$/.test(surname))surname=surname.slice(0,-2)+'ой';else if(/ий$/.test(surname))surname=surname.slice(0,-2)+'ому';else if(/ый$/.test(surname))surname=surname.slice(0,-2)+'ому';else if(/ин$/.test(surname))surname+='у';else surname+='у'}
 if(/ия$/.test(first))first=first.slice(0,-1)+'е';else if(/ья$/.test(first))first=first.slice(0,-1)+'е';else if(/я$/.test(first))first=first.slice(0,-1)+'е';else if(/а$/.test(first))first=first.slice(0,-1)+'е';else if(/й$/.test(first))first=first.slice(0,-1)+'ю';else if(/ь$/.test(first))first=first.slice(0,-1)+'и';else first+='у';
 if(patronymic){if(/овна$/.test(patronymic))patronymic=patronymic.slice(0,-4)+'овне';else if(/евна$/.test(patronymic))patronymic=patronymic.slice(0,-4)+'евне';else if(/ична$/.test(patronymic))patronymic=patronymic.slice(0,-4)+'ичне';else if(/ович$/.test(patronymic)||/евич$/.test(patronymic)||/ич$/.test(patronymic))patronymic+='у'}
 return [surname,first,patronymic].filter(Boolean).join(' ');
}
function drawTicket(g){
const c=$('ticket');c.width=1774;c.height=887;const x=c.getContext('2d');
x.drawImage(g.vip?vipTemplate:passTemplate,0,0,c.width,c.height);
x.textAlign='center';x.fillStyle='#25271e';
function text(t,cx,cy,size,width){do{x.font='bold '+size+'px Georgia';if(x.measureText(t).width<=width)break;size--}while(size>12);x.fillText(t,cx,cy)}
 dativeName(g.name).split(' ').forEach((part,i)=>text(part,360,447+i*59,37,430));
x.fillStyle=g.vip?'#8a5a16':'#235b39';text(g.passNumber,451,280,25,158);text(g.passNumber,1514,692,25,158);
x.fillStyle='#25271e';
const words=(g.message||'').split(' ');let lines=[],line='';x.font='bold 30px Georgia';
for(const word of words){const test=line?line+' '+word:word;if(x.measureText(test).width>500&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);
const startY=570-(lines.length-1)*15;lines.forEach((s,i)=>text(s,1410,startY+i*32,30,520));
}
const canvasBlob=canvas=>new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG creation failed')),'image/png'));
$('bulk-issue').onclick=async()=>{
 const button=$('bulk-issue'),status=$('bulk-status');
 if(!window.JSZip){status.textContent='Не удалось загрузить обработчик ZIP. Обновите страницу и попробуйте ещё раз.';return}
 button.disabled=true;status.textContent='Создаём пропуска для всех сотрудников…';
 try{
  await Promise.all([passTemplate.decode(),vipTemplate.decode()]);
  const zip=new JSZip(),canvas=$('ticket');
  for(let i=0;i<guests.length;i++){
   const g=guests[i];drawTicket(g);const blob=await canvasBlob(canvas);
   const safeName=g.name.replace(/[\\/:*?\"<>|]/g,'').replace(/\s+/g,'_');
   zip.file(`${g.passNumber||g.id}_${safeName}.png`,blob);
   status.textContent=`Подготовлено ${i+1} из ${guests.length} пропусков…`;
  }
  const archive=await zip.generateAsync({type:'blob'});const url=URL.createObjectURL(archive),a=document.createElement('a');a.href=url;a.download='Chicago_all_passes.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);status.textContent=`Готово: ${guests.length} пропусков скачаны одним архивом.`;
 }catch(error){status.textContent='Не удалось создать архив. Обновите страницу и попробуйте ещё раз.'}
 finally{button.disabled=false}
};
$('form').onsubmit=async e=>{e.preventDefault();if(!selected)return;const guest=selected;$('issue').disabled=true;$('status').textContent='Готовим Ваш пропуск…';
try{await document.fonts.ready;await (guest.vip?vipTemplate:passTemplate).decode();drawTicket(guest);$('greeting').textContent=guest.greeting;$('message').textContent=guest.message;$('result').hidden=false;$('status').textContent='Пропуск готов.';$('result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}catch{$('status').textContent='Не удалось загрузить изображение. Попробуйте ещё раз.'}finally{$('issue').disabled=!selected}};
$('download').onclick=()=>{$('ticket').toBlob(blob=>{if(!blob)return;const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='Chicago-'+selected.id+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)},'image/png')};
