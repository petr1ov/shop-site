const paths={search:"M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0",heart:"M12 21L3 12C-2 4 7 0 12 6C17 0 26 4 21 12Z",bag:"M4 7H20L21 21H3ZM9 9V5A3 3 0 0 1 15 5V9",pin:"M12 22S4 14 4 9A8 8 0 0 1 20 9Q20 14 12 22M15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9",cube:"M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22",arrow:"M3 12H21M14 5L21 12L14 19",menu:"M2 5H22M2 12H22M2 19H22"}
const icon=k=>'<svg style="display:block" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.i)))
const groups=['Плитка','Сантехника','Двери','Ламинат'],colors=['#d9bfa0','#ece8df','#545457','#719182'],tones=['Травертин','Мрамор','Графит','Шалфей'],names=[...tones.map(t=>'Плитка · '+t),'Ванна','Смеситель','Раковина','Межкомнатная дверь','Ламинат'],group=[0,0,0,0,1,1,1,2,3]
cats.innerHTML=groups.map((g,i)=>'<button class="cat photo c'+i+'" onclick="catalog('+i+')"><span>'+g+' '+icon('arrow')+'</span></button>').join('')
let fav=[],cart={},refresh=()=>{},clean=()=>{}
try{[fav,cart]=JSON.parse(localStorage.domShop)}catch{}
function save(){fc.textContent=fav.length||'';bc.textContent=Object.keys(cart).length||'';try{localStorage.domShop=JSON.stringify([fav,cart])}catch{}}
save()
function openBox(title,body){clean();clean=()=>{};box.innerHTML='<div class=row><h2>'+title+'</h2><button class=close aria-label="Закрыть" onclick="box.close()">×</button></div>'+body;box.showModal();box.scrollTop=0}
box.onclose=()=>clean()
box.onclick=e=>{if(e.target===box&& !box.matches(':hover'))box.close()}
function shops(){openBox('Магазины в Будённовске',[1,2,3].map(i=>'<h3>Магазин '+i+'</h3>Адрес и часы работы <mark>[заполнить]</mark>').join('')+'<p>Телефон <mark>[заполнить]</mark></p>')}
function photo(i){return '<div class="photo c'+group[i]+'" style="'+(i===4?'background:url(hero.png) 68% bottom/auto 140%':i<4?'background-color:'+colors[i]+';background-blend-mode:luminosity;box-shadow:inset 0 0 0 400px '+colors[i]+'88':'')+'"></div>'}
function toggle(i){fav=fav.includes(i)?fav.filter(n=>n!==i):fav.concat(i);save();refresh()}
function catalog(g=-1,liked=false){
openBox(liked?'Избранное':'Каталог','<div class=dims style="margin:18px 0"><input type=search placeholder="Поиск товаров" id=q><select id=filter><option value="-1">Все категории</option>'+groups.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select></div><small>Демонстрационные образцы. Реальные позиции, цены и ещё три категории <mark>[заполнить]</mark></small><div class=grid id=results></div>')
filter.value=g
refresh=()=>{results.innerHTML=names.map((n,i)=>(!liked||fav.includes(i))&&(filter.value==-1||group[i]==filter.value)&&(n+' '+groups[group[i]]).toLowerCase().includes(q.value.toLowerCase().trim())?'<div class=card><button onclick="detail('+i+')">'+photo(i)+'<strong>'+n+'</strong></button><button class="heart '+(fav.includes(i)?'on':'')+'" aria-label="В избранное" onclick="toggle('+i+')">'+icon('heart')+'</button></div>':'').join('')||'<p>Список пуст</p>';if(!results.children.length||results.firstChild.tagName==='P')results.innerHTML+='<button class=link onclick="catalog()">Все товары</button>'}
q.oninput=filter.onchange=refresh;refresh()}
function detail(i){openBox(names[i],'<div class=split>'+photo(i)+'<div><p>Демонстрационный образец</p><p>Модель и цена <mark>[заполнить]</mark></p><div class=flex><button class=btn onclick="add('+i+')">В корзину</button>'+(i<4?'<button class=link onclick="chosen[0]='+i+';studio()">Примерить в 3D</button>':'')+'</div><button class=link onclick="catalog()">В каталог</button></div></div>')}
function add(i){cart[names[i]]=(cart[names[i]]||0)+1;save();basket()}
function change(i,v){let key=Object.keys(cart)[i];if(!v||!(cart[key]+=v))delete cart[key];save();basket()}
function basket(){let a=Object.entries(cart);openBox('Корзина',a.length?a.map(([n,v],i)=>'<div class="row item">'+n+'<div class=actions><button onclick="change('+i+',-1)">−</button>'+v+' шт.<button onclick="change('+i+',1)">+</button><button onclick="change('+i+',0)">Удалить</button></div></div>').join('')+'<h3>Запрос в магазин</h3><textarea readonly id=msg></textarea><p><small>Контакт магазина <mark>[заполнить]</mark>. Отправьте запрос самостоятельно.</small></p><button class=btn onclick="copyMsg(this)">Скопировать запрос</button>':'<p>Корзина пока пуста</p><button class=btn onclick="catalog()">Открыть каталог</button>');if(a.length)msg.value='Здравствуйте! Подскажите, пожалуйста, стоимость и наличие:\n'+a.map(([n,v])=>n+' — '+v+' шт.').join('\n')}
async function copyMsg(b){msg.select();try{await navigator.clipboard.writeText(msg.value);b.textContent='Скопировано'}catch{b.textContent=document.execCommand('copy')?'Скопировано':'Выделено для копирования'}}
let chosen=[0,2],vals=[3,2.4,2.6,10,60,60,'',''],paint=()=>{},qty=[]
function studio(calc=false){
openBox(calc?'Калькулятор плитки':'Примерка ванной в 3D','<div class=split><div>'+(calc?'<button class=link onclick="studio()">Открыть 3D-примерку</button>':'<div class=scene id=scene></div><small>Проведите по модели, чтобы повернуть её. Размеры задают расчёт, модель условная.</small>')+['Стены','Пол'].map((s,k)=>'<h3>'+s+' · <span id=t'+k+'></span></h3><div class=flex>'+colors.map((c,i)=>'<button title="'+tones[i]+'" class=swatch style="background:'+c+'" onclick="pick('+k+','+i+')"></button>').join('')+'</div>').join('')+'</div><div><h3>Параметры расчёта</h3><div class=dims>'+['Длина, м','Ширина, м','Высота, м','Запас, %','Длина плитки, см','Ширина, см','Стены, ₽/м²','Пол, ₽/м²'].map((s,i)=>'<label>'+s+'<input type=number min=0 step=any placeholder="[заполнить]" value="'+vals[i]+'" oninput="vals['+i+']=this.value;count()"></label>').join('')+'</div><div id=total></div><small>Площадь всех стен без вычета проёмов. Расчёт с округлением до целых плиток по вашим ценам.</small><p><button id=put class=btn onclick="putTiles()">Добавить в корзину</button></p></div></div>')
paint=()=>{};if(!calc){try{room()}catch(err){console.error(err);scene.textContent='3D недоступно. Включите аппаратное ускорение в браузере.'}}pick(0,chosen[0]);pick(1,chosen[1])}
function pick(k,i){if(chosen[k]!==i){vals[6+k]='';box.querySelectorAll('input')[6+k].value=''}chosen[k]=i;document.getElementById('t'+k).textContent=tones[i];box.querySelectorAll('.swatch').forEach((el,j)=>el.classList.toggle('active',chosen[j>>2]==j%4));paint();count()}
function count(){let [a,b,h,r,x,y,p,f]=vals.map(Number),area=x*y/10000
put.disabled=true
if(!(a>0&&b>0&&h>0&&r>=0&&r<=100&&x>0&&y>0&&p>=0&&f>=0&&vals[3]!==''&&Math.max(a,b,h,x,y)<10000&&area>=.0001)){total.textContent='Проверьте размеры, цены и запас (0–100%).';return}
qty=[2*(a+b)*h,a*b].map(v=>Math.ceil(v*(1+r/100)/area-1e-9))
total.innerHTML=qty.map((n,i)=>(i?'Пол':'Стены')+' · '+n+' шт. / '+(area*n).toFixed(2)+' м²').join('<br>')+'<br><b>Итого '+(p&&f?Math.ceil(area*(qty[0]*p+qty[1]*f)).toLocaleString('ru')+' ₽':'[заполнить] цены')+'</b>';put.disabled=false}
function putTiles(){qty.forEach((v,i)=>{let key=(i?'Пол':'Стены')+' · '+names[chosen[i]]+' '+vals[4]+'×'+vals[5]+' см';cart[key]=(cart[key]||0)+v});save();basket()}
