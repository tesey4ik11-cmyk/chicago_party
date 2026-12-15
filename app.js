let guests=[
{id:'VIP-002',name:'Паномаренко Маргарита Александровна',greeting:'Маргарита Александровна, Вам пропуск?',message:'Вас пропустят куда угодно. Но такую купюру приятно оставить на память.',status:'ОСОБЫЙ СТАТУС'},
{id:'VIP-001',name:'Паноморенко Владимир Михайлович',greeting:'Добро пожаловать, глава семьи.',message:'Вам открыты все двери. Это Вы решаете, кого сюда пропускать.',status:'ГЛАВА СЕМЬИ'},
{id:'VIP-003',name:'Бурец Никита',greeting:'Никита, какие формальности?',message:'Для Вас все двери открыты. Проходите, семья уже ждёт.',status:'ДОВЕРЕННОЕ ЛИЦО'},
{id:'VIP-004',name:'Вешкина Виктория',greeting:'Виктория, Вам открыты все двери.',message:'Охрана предупреждена. Ваше присутствие — лучшее украшение вечера.',status:'ОСОБАЯ ГОСТЬЯ'}];
const $=id=>document.getElementById(id);
const normalize=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
let selected=null;
const portrait=new Image();portrait.src='assets/boss.png';
const roleLine=role=>{const r=normalize(String(role||''));if(/директор|руковод|начальник|генеральн/.test(r))return 'Глава семьи одобрил. Решения приняты, встреча назначена.';if(/бухгалтер|финанс/.test(r))return 'Баланс вечера сходится. Сегодня разрешены только приятные расходы.';if(/юрист|правов/.test(r))return 'Юридическая проверка пройдена. Отказ от вечеринки не принимается.';if(/кадр|персонал|hr/.test(r))return 'Список гостей утверждён. Сегодня оформляем только хорошие воспоминания.';if(/строител|инженер|прораб/.test(r))return 'Объекты подождут. Сегодня строим танцпол.';return 'Семья одобрила. Проходите уверенно, вас уже ждут.'};
const excelInput=$('excel');if(excelInput)excelInput.addEventListener('change',async event=>{const file=event.target.files?.[0];if(!file||!window.XLSX)return;try{const book=XLSX.read(await file.arrayBuffer(),{type:'array'});const rows=XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]],{header:1,defval:''});const header=(rows[0]||[]).map(v=>normalize(v));const nameIndex=header.findIndex(v=>/фио|фамил|имя/.test(v));const roleIndex=header.findIndex(v=>/должност|должн|позици/.test(v));const imported=rows.slice(1).map((row,i)=>({id:'G-'+String(i+1).padStart(4,'0'),name:String(row[nameIndex<0?0:nameIndex]||'').trim(),role:String(row[roleIndex<0?1:roleIndex]||'').trim()})).filter(g=>g.name.length>4);if(imported.length){guests=imported.map(g=>({...g,status:'ГОСТЬ',greeting:g.name+', вы в списке.',message:roleLine(g.role)}));$('import-status').textContent='Загружено гостей: '+guests.length;$('name').value='';$('results').replaceChildren()}}catch{$('import-status').textContent='Не удалось прочитать файл. Проверьте столбцы ФИО и Должность.'}});
fetch('guests.json').then(response=>response.ok?response.json():null).then(data=>{if(data&&Array.isArray(data.guests)&&data.guests.length) guests=data.guests}).catch(()=>{});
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
for(const inset of [15,25,40,52]){x.lineWidth=inset===25?7:2;x.strokeRect(inset,inset,1800-inset*2,850-inset*2)}
x.textAlign='center';x.fillStyle='#20281e';x.font='bold 92px Georgia';x.fillText('GANGSTER PARTY',900,150);
for(const [a,b] of [[125,140],[1675,140],[125,770],[1675,770]]){x.font='bold 70px Georgia';x.fillText('100',a,b)}
x.save();x.beginPath();x.ellipse(900,440,208,251,0,0,Math.PI*2);x.clip();
x.drawImage(portrait,portrait.width*.55,0,portrait.width*.43,portrait.height,690,185,420,520);x.restore();x.beginPath();x.ellipse(900,440,215,258,0,0,Math.PI*2);x.lineWidth=7;x.stroke();
function text(t,cx,cy,size,max=530){while(size>18){x.font='bold '+size+'px Georgia';if(x.measureText(t).width<=max)break;size--}x.fillText(t,cx,cy)}
text('ИМЕННОЙ ПРОПУСК',380,280,35);g.name.split(' ').forEach((part,i)=>text(part,380,375+i*67,53));
text('НОЧНОЙ КЛУБ',1400,300,42);text('«ЧИКАГО»',1400,365,65);text('29 ДЕКАБРЯ 2026',1400,450,39);text('17:00 · АКТОВЫЙ ЗАЛ',1400,515,36);
x.fillStyle='#235b39';text(g.id,380,655,49);text(g.status,1400,640,29);
x.fillStyle='#20281e';text('ЭТО ПРИГЛАШЕНИЕ, ОТ КОТОРОГО НЕВОЗМОЖНО ОТКАЗАТЬСЯ',900,770,30,1380);
}
$('form').onsubmit=async e=>{e.preventDefault();if(!selected)return;const guest=selected;$('issue').disabled=true;$('status').textContent='Готовим Ваш пропуск…';
try{await document.fonts.ready;await portrait.decode();drawTicket(guest);$('greeting').textContent=guest.greeting;$('message').textContent=guest.message;$('result').hidden=false;$('status').textContent='Пропуск готов.';$('result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}catch{$('status').textContent='Не удалось загрузить изображение. Попробуйте ещё раз.'}finally{$('issue').disabled=!selected}};
$('download').onclick=()=>{$('ticket').toBlob(blob=>{if(!blob)return;const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='Chicago-'+selected.id+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)},'image/png')};
