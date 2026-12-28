'use strict';
const $=(s,e=document)=>e.querySelector(s), main=$('#main'), nav=$('#nav'), reader=$('#reader');
const SCH={H:['Hanafi','الحنفية','br'],M:['Maliki','المالكية','md'],S:["Shafi'i",'الشافعية','un'],N:['Hanbali','الحنابلة','gi']};
const BOOK={
 b:["Bada'i al-Sana'i",'بدائع الصنائع',"al-Kasani, d. 587 AH",'الكاساني ت 587هـ','H'],
 r:['Radd al-Muhtar','رد المحتار','Ibn \'Abidin, d. 1252 AH','ابن عابدين ت 1252هـ','H'],
 m:['Mawahib al-Jalil','مواهب الجليل','al-Hattab, d. 954 AH','الحطاب ت 954هـ','M'],
 d:['Hashiyat al-Dusuqi','حاشية الدسوقي','al-Dusuqi, d. 1230 AH, with al-Dardir\'s commentary','الدسوقي ت 1230هـ، على الشرح الكبير للدردير','M'],
 u:['Al-Umm','الأم',"al-Shafi'i, d. 204 AH",'الشافعي ت 204هـ','S'],
 n:["Al-Majmu'",'المجموع شرح المهذب',"al-Nawawi, d. 676 AH; volumes 10 to 20 completed by al-Subki and al-Muti'i",'النووي ت 676هـ، والأجزاء 10-20 تكملة السبكي والمطيعي','S'],
 g:['Al-Mughni','المغني','Ibn Qudamah, d. 620 AH','ابن قدامة ت 620هـ','N'],
 i:['Al-Insaf','الإنصاف','al-Mardawi, d. 885 AH','المرداوي ت 885هـ','N']};
const T={
 en:{search:'Search the issues',langs:['English','العربية','Both'],menu:'Chapters',cmp:'Compared rulings',all:'All headings in the books',books:'The eight books',about:'About this compendium',
  show:"Show the books' own words",hide:"Hide the books' own words",filter:'Filter headings',insearch:'Search inside the books for this chapter',go:'Search',jump:'Go',vol:'Volume',page:'Page',prev:'Previous page',next:'Next page',close:'Close book',sham:'Open on Shamela',issues:'issues',none:'No issue matches those words. Try one word, or search inside the books from a chapter page.',pick:'Turn on at least one school at the top to see its opinion.',found:'pages found',nof:'Nothing found in this chapter of the books you have switched on.',busy:'Reading the books…',fail:'That page could not be loaded. Check your internet connection and try again.',cont:'Contents',more:'Showing the first 60 pages.'},
 ar:{search:'ابحث في المسائل',langs:['English','العربية','معًا'],menu:'الأبواب',cmp:'المسائل المقارنة',all:'جميع عناوين الكتب',books:'الكتب الثمانية',about:'عن الموسوعة',
  show:'إظهار نصوص الكتب',hide:'إخفاء نصوص الكتب',filter:'تصفية العناوين',insearch:'البحث في نصوص الكتب ضمن هذا الكتاب',go:'بحث',jump:'انتقال',vol:'الجزء',page:'الصفحة',prev:'الصفحة السابقة',next:'الصفحة التالية',close:'إغلاق الكتاب',sham:'فتح في المكتبة الشاملة',issues:'مسألة',none:'لا توجد مسألة بهذه الكلمات. جرب كلمة واحدة، أو ابحث في نصوص الكتب من صفحة الباب.',pick:'اختر مذهبًا واحدًا على الأقل من الأعلى.',found:'صفحة',nof:'لا توجد نتائج في هذا الباب من الكتب المختارة.',busy:'جارٍ البحث في الكتب…',fail:'تعذر تحميل الصفحة. تحقق من الاتصال ثم حاول مرة أخرى.',cont:'الفهرس',more:'تظهر أول 60 صفحة.'}};
let D, st={lang:'both',on:'HMSN',q:false};
try{Object.assign(st,JSON.parse(localStorage.getItem('fiqh')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('fiqh',JSON.stringify(st))}catch(e){}};
const t=k=>T[st.lang==='ar'?'ar':'en'][k];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tw=(en,ar)=>(st.lang!=='ar'?`<span>${esc(en)}</span>`:'')+(st.lang!=='en'?`<span lang="ar">${esc(ar)}</span>`:'');
const one=(en,ar)=>st.lang==='ar'?`<span lang="ar">${esc(ar)}</span>`:`<span>${esc(en)}</span>`;
const cache={};
const get=u=>cache[u]||(cache[u]=fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()}).catch(e=>{delete cache[u];throw e}));
const norm=s=>s.replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
const low=s=>norm(s.toLowerCase()).replace(/['’‘`-]/g,'');
const schools=()=>Object.keys(SCH).filter(s=>st.on.includes(s));

function chrome(){
 const ar=st.lang==='ar',h=document.documentElement;h.lang=ar?'ar':'en';h.dir=ar?'rtl':'ltr';document.body.className=st.lang==='both'?'lang2':'lang1';
 $('.brand .en').hidden=ar;$('.brand .ar').hidden=!ar;
 $('#q').placeholder=t('search');$('#q').setAttribute('aria-label',t('search'));$('#menu').textContent=t('menu');
 $('#lang').innerHTML=['en','ar','both'].map((l,i)=>`<button data-l="${l}" aria-pressed="${st.lang===l}">${t('langs')[i]}</button>`).join('');
 $('#schools').innerHTML=Object.entries(SCH).map(([k,v])=>`<button class="sw ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}">${ar?v[1]:v[0]}</button>`).join('');
}
function drawNav(cur){
 const la=st.lang==='ar'?' lang="ar"':'';
 nav.innerHTML=D.chapters.map(c=>`<a${la} href="#/c/${c.id}"${c.id===cur?' aria-current="page"':''}><span>${esc(st.lang==='ar'?c.ar:c.en)}</span><small>${c.babs.reduce((a,b)=>a+b.m.length,0)}</small></a>`).join('')+
 `<hr><a href="#/books"${cur==='books'?' aria-current="page"':''}>${t('books')}</a><a href="#/about"${cur==='about'?' aria-current="page"':''}>${t('about')}</a>`;
}
const rl=r=>`#/b/${r[0]}/${r[1]}/${r[5]}-${r[6]}`;
function masala(m){
 const on=schools();
 return `<article class="mas" id="m-${m.id}"><h3>${st.lang!=='ar'?`<a href="#/m/${m.id}">${esc(m.en)}</a>`:''}${st.lang!=='en'?`<a lang="ar" href="#/m/${m.id}">${esc(m.ar)}</a>`:''}</h3>`+
 (on.length?`<div class="cells" style="--n:${on.length};--n2:${Math.min(2,on.length)}">`+on.map(s=>{const o=m.ops[s];
  return `<section class="cell ${s}"><h4>${tw(SCH[s][0],SCH[s][1])}</h4>`+
  (st.lang==='both'?`<div class="duo"><p>${esc(o.en)}</p><p lang="ar">${esc(o.ar)}</p></div>`:st.lang==='ar'?`<p lang="ar">${esc(o.ar)}</p>`:`<p>${esc(o.en)}</p>`)+
  (st.q?o.refs.map(r=>`<blockquote lang="ar">${esc(r[4])}<cite>${BOOK[r[0]][1]} ${r[2]}/${r[3]}</cite></blockquote>`).join(''):'')+
  `<div class="refs">`+o.refs.map(r=>st.lang==='ar'?`<a class="ref" lang="ar" href="${rl(r)}">${BOOK[r[0]][1]} <bdi>${r[2]}/${r[3]}</bdi></a>`:`<a class="ref" href="${rl(r)}">${BOOK[r[0]][0]} ${r[2]}/${r[3]}</a>`).join('')+`</div></section>`}).join('')+`</div>`:`<p class="note" style="padding:12px 16px">${t('pick')}</p>`)+`</article>`;
}
const qbtn=()=>`<button class="btn" data-a="quotes" aria-pressed="${st.q}">${st.q?t('hide'):t('show')}</button>`;
function home(){
 drawNav('');
 const n=Object.keys(D.masail).length;
 main.innerHTML=`<h1>${tw('The four schools, side by side','المذاهب الأربعة في موضع واحد')}</h1><p class="note">${one(`${n} issues in ${D.chapters.length} traditional chapters. Press any book reference to open that page of the book.`,`${n} مسألة في ${D.chapters.length} كتابًا على الترتيب الفقهي. اضغط على أي مرجع لفتح صفحته في الكتاب.`)}</p>
 <div class="home">${D.chapters.map(c=>`<a href="#/c/${c.id}">${tw(c.en,c.ar)}</a>`).join('')}</div>`;
}
let tab='cmp';
function chapter(id){
 const c=D.chapters.find(x=>x.id===id);if(!c)return home();drawNav(id);
 main.innerHTML=`<h1>${tw(c.en,c.ar)}</h1><div class="bar"><button class="tab" data-tab="cmp" aria-pressed="${tab==='cmp'}">${t('cmp')}</button><button class="tab" data-tab="all" aria-pressed="${tab==='all'}">${t('all')}</button>${tab==='cmp'?qbtn():''}</div><div id="body"></div>`;
 const b=$('#body');
 if(tab==='cmp')b.innerHTML=c.babs.map(x=>`<h2>${tw(x.en,x.ar)}</h2>`+x.m.map(i=>masala(D.masail[i])).join('')).join('');
 else headings(c,b);
}
const books=()=>schools().flatMap(s=>[...SCH[s][2]]);
const inR=(rg,i)=>rg.some(([a,z])=>i>=a&&i<z);
function vp(k,i){const v=D.books[k].vols;let x=v[0];for(const y of v)if(y[1]<=i)x=y;return x}
async function headings(c,b){
 b.innerHTML=`<form class="bar" id="bs"><input class="fld" lang="ar" style="flex:1 1 240px;width:auto" name="w" aria-label="${t('insearch')}" placeholder="${t('insearch')}"><button class="btn">${t('go')}</button></form><div id="res"></div><input class="fld" id="hf" lang="ar" aria-label="${t('filter')}" placeholder="${t('filter')}" style="margin:0 0 16px"><div class="toc"></div>`;
 const bx=$('.toc',b);if(!books().length){bx.innerHTML=`<p class="note">${t('pick')}</p>`;return}
 try{
  const L=await Promise.all(books().map(async k=>[k,(await get(`lib/${k}/toc.json`)).filter(h=>inR(c.rg[k],h[0]))]));
  const draw=f=>{f=norm(f.trim());bx.innerHTML=L.map(([k,h])=>{const g=f?h.filter(x=>norm(x[2]).includes(f)):h;
   return `<section class="${BOOK[k][4]}"><h3>${one(BOOK[k][0],BOOK[k][1])} (${g.length})</h3><ol>${g.map(x=>`<li><a lang="ar" class="${/^(كتاب|باب)/.test(x[2])?'l1':''}" href="#/b/${k}/${x[0]}"><span>${esc(x[2])}</span><small>${vp(k,x[0])[0]}</small></a></li>`).join('')}</ol></section>`}).join('')};
  draw('');$('#hf').oninput=e=>draw(e.target.value);
 }catch(e){bx.innerHTML=`<p class="note">${t('fail')}</p>`}
 $('#bs').onsubmit=e=>{e.preventDefault();inside(c,new FormData(e.target).get('w'),$('#res'))};
}
let run=0;
async function inside(c,w,box){
 w=norm(w.trim()).replace(/\s+/g,' ');if(w.length<2)return;const me=++run;box.innerHTML=`<p class="note" role="status">${t('busy')}</p>`;
 try{
  const out=await Promise.all(books().map(async k=>{const h=[];let cnt=0;
   const cs=new Set();for(const [a,z] of c.rg[k])for(let x=Math.floor(a/D.chunk);x*D.chunk<z;x++)cs.add(x);
   const list=[...cs];
   for(let i=0;i<list.length;i+=6){if(me!==run)return null;
    const pk=await Promise.all(list.slice(i,i+6).map(x=>get(`lib/${k}/${x}.json`)));
    pk.forEach((ps,j)=>ps.forEach((p,y)=>{const ix=list[i+j]*D.chunk+y;if(!inR(c.rg[k],ix))return;
     const f=flat(p),at=norm(f).indexOf(w);if(at>=0){cnt++;if(h.length<60)h.push([ix,p[0],p[1],f,at])}}))}
   return [k,h,cnt]}));
  if(me!==run)return;const tot=out.reduce((a,o)=>a+o[2],0);
  box.innerHTML=tot?`<div class="toc" style="margin-bottom:30px">`+out.map(([k,h,n])=>`<section class="${BOOK[k][4]}"><h3>${one(BOOK[k][0],BOOK[k][1])}: ${n} ${t('found')}</h3>${n>60?`<p class="note" style="padding:0 14px;margin:0">${t('more')}</p>`:''}<ol>${h.map(([ix,v,p,f,at])=>{const s=Math.max(0,f.lastIndexOf(' ',Math.max(0,at-45)));return `<li><a lang="ar" href="#/b/${k}/${ix}/${at}-${at+w.length}"><span>${esc(f.slice(s,at))}<mark>${esc(f.slice(at,at+w.length))}</mark>${esc(f.slice(at+w.length,at+w.length+70))}</span><small>${v}/${p}</small></a></li>`}).join('')}</ol></section>`).join('')+`</div>`:`<p class="note" role="status">${t('nof')}</p>`;
 }catch(e){box.innerHTML=`<p class="note" role="status">${t('fail')}</p>`}
}
function results(q){
 const w=low(q).split(/\s+/).filter(Boolean);drawNav('');
 const h=Object.values(D.masail).filter(m=>{const c=D.chapters.find(x=>x.id===m.ch);const s=low([m.en,m.ar,c.en,c.ar,...Object.values(m.ops).flatMap(o=>[o.en,o.ar])].join(' '));return w.every(x=>s.includes(x))});
 h.sort((a,b)=>w.filter(x=>low(b.en+b.ar).includes(x)).length-w.filter(x=>low(a.en+a.ar).includes(x)).length);
 main.innerHTML=`<h1><span>${h.length} ${t('issues')}</span></h1><div class="bar">${qbtn()}</div>`+(h.length?h.map(masala).join(''):`<p class="note">${t('none')}</p>`);
}
function lib(){
 drawNav('books');
 main.innerHTML=`<h1>${tw('The eight books','الكتب الثمانية')}</h1><div class="toc" style="margin-top:20px">`+Object.keys(BOOK).map(k=>{const b=BOOK[k],d=D.books[k];return `<section class="${b[4]}"><h3>${tw(b[0],b[1])}</h3><p style="padding:0 14px;margin:0 0 10px">${one(b[2],b[3])}</p><div class="refs" style="padding:0 14px 14px">${d.vols.map(v=>`<a class="ref" aria-label="${b[0]}, ${t('vol')} ${v[0]}" href="#/b/${k}/${v[1]}">${v[0]}</a>`).join('')}</div></section>`}).join('')+`</div>`;
}
function about(){
 drawNav('about');const n=Object.keys(D.masail).length,r=Object.values(D.masail).flatMap(m=>Object.values(m.ops)).reduce((a,o)=>a+o.refs.length,0);
 main.innerHTML=`<h1>${tw('About this compendium','عن هذه الموسوعة')}</h1>`+(st.lang!=='ar'?`<div class="note"><p>It compares ${n} issues across the four schools, with ${r} references to eight books. All eight books are included in full, and each chapter lists every heading the books have on it.</p><p>The short Arabic and English summaries were written by an AI, Claude, to match the cited pages. They are study notes, not fatwas. Where a school has several views, the summary gives the relied-upon one and may leave others out. Read the cited page, and ask a qualified scholar before acting on a ruling or teaching it. The chapters on penalties, jihad and emancipation describe classical law as the books record it.</p><p>Volume and page numbers follow the printed editions used by al-Maktabah al-Shamilah. In al-Majmu', volumes 10 to 12 are by al-Subki and 13 to 20 by al-Muti'i.</p><p>The digital texts come from al-Maktabah al-Shamilah through the <a href="https://github.com/OpenITI">OpenITI corpus</a>, licensed CC BY-NC-SA 4.0 for non-commercial use.</p></div>`:'')+
 (st.lang!=='en'?`<div class="note" lang="ar" style="margin-inline-start:${st.lang==='both'?'0':'0'}"><p>تقارن الموسوعة ${n} مسألة بين المذاهب الأربعة، وفيها ${r} إحالة إلى ثمانية كتب. والكتب الثمانية مضمّنة بنصها الكامل، وفي كل باب جميع عناوينه في تلك الكتب.</p><p>الخلاصات العربية والإنجليزية كتبها الذكاء الاصطناعي (Claude) على وفق الصفحات المحال إليها، وهي للدراسة لا للفتوى، وتقتصر غالبًا على المعتمد في المذهب. فارجع إلى الصفحة المذكورة، واسأل أهل العلم قبل العمل بالحكم أو تدريسه.</p><p>أرقام الأجزاء والصفحات موافقة لطبعات المكتبة الشاملة. والأجزاء 10-12 من المجموع للسبكي، و13-20 للمطيعي.</p><p>النصوص الرقمية من المكتبة الشاملة عن طريق مشروع OpenITI برخصة CC BY-NC-SA 4.0 للاستعمال غير التجاري.</p></div>`:'');
}
/* ---- book reader ---- */
const flat=p=>p.slice(2).map(x=>x.slice(1)).join('\n');
function shamela(k,i,v,p){
 const S={b:8183,r:21613,m:569,d:21604,g:8463,i:21609};let b=S[k],n=i+1;
 if(k==='u'){b=1655;if(i>=D.umm)n=i}
 if(k==='n'){if(v===1)b=2186;else if(v<10){b=2186;n=i+2-v+(p===1?1:0)}else if(v<13){b=1022;n=D.maj[v]+Math.max(p,2)}else{b=1026;n=D.maj[v]+Math.max(p,3)}}
 return `https://shamela.ws/book/${b}/${n}`;
}
let back='#/',lastFocus=null;
async function openBook(k,i,hl){
 const B=D.books[k];if(!BOOK[k]||!(i>=0&&i<B.n))return location.replace('#/books');
 if(reader.hidden)lastFocus=document.activeElement;
 const c=Math.floor(i/D.chunk);let pg;
 try{pg=(await get(`lib/${k}/${c}.json`))[i%D.chunk]}catch(e){pg=null}
 if(!location.hash.startsWith(`#/b/${k}/${i}`))return;
 reader.hidden=false;document.body.style.overflow='hidden';reader.className=BOOK[k][4];
 const vol=vp(k,i),v=pg?pg[0]:vol[0],p=pg?pg[1]:'';
 let body='';
 if(pg){let o=0;const [s,e]=hl||[-1,-1];
  body=pg.slice(2).map(x=>{const y=x[0],s0=x.slice(1),a=o;o+=s0.length+1;if(y==='r')return '<hr>';
   let h;const f=Math.max(0,s-a),g=Math.min(s0.length,e-a);
   h=hl&&g>f&&s<a+s0.length&&e>a?esc(s0.slice(0,f))+'<mark>'+esc(s0.slice(f,g))+'</mark>'+esc(s0.slice(g)):esc(s0);
   return y==='h'?`<h3>${h}</h3>`:`<p class="${y}">${h}</p>`}).join('')
 }else body=`<p>${t('fail')}</p>`;
 reader.setAttribute('aria-label',BOOK[k][0]);
 reader.innerHTML=`<header><button class="btn" data-a="close">${t('close')}</button><div class="ttl">${one(BOOK[k][0],BOOK[k][1])}<small>${t('vol')} ${v}, ${t('page')} ${p}</small></div>${pg?`<a class="btn" target="_blank" rel="noopener" href="${shamela(k,i,v,p)}">${t('sham')}</a>`:''}</header>
 <div class="leaf" tabindex="0"><article lang="ar">${body}<div class="fol">${v}/${p}</div></article></div>
 <footer><button class="btn" data-go="${i-1}" ${i?'':'disabled'}>${t('prev')}</button><form class="bar" style="margin:0"><label>${t('vol')} <select name="v">${B.vols.map(x=>`<option${x[0]===v?' selected':''}>${x[0]}</option>`).join('')}</select></label><label>${t('page')} <input name="p" inputmode="numeric" value="${p}"></label><button class="btn">${t('jump')}</button></form><button class="btn" data-go="${i+1}" ${i<B.n-1?'':'disabled'}>${t('next')}</button></footer>`;
 const leaf=$('.leaf',reader),mk=$('mark',reader);leaf.focus({preventScroll:true});if(mk)leaf.scrollTop=mk.getBoundingClientRect().top-leaf.getBoundingClientRect().top-90;
 reader.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.replace(`#/b/${k}/${b.dataset.go}`));
 $('form',reader).onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),V=B.vols.find(x=>x[0]==f.get('v'));let P=parseInt(f.get('p').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)))||V[2];
  const end=(B.vols.find(x=>x[1]>V[1])||[0,B.n])[1];let q=V[1]+Math.min(Math.max(P,V[2]),V[3])-V[2];location.replace(`#/b/${k}/${Math.min(q,end-1)}`)};
 $('select',reader).onchange=e=>location.replace(`#/b/${k}/${B.vols.find(x=>x[0]==e.target.value)[1]}`);
}
function closeBook(){location.hash=back}
let shown=null;
function route(){
 const h=location.hash||'#/',a=h.slice(2).split('/');
 if(a[0]==='b'){if(shown===null){shown='#/books';back='#/books';lib()}
  return openBook(a[1],+a[2],a[3]?a[3].split('-').map(Number):null)}
 const was=!reader.hidden;reader.hidden=true;reader.innerHTML='';document.body.style.overflow='';
 if(was&&shown===h){lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});return}
 if(shown!==h&&a[0]!=='s')tab='cmp';
 shown=back=h;nav.classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
 if(a[0]!=='s')$('#q').value='';
 if(a[0]==='c')chapter(a[1]);
 else if(a[0]==='m'&&D.masail[a[1]]){const m=D.masail[a[1]];chapter(m.ch);const e=$('#m-'+m.id);e&&e.scrollIntoView();return}
 else if(a[0]==='s'){$('#q').value=decodeURIComponent(a[1]||'');results($('#q').value)}
 else if(a[0]==='books')lib();else if(a[0]==='about')about();else home();
 scrollTo(0,0);
}
function redraw(){
 // keep the issue being read in place when a switch changes the layout
 const m=[...document.querySelectorAll('.mas')].find(e=>e.getBoundingClientRect().bottom>90),y=m&&m.getBoundingClientRect().top;
 save();chrome();const a=(shown||'#/').slice(2).split('/');
 a[0]==='c'?chapter(a[1]):a[0]==='m'?chapter(D.masail[a[1]].ch):a[0]==='s'?results($('#q').value):a[0]==='books'?lib():a[0]==='about'?about():home();
 if(m){const e=document.getElementById(m.id);if(e&&scrollY>0)scrollBy(0,e.getBoundingClientRect().top-y)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 const refocus=s=>{const x=$(s);x&&x.focus({preventScroll:true})};
 if(d.l){st.lang=d.l;redraw();refocus(`[data-l=${d.l}]`)}
 else if(d.s){st.on=Object.keys(SCH).filter(s=>s===d.s?!st.on.includes(s):st.on.includes(s)).join('');redraw();refocus(`[data-s=${d.s}]`)}
 else if(d.tab){tab=d.tab;redraw();refocus(`[data-tab=${d.tab}]`)}
 else if(d.a==='quotes'){st.q=!st.q;redraw();refocus('[data-a=quotes]')}
 else if(d.a==='close')closeBook();
 else if(b.id==='menu'){const o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)}
});
document.addEventListener('keydown',e=>{if(reader.hidden)return;if(e.key==='Escape')closeBook();
 if(!/INPUT|SELECT/.test(e.target.tagName)){if(e.key==='ArrowLeft')$('[data-go]:last-of-type',reader)?.click();if(e.key==='ArrowRight')$('[data-go]',reader)?.click()}
 if(e.key==='Tab'){const f=[...reader.querySelectorAll('button:not(:disabled),a,input,select,[tabindex]')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
let deb;$('#q').addEventListener('input',e=>{clearTimeout(deb);const v=e.target.value;deb=setTimeout(()=>{const was=(location.hash||'').startsWith('#/s/');const h=v.trim()?'#/s/'+encodeURIComponent(v):'#/';was?location.replace(h):location.hash=h},220)});
chrome();
fetch('data.json').then(r=>r.json()).then(d=>{D=d;addEventListener('hashchange',route);route()}).catch(()=>{main.innerHTML=`<p class="note">${t('fail')}</p>`});
