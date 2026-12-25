{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
ICONS['React Native']=ICONS.React;ICONS.Unity[0]='#222222';const ico=n=>ICONS[n]?`<svg viewBox="0 0 24 24" fill="${ICONS[n][0]}" aria-hidden="true"><path d="${ICONS[n][1]}"/></svg>`:'';

/* My stack, grouped */
const STACK={Web:['React','Next.js','TypeScript','JavaScript','Tailwind CSS'],Mobile:['React Native','Expo'],Backend:['Java','Spring Boot','Python','FastAPI','PHP','Laravel'],Data:['PostgreSQL','MySQL','SQLite','Oracle Database'],AI:['Gemini','Langflow','scikit-learn','pandas'],Tools:['Docker','Linux','Git','Unity','Figma','Power Platform']};
$('#stack').innerHTML=Object.entries(STACK).map(([k,v])=>`<div><b>${k}</b><ul>${v.map(n=>`<li class="mag drag">${ico(n)}${n}</li>`).join('')}</ul></div>`).join('');

/* One entry per project. Home folders and detail pages both read this. */
const P=[
{id:'qerity',n:'Qerity',c:'#f4b6c4',t:'#4a1220',s:'Check first, before you trust.',role:'Full-stack mobile developer',win:'1st place, national cybersecurity hackathon',year:'2026',stack:['Expo','React Native','JavaScript'],phone:1,img:['q1','q3','q4','q2'],links:[['View code','https://github.com/narazla/Qerity']],
 a:'Illegal online lenders in Indonesia use fake transfer receipts, made-up testimonials, and loan ads to win trust before someone makes a money decision.',
 b:'A mobile app that runs separate checks on the phone: photo metadata, Error Level Analysis, and duplicate matching. It also looks up the lender in the official OJK list, then explains each signal in plain words.',
 r:'It won 1st place at a national cybersecurity hackathon by Telkom University and Kaspersky. I built the app end to end, from the image checks to the Android release.'},
{id:'tiara',n:'TIARA',c:'#f6dc91',t:'#4a1220',s:'A short daily check-in for older adults, and a clearer picture for their families.',role:'Full-stack developer',win:'2nd place, national IBM hackathon',year:'2026',stack:['Next.js','FastAPI','PostgreSQL','Docker','Langflow','Gemini'],img:['tiara0','tiara1'],links:[['Open TIARA','https://tiara.heyizza.my.id'],['View code','https://github.com/narazla/TIARA']],
 a:'Small changes in how an older person speaks are easy to miss from one day to the next, and families often do not know what to do about them.',
 b:'A web app that asks a few friendly questions out loud, looks at pace, pauses, and response time, and shows the trend to caregivers. Its chat answers from official Ministry of Health dementia guidelines.',
 r:'It placed 2nd in a national IBM hackathon. TIARA is a support tool and does not diagnose.'},
{id:'kaloka',n:'Kaloka',c:'#aecfdc',t:'#4a1220',s:'A digital library and village portal for Desa Sobokerto.',role:'Backend developer',win:'Built with the village and the province',year:'2026',stack:['Laravel','MySQL','React','Vite','Tailwind CSS','Bootstrap'],img:['kaloka0','kaloka1','kaloka2','kaloka3','kaloka5'],links:[['Open Kaloka','https://kaloka.my.id']],
 a:'Local stories, places to visit, and small businesses in Sobokerto, Boyolali had no shared home online.',
 b:'One platform with four parts: local wisdom, tourism around Waduk Cengklik, a gallery of small businesses, and an admin dashboard. The public site and the dashboard use the same API.',
 r:'We worked with the Central Java Archives and Library Office and the village government, over three sprints, and finished with user testing alongside the library staff. I owned the backend and the API, and the platform is still in active use.'},
{id:'excellera',n:'ExCellera',c:'#d8452e',t:'#fff6e6',s:'A way back to work, with dignity, for people who have been in prison.',role:'UI/UX designer',win:'1st place, national hackathon',year:'2025',stack:['Figma','Next.js','PostgreSQL','Prisma','Gemini'],img:['ex2','ex0','ex3','ex4','ex1'],links:[['Open ExCellera','https://excellera.vercel.app'],['View Figma','https://bit.ly/excellera-figma']],
 a:'People leaving prison struggle to find steady work, and an ordinary job board does little for them.',
 b:'A guided path: a first assessment, a personal course plan, twelve months of on-the-job training, and job matching with a work-readiness certificate. An assistant named CELLA answers from a curated knowledge base.',
 r:'It won 1st place at a national hackathon. I designed the whole experience, from research and user flow to the interface.'},
{id:'agrivo',n:'Agrivo',c:'#f3e6cc',t:'#4a1220',s:'Tells rice farmers when to water, and how much.',role:'Frontend developer',win:'Built for a national hackathon',year:'2026',stack:['Next.js','TypeScript','Tailwind CSS','Leaflet','FastAPI','PostgreSQL'],img:['agrivo1','agrivo0','agrivo2'],links:[['Open Agrivo','https://agrivo-zeta.vercel.app/landing']],
 a:'Most rice farmers keep their fields flooded because that is how it has always been done. It wastes water and leaves harvests exposed to changing weather.',
 b:'A platform that reads field conditions and live weather, then suggests when and how much to irrigate. Rules remove options that do not make sense first, and an XGBoost model picks from the rest.',
 r:'Built with a team at a national hackathon. The dashboard tracks water use, expected yield, and estimated methane emissions.'},
/* more:1 keeps a project out of the folders. It opens from the magnet board or the awards. */
{id:'sparely',more:1,n:'Sparely',c:'#d8452e',t:'#fff6e6',s:'Tells a plant which spare parts to buy, move, or let go.',role:'AI and data developer',win:'Most Innovative Team, national industry competition',year:'2026',stack:['Python','scikit-learn','pandas','SQLite','Next.js','TypeScript'],img:['sp0','sp1','sp2','sp3','sp4'],links:[['Open Sparely','https://sparely-caliber2026.vercel.app'],['View app code','https://github.com/narazla/Sparely'],['View AI pipeline','https://github.com/narazla/sparepart-optimizer']],
 a:'Spare parts were planned with fixed minimum and maximum levels. Critical parts ran out when a machine failed, while slow-moving parts sat on the shelf and tied up money.',
 b:'A Python pipeline that cleans the plant data, predicts which parts will be needed, and simulates demand to set stock levels. The web app turns that into one decision per part for maintenance, planning, procurement, and management.',
 r:'In a holdout replay of the pipeline, stockouts of critical parts fell by 63%. The data is a sample set from the competition organizers. I trained the models and built the pipeline.'},
{id:'grain',more:1,n:'The Price of Every Grain',c:'#aecfdc',t:'#4a1220',s:'Grow rice in VR, and feel what every drop of water costs.',role:'VR game developer',win:'Finalist, international VR contest',year:'2026',stack:['Unity'],img:[],links:[],
 a:'Rice needs water, but fields that stay flooded also release methane. That trade-off is hard to picture for anyone who has never farmed.',
 b:'A VR rice farming simulation for Meta Quest. Players irrigate the field with their own hands, and each choice feeds a model of water, soil, and methane.',
 r:'Our team of four reached the finals of an international VR contest. Development continues with training in Hanoi in January 2027.'},
{id:'soluna',more:1,n:'Soluna',c:'#f6dc91',t:'#4a1220',s:'Gives old electric car batteries a second life in villages without power.',role:'Project manager',win:'Top 10, national hackathon',year:'2026',stack:['Next.js','TypeScript','Tailwind CSS','Prisma','PostgreSQL','FastAPI','scikit-learn'],img:['sol0','sol1','sol2','sol3','sol4'],links:[['Open Soluna','https://soluna-sable.vercel.app'],['Watch the demo','https://youtu.be/HViFoydzQK0'],['View code','https://github.com/khalisanadya/Soluna']],
 a:'Remote villages often depend on expensive diesel generators. Retired electric car batteries can still store energy, but a village has no easy way to know which ones are safe or how many it needs.',
 b:'A web platform that grades used batteries, plans a solar and battery system for a village, checks that the parts fit together, and tests how long the power lasts through days of bad weather.',
 r:'It reached the top 10 of a national hackathon at Universitas Gadjah Mada. I was the project manager of a team of four, with one AI engineer and two developers.'},
{id:'jangkau',more:1,n:'Jangkau',c:'#f4b6c4',t:'#4a1220',s:'Lets wheelchair users check a building before they travel there.',role:'UI/UX designer and project manager',win:'Interactive Figma prototype',year:'2026',stack:['Figma'],phone:1,img:['jk1','jk5','jk6','jk7'],links:[['Open the prototype','https://www.figma.com/proto/9fvx2Ill1nY6oOl1s60Rdq/UI-UX?node-id=22-2&t=eDZaYGKAmRO2rol1-1']],
 a:'Public offices in Yogyakarta should be accessible by law, but conditions vary and are rarely written down. Many people only find out after a wasted trip.',
 b:'A mobile app that describes each place piece by piece, from ramps and lifts to accessible toilets. Users keep it current with short reports, and those reports can reach the city inclusion forum.',
 r:'A complete clickable prototype. Accessibility shaped the interface too, from color contrast to a typeface made for low vision readers.'},
{id:'nestica',more:1,n:'Nestica',c:'#f3e6cc',t:'#4a1220',s:'A furniture marketplace built for student life.',role:'Full-stack developer',win:'Built by a team of four',year:'2025',stack:['Laravel','PHP','MySQL'],img:['nes0','nes1','nes2','nes3','nes4'],links:[['View code','https://github.com/nicholasgunawann/ProjectPPL'],['View Figma','https://www.figma.com/design/zel9YB6mwT6qSyl1qCWUdI/PPL?node-id=113-18']],
 a:'Students move rooms almost every year. Furniture is too bulky to carry, too useful to throw away, and too expensive to keep replacing.',
 b:'A web marketplace where students buy and sell furniture among themselves, with a seller dashboard, product pages, and reviews.',
 r:'A working Laravel application, from the first Figma screens to the database.'},
{id:'dust-bunny',more:1,n:'Dust Bunny Unite!',c:'#aecfdc',t:'#4a1220',s:'Cleaning house, one hidden bunny at a time.',role:'UI/UX designer and prototyper',win:'Tested with 13 users',year:'2024',stack:['Figma'],img:['dust0','dust1','dust2b','dust3b','dust4'],links:[['Play the prototype','https://www.figma.com/proto/p9PL2lZrqoNPNnwGISb4TX/DBU-?node-id=447-78&t=ulJ76lriTmY4MW3h-1&scaling=contain&content-scaling=fixed&starting-point-node-id=447%3A78&page-id=447%3A77']],
 a:'Tidying up is a hard habit to teach. For children aged four and up, it usually feels like a chore.',
 b:'A game that turns cleaning into a treasure hunt. Players tidy four rooms with small tasks like wiping a window or scrubbing dishes, and each room hides a bunny to collect.',
 r:'A fully playable prototype in Figma. We tested it with 13 users and used their feedback to improve the guidance inside the game.'}];
const F=P.filter(p=>!p.more);
const chips=p=>`<div class="chips">${p.stack.map(n=>`<span>${ico(n)}${n}</span>`).join('')}</div>`;
const shot=(i,p,x='')=>`<button type="button" class="print" data-big="${i}" aria-label="Enlarge ${p.n} screenshot"><img loading="lazy" src="assets/site/img/${i}.webp" alt="${p.n} screenshot">${x}</button>`;
$('#works').insertAdjacentHTML('beforeend',F.map((p,i)=>`<article class="fold" style="--i:${i};--c:${p.c};--t:${p.t}"><button class="tab" type="button" data-t="${i}">${p.n}</button><div class="leafy"><div class="tx"><div><h3 class="g">${p.n}</h3><p style="margin-top:.7em">${p.s}</p></div><p><b>${p.win}</b>${p.role}</p>${chips(p)}<a class="btn${p.t==='#4a1220'?'':' alt'}" href="#${p.id}">See the project</a></div><div class="pic">${p.phone?`<div class="four">${p.img.map(i=>shot(i,p)).join('')}</div>`:shot(p.img[0],p,'<img class="pc" src="assets/site/tex/paperclip.webp" alt="">')}</div></div></article>`).join(''));

/* Binder: gems [sprite, left %, top %, size, angle, only on wide screens], rings and holes */
const GEM={photo:[['aqua',43.5,30,3.1,10],['pearl',34,70,2,0],['bloom',52.5,62,4.2,12],['ruby',8.5,24,1.5,0],['honey',61,20,1.7,20],['clear',25,16,1.9,0,1],['gold',47.5,84,1.5,18],['rose',92,30,2.1,0],['star',71,76,3,-14],['pink',79.5,30,2.4,0,1],['steel',16,62,1.7,-16],['clear',97,72,1.3,0,1]],
front:[['star',8.5,66,3,14],['gold',17.5,86,1.6,-20],['pink',5,90,2,0],['steel',28,15,1.5,12],['pearl',50.4,13,1.9,0],['aqua',91.5,62,3.2,0],['gold',84,88,1.5,24],['bloom',74.5,14,2.7,-10],['ruby',96,88,1.5,0],['honey',31,90,1.4,0,1],['steel',70,89,1.6,-8,1]],
contact:[['bloom',50,30,4.6,14,1],['star',43,62,2.6,-16,1],['pearl',57,72,2.2,0,1],['gold',37,22,1.8,20,1],['aqua',52,86,1.9,0,1],['steel',93.5,80,2,-12,1],['ruby',95,20,1.7,0,1],['honey',16,13,1.7,0,1]]};
for(const k in GEM)$('#'+k).insertAdjacentHTML('beforeend',GEM[k].map((g,i)=>`<span class="gem drag${g[5]?' wide':''}" style="left:${g[1]}%;top:${g[2]}%;--s:${g[3]};--r:${g[4]}deg;--n:${i+(k==='front'?6:0)}"><img src="assets/site/img/g_${g[0]}.webp" alt=""></span>`).join(''));
const HX=[0,1,2].map(i=>['left',i]).concat([0,1,2].map(i=>['right',i]));
$$('.t,.b').forEach(s=>s.insertAdjacentHTML('beforeend',HX.map(([a,i])=>`<i class="hole2" style="left:calc(${a==='left'?'':'100% - '}(var(--in) + var(--gap)*${i}))"></i>`).join('')));
$('#pin').insertAdjacentHTML('beforeend',HX.map(([a,i])=>`<img class="ring" src="assets/site/img/ring.webp" alt="" style="${a}:calc(var(--in) + var(--gap)*${i} - var(--rw)*.88);${a==='left'?'transform:scaleX(-1)':''}">`).join(''));
$('#leaf').onclick=()=>moved||scrollTo({top:sp<innerHeight*.6?innerHeight*1.28:0,behavior:still?'auto':'smooth'});

/* Receipt */
const rec=$('#rec'),print=()=>{$('#now').textContent=new Date().toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});rec.classList.remove('on');rec.offsetWidth;rec.classList.add('on')};
$('#till').onclick=e=>{if(!e.target.closest('a')&&!moved)print()};new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){print();o.disconnect()}},{threshold:.6}).observe($('#slot'));

/* Drag anything marked .drag; a short press still counts as a click */
let moved=false;
addEventListener('pointerdown',e=>{const t=e.target.closest('.drag');moved=false;if(!t||e.button)return;if(e.pointerType==='touch'&&!t.classList.contains('mag'))return;const d=t.d||(t.d=[0,0]),ox=e.clientX-d[0],oy=e.clientY-d[1],sx=e.clientX,sy=e.clientY;
 const mv=m=>{if(!moved&&Math.hypot(m.clientX-sx,m.clientY-sy)<5)return;moved=true;t.style.zIndex=9;d[0]=m.clientX-ox;d[1]=m.clientY-oy;t.style.translate=`${d[0]}px ${d[1]}px`},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
addEventListener('dragstart',e=>e.preventDefault());

/* Detail pages */
let homeY=0,homeHash='',nav=false;$('#nav').addEventListener('click',()=>nav=true);let prev=location.hash.slice(1);
const open=p=>{const n=P[(P.indexOf(p)+1)%P.length];$('#pv').innerHTML=`<section class="top" style="background:${p.c}"><div class="label"><div><a class="up" href="#all">All works</a><h1 class="g${p.n.length>12?' long':''}">${p.n}</h1><p class="tag">${p.s}</p></div><div><dl class="facts"><dt>Role</dt><dd>${p.role}</dd><dt>Result</dt><dd>${p.win}</dd><dt>Year</dt><dd>${p.year}</dd></dl><div class="links">${p.links.map((l,i)=>`<a class="btn"${i?' style="background:none;color:inherit;box-shadow:inset 0 0 0 1.5px"':''} href="${l[1]}">${l[0]}</a>`).join('')}</div></div></div></section>
<section class="steel"><div><h2 class="g">Built with</h2>${p.stack.map(s=>`<span class="mag drag">${ico(s)}${s}</span>`).join('')}</div></section>
<section class="story"><div><h2 class="g">The problem</h2><p>${p.a}</p></div><div><h2 class="g">What we built</h2><p>${p.b}</p></div><div><h2 class="g">The result</h2><p>${p.r}</p></div></section>
${p.img.length?`<section class="shots"><div class="${p.phone?'ph':''}">${p.img.map(i=>shot(i,p)).join('')}</div></section>`:''}
<a class="next" href="#${n.id}" style="background:${n.c};color:${n.t};text-decoration:none"><span class="g">Next, ${n.n}</span></a>`};
/* All works: one row per project, strongest first */
const ORDER=['qerity','tiara','sparely','kaloka','excellera','agrivo','soluna','grain','jangkau','nestica','dust-bunny'];
const SHOW={qerity:['q1','q3'],jangkau:['jk5','jk6'],nestica:['nestica0']};
const art=p=>{const i=SHOW[p.id]||p.img.slice(0,1);return i.length?i.map(x=>`<img src="assets/site/img/${x}.webp" alt="">`).join(''):`<span class="dots" style="--b:${p.c}"><b class="g">${p.n}</b></span>`};
const all=()=>{const L=ORDER.map(i=>P.find(p=>p.id===i));$('#pv').innerHTML=`<section id="index"><div class="list"><h1 class="g">All works</h1><ul>${L.map((p,i)=>`<li><a href="#${p.id}" data-i="${i}" style="--c:${p.c};--t:${p.t}"><span class="th${p.phone?' ph':''}">${art(p)}</span><b class="g">${p.n}</b><p>${p.s}<strong>${p.win}</strong></p><span class="ro">${p.role}<i>, </i><br>${p.year}</span></a></li>`).join('')}</ul></div><div class="wall" aria-hidden="true"><div>${L.map((p,i)=>`<figure class="${p.phone?'ph':''}${i?'':' on'}">${(p.phone||!p.img.length?[art(p)]:(p.id==='nestica'?['nestica0','nes4']:p.img.slice(0,2)).map(x=>`<img src="assets/site/img/${x}.webp" alt="">`)).map(x=>`<div class="print"><img class="mg" src="assets/site/tex/magnet.webp" alt="">${x}</div>`).join('')}</figure>`).join('')}</div></div></section>`;
 const f=$$('#index figure'),pick=e=>{const a=e.target.closest('[data-i]');if(a)f.forEach((x,i)=>x.classList.toggle('on',i===+a.dataset.i))};$('#index ul').onpointerover=pick;$('#index ul').addEventListener('focusin',pick)};
$$('.count').forEach(e=>e.textContent=P.length);
let allY=0;
const route=()=>{const h=location.hash.slice(1),p=h==='all'?{}:P.find(p=>p.id===h),was=!$('#page').hidden;
 const go=()=>{if(p){if(!was){homeY=scrollY;homeHash=prev}else if(prev==='all')allY=scrollY;h==='all'?all():open(p);$('#page').hidden=false;$('#home').hidden=true;scrollTo(0,h==='all'&&was&&!nav?allY:0)}
  else{$('#page').hidden=true;$('#home').hidden=false;const t=h&&document.getElementById(h);if(was&&!nav&&h===homeHash)scrollTo(0,homeY);else if(t)t.scrollIntoView();paint()}prev=h;nav=false};
 (p||was)&&!still&&document.startViewTransition?document.startViewTransition(go):go()};
addEventListener('hashchange',route);

const goto=i=>{const f=$$('.fold')[i],w=$('#works');let y=w.offsetTop+96;$$('.fold').slice(0,i).forEach(e=>y+=e.offsetHeight+parseFloat(getComputedStyle(e).marginBottom));scrollTo({top:y-76,behavior:still?'auto':'smooth'})};
addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;return}
 const b=e.target.closest('[data-big]');if(b){$('#big img').src=`assets/site/img/${b.dataset.big}.webp`;$('#big').showModal();return}
 const t=e.target.closest('[data-t]');if(t)goto(+t.dataset.t);
 if(e.target.closest('#big'))$('#big').close();if(e.target.closest('#cvbtn,.cvo')){e.preventDefault();$('#cv').showModal()}if(e.target.id==='cv'||e.target.closest('#cv button'))$('#cv').close()},true);

let sp=scrollY;const leaf=$('#leaf'),pic=$('#photo picture');
if(!still)addEventListener('pointermove',e=>{pic.style.translate=`${(.5-e.clientX/innerWidth)*1.6}% ${(.5-e.clientY/innerHeight)*1.6}%`},{passive:true});
function paint(){if($('#home').hidden)return;const H=$('#pin').offsetHeight,y=scrollY;sp=still?y:sp+(y-sp)*.2;if(Math.abs(y-sp)<.4)sp=y;if(sp>H*2.8)return;
 let k=cl((sp/H-.08)/1.12);if(still)k=k<.5?0:1;const e=ease(k),a=e*180;leaf.style.transform=`rotateX(${a}deg)`;$('#dim').style.opacity=(1-e)*.34;$('#glow').style.opacity=(1-e)*.5}
addEventListener('resize',paint);
if(still)addEventListener('scroll',paint,{passive:true});else{const loop=()=>{paint();requestAnimationFrame(loop)};requestAnimationFrame(loop)}
paint();if(location.hash)route();
}
