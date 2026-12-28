'use strict';
const VER=(document.currentScript.src.split('?v=')[1]||'');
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
 en:{search:'Search the issues',langs:['English','العربية','Both'],off:'off',next2:'Next chapter',prev2:'Previous chapter',conts:'Contents',conti:'All the issues',subs:'Sub-issues',branch:'Branch issues in the books',openall:'Open all chapters',closeall:'Close all chapters',fcont:'Find an issue',under:'Part of',subn:'sub-issues',big:'Larger text',small:'Smaller text',menu:'Chapters',cmp:'Compared rulings',all:'All headings in the books',books:'The eight books',about:'About this compendium',
  show:"Show the books' own words",hide:"Hide the books' own words",nohad:'(as quoted in the book; not found in the eleven collections searched)',dl:'Daleel',dshow:'Show the daleel',dhide:'Hide the daleel',nodl:'No daleel was found beside this ruling in the books searched. Open the page above to read around it.',dcon:'Daleel is on. Open any issue below to read it under each opinion.',dcoff:'Open any issue below, then press Daleel under an opinion.',cited:'As cited in another school\'s book:',filter:'Filter headings',insearch:'Search inside the books for this chapter',go:'Search',jump:'Go',vol:'Volume',page:'Page',prev:'Previous page',next:'Next page',close:'Close book',sham:'Open on Shamela',issues:'issues',none:'No issue matches those words. Try one word, or search inside the books from a chapter page.',pick:'Turn on at least one school at the top to see its opinion.',found:'pages found',nof:'Nothing found in this chapter of the books you have switched on.',busy:'Reading the books…',fail:'That page could not be loaded. Check your internet connection and try again.',cont:'Contents',more:'Showing the first 60 pages.'},
 ar:{search:'ابحث في المسائل',langs:['English','العربية','معًا'],off:'مخفي',next2:'الكتاب التالي',prev2:'الكتاب السابق',conts:'فهرس المسائل',conti:'فهرس المسائل',subs:'مسائل فرعية',branch:'فروع في الكتب',openall:'فتح جميع الكتب',closeall:'إغلاق الجميع',fcont:'ابحث عن مسألة',under:'من مسألة',subn:'مسألة فرعية',big:'تكبير الخط',small:'تصغير الخط',menu:'الأبواب',cmp:'المسائل المقارنة',all:'جميع عناوين الكتب',books:'الكتب الثمانية',about:'عن الموسوعة',
  show:'إظهار نصوص الكتب',hide:'إخفاء نصوص الكتب',nohad:'(كما في الكتاب، ولم يوقف عليه في الكتب الأحد عشر المبحوثة)',dl:'الدليل',dshow:'إظهار الأدلة',dhide:'إخفاء الأدلة',nodl:'لم يوقف على دليل بجوار هذا الحكم في الكتب التي بُحث فيها. افتح الموضع أعلاه لقراءة ما حوله.',dcon:'الأدلة ظاهرة. افتح أي مسألة أدناه لقراءة دليل كل قول تحته.',dcoff:'افتح أي مسألة أدناه ثم اضغط «الدليل» تحت القول.',cited:'كما ورد في كتاب مذهب آخر:',filter:'تصفية العناوين',insearch:'البحث في نصوص الكتب ضمن هذا الكتاب',go:'بحث',jump:'انتقال',vol:'الجزء',page:'الصفحة',prev:'الصفحة السابقة',next:'الصفحة التالية',close:'إغلاق الكتاب',sham:'فتح في المكتبة الشاملة',issues:'مسألة',none:'لا توجد مسألة بهذه الكلمات. جرب كلمة واحدة، أو ابحث في نصوص الكتب من صفحة الباب.',pick:'اختر مذهبًا واحدًا على الأقل من الأعلى.',found:'صفحة',nof:'لا توجد نتائج في هذا الباب من الكتب المختارة.',busy:'جارٍ البحث في الكتب…',fail:'تعذر تحميل الصفحة. تحقق من الاتصال ثم حاول مرة أخرى.',cont:'الفهرس',more:'تظهر أول 60 صفحة.'}};
const IC={tah:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9 14a3 3 0 0 0 3 3',sal:'M5 21V11c0-4 4-5 7-8 3 3 7 4 7 8v10zM9 21v-7a3 3 0 0 1 6 0v7',jan:'M4 21h16M7 21v-9a5 5 0 0 1 10 0v9M10 12h4M10 15h4',zak:'M4 8c0-4 11-4 11 0s-11 4-11 0zM4 8v5c0 4 11 4 11 0V8M9 16v2c0 4 11 4 11 0v-5c0-2-2-3-5-3',saw:'M19 15A8 8 0 1 1 10 4a7 7 0 0 0 9 11zM17 4l.8 2.2L20 7l-2.2.8L17 10l-.8-2.2L14 7l2.2-.8z',haj:'M4 7l8-4 8 4v11l-8 3-8-3zM4 7l8 3 8-3M12 10v11M4 11l8 3 8-3',udh:'M7 9a3 3 0 0 1 5-2 3 3 0 0 1 5 2 3 3 0 0 1 0 6H8a3 3 0 0 1-1-6zM9 15v5M16 15v5M17 10l4-1-1 4-2 1',dha:'M3 12c4-6 10-6 14-1l4-4v10l-4-4c-4 5-10 5-14-1zM8 11h.01',aym:'M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v8-4a1.5 1.5 0 0 1 3 0v5c0 5-3 7-6 7-4 0-5-2-8-7-1-2 1-3 2-2z',buy:'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM2 14c1 3 5 3 6 0M16 14c1 3 5 3 6 0',rah:'M8 11a4 4 0 1 1 0 .1zM15 12h7M19 12v4M22 12v3',shk:'M9 11a3 3 0 1 0 0-.1zM3 20c0-7 12-7 12 0M16 5a3 3 0 0 1 0 6M17 14c3 0 4 3 4 6',ija:'M12 3a9 9 0 1 0 .1 0zM12 7v5l4 2',gha:'M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6',waq:'M12 21c0-5 0-8-1-11M11 10C8 6 5 6 3 8c3-1 5 0 8 2M11 10C9 5 11 3 14 3c-2 2-3 4-3 7M11 10c4-3 8-2 9 1-3-2-6-2-9-1M6 21h12',far:'M12 3v6M5 15v-3h14v3M12 9v6M9 3h6M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4z',nik:'M9 9a6 6 0 1 0 .1 0zM15 9a6 6 0 1 1-1 11M12 4l3-2 3 2-3 4z',tal:'M12 21v-7M12 14C12 9 6 10 5 4M12 14c0-5 6-4 7-10M3 6l2-3 3 2M16 5l3-2 2 3',rad:'M12 20C5 15 3 12 3 9a4 4 0 0 1 9-2 4 4 0 0 1 9 2c0 3-2 6-9 11z',jin:'M8 20L4 16a3 3 0 0 1 0-4l8-8a3 3 0 0 1 4 0l4 4a3 3 0 0 1 0 4l-8 8a3 3 0 0 1-4 0zM9 12h.01M12 9h.01M12 15h.01M15 12h.01M12 12h.01',hud:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12h6',jih:'M6 21V3M6 4c5-2 7 3 13 1v9c-6 2-8-3-13-1',qad:'M13 4l6 6M10 7l6 6M11 6l6 6M13 10L4 19M12 21h9',itq:'M9 12a4 4 0 0 1-4 4 4 4 0 0 1 0-8M15 12a4 4 0 0 0 4 4 4 4 0 0 0 0-8M12 4V2M8 5L7 3M16 5l1-2'};
const icon=i=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[i]}"/></svg>`;
const BK='<svg class="bk" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/></svg>';
const LIST='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>';
const IMAM={H:['Abu Hanifah, d. 150 AH','أبو حنيفة ت 150هـ'],M:['Malik, d. 179 AH','مالك ت 179هـ'],S:["al-Shafi'i, d. 204 AH",'الشافعي ت 204هـ'],N:['Ahmad, d. 241 AH','أحمد ت 241هـ']};
const PART=[['Worship','العبادات','tah sal jan zak saw haj udh dha aym'],['Trade and property','المعاملات','buy rah shk ija gha waq far'],['Marriage and family','الأحوال الشخصية','nik tal rad'],['Justice and state','الجنايات والقضاء','jin hud jih qad itq']];
let D, st={lang:'both',on:'HMSN',q:false,d:false,fs:0};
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
 $('#q').placeholder=t('search');$('#q').setAttribute('aria-label',t('search'));$('#menu b').textContent=t('menu');
 $('#lang').innerHTML=['en','ar','both'].map((l,i)=>`<button data-l="${l}" aria-pressed="${st.lang===l}">${t('langs')[i]}</button>`).join('');
 $('#schools').innerHTML=Object.entries(SCH).map(([k,v])=>`<button class="sw ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}">${ar?v[1]:v[0]}</button>`).join('');
}
function drawNav(cur){
 const ar=st.lang==='ar',cnt=c=>c.babs.reduce((a,b)=>a+b.m.length,0),C=i=>D.chapters.find(c=>c.id===i);
 document.body.dataset.page=cur||'home';
 nav.innerHTML=`<a class="ct" href="#/contents"${cur==='contents'?' aria-current="page"':''}>${LIST}${one(T.en.conts,T.ar.conts)}</a>`+PART.map(p=>`<h2>${one(p[0],p[1])}</h2>`+p[2].split(' ').map(C).map(c=>`<a href="#/c/${c.id}"${c.id===cur?' aria-current="page"':''}>${icon(c.id)}${one(c.en,c.ar)}<small>${cnt(c)}</small></a>`).join('')).join('')+
 `<h2>${one('More','المزيد')}</h2><a href="#/books"${cur==='books'?' aria-current="page"':''}>${BK}${one(T.en.books,T.ar.books)}</a><a href="#/about"${cur==='about'?' aria-current="page"':''}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 .1 0zM12 11v5M12 8h.01"/></svg>${one(T.en.about,T.ar.about)}</a>`;
 const on=$('[aria-current]',nav);if(on&&nav.scrollHeight>nav.clientHeight)nav.scrollTop=Math.max(0,on.offsetTop-nav.clientHeight/2);
}
const banner=(i,en,ar,sub)=>`<div class="ban">${i?`<span class="med">${i}</span>`:''}<div><h1>${tw(en,ar)}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`;
const rl=r=>`#/b/${r[0]}/${r[1]}/${r[5]}-${r[6]}`;
const ttl=(m,h)=>`${st.lang!=='ar'?`<a href="${h}">${esc(m.en)}</a>`:''}${st.lang!=='en'?`<a lang="ar" href="${h}">${esc(m.ar)}</a>`:''}`;
let DL=null;
const COL={bu:['Bukhari','البخاري',1681],mt:['Muslim','مسلم',1727],ad:['Abu Dawud','أبو داود',1726],ti:['Tirmidhi','الترمذي',1435],na:["Nasa'i",'النسائي',829],im:['Ibn Majah','ابن ماجه',1198],mk:["Malik's Muwatta",'الموطأ',1699],ah:['Ahmad','أحمد',25794],ik:['Ibn Khuzaymah','ابن خزيمة',1446],dq:['Daraqutni','الدارقطني',9771],by:['Bayhaqi','البيهقي',7861]};
// books read on Shamela only: name, Shamela number, school
const XB={is:['Al-Ishraf','الإشراف',14245,'M'],ma:["Al-Ma'unah",'المعونة',9627,'M'],dh:['Al-Dhakhirah','الذخيرة',1717,'M'],mu:['Al-Muntaqa','المنتقى',6684,'M'],cu:["'Uyun al-Masa'il",'عيون المسائل',14467,'M'],hi:['Al-Hidayah','الهداية',11820,'H'],mb:['Al-Mabsut','المبسوط',5423,'H'],hw:['Al-Hawi al-Kabir','الحاوي الكبير',6157,'S'],mm:['Mughni al-Muhtaj','مغني المحتاج',11444,'S'],ka:['Al-Kafi','الكافي',21731,'N'],ks:["Kashshaf al-Qina'",'كشاف القناع',21642,'N']};
const SH='https://shamela.ws/book/',OUT='<svg class="bk" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const KIND={H:['Hadith','حديث'],A:['The Companions','أثر'],R:['Reasoning','تعليل'],I:['Consensus','إجماع']};
const refX=r=>{const b=XB[r[0]],ar=st.lang==='ar';return `<a class="ref ${b[3]}"${ar?' lang="ar"':''} target="_blank" rel="noopener" href="${SH+b[2]}${r[1]?'/'+r[1]:''}">${OUT}${b[ar?1:0]} <bdi>${r[2]}/${r[3]}</bdi></a>`};
const refA=r=>XB[r[0]]?refX(r):st.lang==='ar'?`<a class="ref ${BOOK[r[0]][4]}" lang="ar" href="${rl(r)}">${BK}${BOOK[r[0]][1]} <bdi>${r[2]}/${r[3]}</bdi></a>`:`<a class="ref ${BOOK[r[0]][4]}" href="${rl(r)}">${BK}${BOOK[r[0]][0]} ${r[2]}/${r[3]}</a>`;
function kind(s,h){
 if(s[0]==='Q'){const n=s.slice(1),[a,b]=n.split(':');return `<a class="kd q" target="_blank" rel="noopener" href="https://quran.com/${a}/${b}">${one("Qur'an",'القرآن')} <bdi>${n}</bdi></a>`}
 const k=KIND[s[0]],ar=st.lang==='ar';
 return `<span class="kd">${one(k[0],k[1])}${s!=='H'?'':h&&h.length?': '+h.map(x=>`<a${ar?' lang="ar"':''} target="_blank" rel="noopener" href="${SH+COL[x[0]][2]}${x[2]?'/'+x[2]:''}">${COL[x[0]][ar?1:0]}${x[1]?` <bdi>${x[1]}</bdi>`:''}</a>`).join(ar?'، ':', '):`<small> ${t('nohad')}</small>`}</span>`;
}
function daleel(id,s){
 const L=(DL[id]||{})[s];if(!L)return `<p class="note">${t('nodl')}</p>`;
 return L.map(e=>{const r=e.slice(3),sc=(XB[r[0]]||[])[3]||BOOK[r[0]][4];return `<div class="ev">${kind(e[0],e[2])}${st.lang!=='ar'?`<p>${esc(e[1])}</p>`:''}${st.lang!=='en'?`<blockquote lang="ar">${esc(r[4])}</blockquote>`:''}<div class="src">${sc!==s?`<small>${t('cited')}</small>`:''}${refA(r)}</div></div>`}).join('');
}
async function fillDl(d){
 const x=$('div',d),[id,s]=d.dataset.dl.split('|');
 if(!DL)try{DL=await get('daleel.json?v='+VER)}catch(e){x.innerHTML=`<p class="note">${t('fail')}</p>`;return}
 x.innerHTML=daleel(id,s);
}
const dlbox=(id,s)=>{const k=`d-${id}-${s}`,o=st.d||opened.has(k);return `<details class="dl" data-k="${k}" data-dl="${id}|${s}"${o?' open':''}><summary>${one(T.en.dl,T.ar.dl)}</summary><div>${o&&DL?daleel(id,s):''}</div></details>`};
function cells(m){
 const on=schools();if(!on.length)return `<p class="note" style="padding:12px 16px">${t('pick')}</p>`;
 return `<div class="cells" style="--n:${on.length};--n2:${Math.min(2,on.length)}">`+on.map(s=>{const o=m.ops[s];
  return `<section class="cell ${s}"><h4>${tw(SCH[s][0],SCH[s][1])}</h4>`+
  (st.lang==='both'?`<div class="duo"><p>${esc(o.en)}</p><p lang="ar">${esc(o.ar)}</p></div>`:st.lang==='ar'?`<p lang="ar">${esc(o.ar)}</p>`:`<p>${esc(o.en)}</p>`)+
  (st.q?o.refs.map(r=>`<blockquote lang="ar">${esc(r[4])}<cite>${BOOK[r[0]][1]} ${r[2]}/${r[3]}</cite></blockquote>`).join(''):'')+
  `<div class="refs">`+o.refs.map(r=>st.lang==='ar'?`<a class="ref" lang="ar" href="${rl(r)}">${BK}${BOOK[r[0]][1]} <bdi>${r[2]}/${r[3]}</bdi></a>`:`<a class="ref" href="${rl(r)}">${BK}${BOOK[r[0]][0]} ${r[2]}/${r[3]}</a>`).join('')+`</div>${dlbox(m.id,s)}</section>`}).join('')+`</div>`;
}
const opened=new Set();
function masala(m){
 const P=m.p&&D.masail[m.p];
 return `<article class="mas" id="m-${m.id}">${P?`<p class="und">${t('under')} ${one(P.en,P.ar)}</p>`:''}<h3>${ttl(m,'#/m/'+m.id)}</h3>${cells(m)}`+
 (m.s?`<div class="subs"><h4>${one(T.en.subs,T.ar.subs)}</h4>${m.s.map(i=>D.masail[i]).map(x=>`<details id="m-${x.id}" data-k="${x.id}"${opened.has(x.id)?' open':''}><summary>${tw(x.en,x.ar)}</summary>${cells(x)}</details>`).join('')}</div>`:'')+
 (m.nb?`<details class="br" data-k="b-${m.id}" data-b="${m.id}"${opened.has('b-'+m.id)?' open':''}><summary>${one(T.en.branch,T.ar.branch)}</summary><div></div></details>`:'')+`</article>`;
}
document.addEventListener('toggle',async e=>{const d=e.target;if(!d.dataset||!d.dataset.k)return;if(d.dataset.dl){if(!st.d)d.open?opened.add(d.dataset.k):opened.delete(d.dataset.k);if(d.open&&!$('div',d).innerHTML)fillDl(d);return}d.open?opened.add(d.dataset.k):opened.delete(d.dataset.k);
 if(!d.open||!d.dataset.b)return;const x=$('div',d);
 try{const L=(await get('near.json?v='+VER))[d.dataset.b].filter(r=>st.on.includes(BOOK[r[0]][4]));
  x.innerHTML=[...new Set(L.map(r=>r[0]))].map(k=>`<div class="${BOOK[k][4]}"><h5>${one(BOOK[k][0],BOOK[k][1])}</h5><ul>${L.filter(r=>r[0]===k).map(r=>`<li><a lang="ar" href="#/b/${k}/${r[1]}/${r[2]}-${r[3]}">${esc(r[4])}</a></li>`).join('')}</ul></div>`).join('')||`<p class="note">${t('pick')}</p>`;
 }catch(z){x.innerHTML=`<p class="note">${t('fail')}</p>`}},true);
const qbtn=()=>`<button class="btn" data-a="daleel" aria-pressed="${st.d}">${st.d?t('dhide'):t('dshow')}</button><button class="btn" data-a="quotes" aria-pressed="${st.q}">${st.q?t('hide'):t('show')}</button>`;
function home(){
 drawNav('');
 const n=Object.keys(D.masail).length,ar=st.lang==='ar';
 main.innerHTML=`<div class="hero"><h1><span lang="ar">الموسوعة الفقهية المقارنة</span>${ar?'':'<span>The four schools, side by side</span>'}</h1>
 <div class="arches">${Object.entries(SCH).map(([k,v])=>`<button class="arch ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}"><i></i><span>${ar?'':`<strong>${v[0]}</strong>`}${st.lang==='en'?'':`<strong lang="ar">${v[1]}</strong>`}<small${ar?' lang="ar"':''}>${IMAM[k][ar?1:0].replace(/, | (?=ت )/,'<br>')}</small></span></button>`).join('')}</div>
 <p>${one(`${n} issues, each opinion linked to its page in the book. Tap an arch to show or hide that school.`,`${n} مسألة، وكل قول محال إلى صفحته في كتابه. اضغط على المحراب لإظهار المذهب أو إخفائه.`)}</p><a class="cta" href="#/contents">${LIST}${one('See all the issues','فهرس جميع المسائل')}</a></div><div class="duty"><section id="inst"></section><section><h2>${BK}${one("Lane's Lexicon",'معجم لين')}</h2><p>${one("Press and hold any Arabic word on this site, or in the books, to see its meaning in Lane's Lexicon.",'اضغط مطولًا على أي كلمة عربية في الموقع أو في الكتب لترى معناها بالإنجليزية في معجم لين.')}</p><div class="try"><small>${one('Try it here:','جرّب هنا:')}</small><b lang="ar">الطهارة</b><b lang="ar">الزكاة</b></div></section></div>`+
 PART.map(p=>`<h2>${tw(p[0],p[1])}</h2><div class="home">${p[2].split(' ').map(i=>D.chapters.find(c=>c.id===i)).map(c=>`<a href="#/c/${c.id}"><span class="med">${icon(c.id)}</span><span class="nm">${tw(c.en,c.ar)}</span></a>`).join('')}</div>`).join('');
 window.drawInstall&&drawInstall();
}
let cOpen=null;
function contents(){
 drawNav('contents');if(!cOpen)cOpen=new Set(innerWidth>900?D.chapters.map(c=>c.id):['tah']);
 const n=Object.values(D.masail).filter(m=>!m.p).length,sn=Object.keys(D.masail).length-n;
 main.innerHTML=banner(LIST,T.en.conti,T.ar.conti,`${n} ${t('issues')}, ${sn} ${t('subn')}`)+`<div class="bar"><input class="fld" id="cf" type="search" style="flex:1 1 220px;width:auto;min-width:0" placeholder="${t('fcont')}" aria-label="${t('fcont')}"><button class="btn" data-a="all"></button><button class="btn" data-a="daleel" aria-pressed="${st.d}">${st.d?t('dhide'):t('dshow')}</button></div><p class="note" id="dn">${st.d?t('dcon'):t('dcoff')}</p><div id="cl"></div>`;
 const lab=()=>{$('[data-a=all]').textContent=cOpen.size===D.chapters.length?t('closeall'):t('openall')};
 const draw=f=>{const w=low(f).split(/\s+/).filter(Boolean),hit=(m,c)=>{const s=low([m.en,m.ar,c.en,c.ar].join(' '));return w.every(x=>s.includes(x))};let any=false;
  const li=(m,no)=>`<li><a href="#/m/${m.id}"><b>${no}</b>${tw(m.en,m.ar)}</a></li>`;
  $('#cl').innerHTML=PART.map(p=>{const h=p[2].split(' ').map(i=>D.chapters.find(c=>c.id===i)).map(c=>{let k=0;
   const body=c.babs.map(b=>{const L=b.m.map(i=>D.masail[i]).map(m=>{const no=++k,S=(m.s||[]).map((i,j)=>[D.masail[i],no+'.'+(j+1)]),me=hit(m,c),ss=S.filter(x=>me||hit(x[0],c));return me||ss.length?li(m,no)+(ss.length?`<li class="sb"><ul>${ss.map(x=>li(...x)).join('')}</ul></li>`:''):''}).join('');return L?`<h4>${tw(b.en,b.ar)}</h4><ul>${L}</ul>`:''}).join('');
   if(!body)return '';any=true;return `<details class="ch" data-c="${c.id}"${w.length||cOpen.has(c.id)?' open':''}><summary>${icon(c.id)}${tw(c.en,c.ar)}</summary>${body}<a class="go" href="#/c/${c.id}">${one('Open this chapter','فتح هذا الكتاب')}</a></details>`}).join('');return h?`<h2>${tw(p[0],p[1])}</h2><div class="chs">${h}</div>`:''}).join('')||`<p class="note">${t('none')}</p>`};
 draw('');lab();$('#cf').oninput=e=>draw(e.target.value);
 $('[data-a=all]').onclick=()=>{cOpen=new Set(cOpen.size===D.chapters.length?[]:D.chapters.map(c=>c.id));draw($('#cf').value);lab()};
 $('#cl').addEventListener('toggle',e=>{const c=e.target.dataset.c;if(!c||$('#cf').value)return;e.target.open?cOpen.add(c):cOpen.delete(c);lab()},true);
}
let tab='cmp';
function chapter(id){
 const c=D.chapters.find(x=>x.id===id);if(!c)return home();drawNav(id);
 const cnt=c.babs.reduce((a,b)=>a+b.m.length,0),ix=D.chapters.indexOf(c),pv=D.chapters[ix-1],nx=D.chapters[ix+1],go=(x,l,k)=>x?`<a class="${k}" href="#/c/${x.id}"><small>${t(l)}</small>${one(x.en,x.ar)}</a>`:'<span></span>';
 main.innerHTML=banner(icon(id),c.en,c.ar,`${cnt} ${t('issues')}`)+`<div class="bar"><div class="seg tabs"><button data-tab="cmp" aria-pressed="${tab==='cmp'}">${t('cmp')}</button><button data-tab="all" aria-pressed="${tab==='all'}">${t('all')}</button></div>${tab==='cmp'?qbtn():''}</div>${tab==='cmp'&&c.babs.length>1?`<div class="chips">${c.babs.map((x,i)=>`<button data-bab="${i}">${one(x.en,x.ar)}</button>`).join('')}</div>`:''}<div id="body"></div><div class="pn">${go(pv,'prev2','pv')}${go(nx,'next2','nx')}</div>`;
 const b=$('#body');
 if(tab==='cmp')b.innerHTML=c.babs.map((x,i)=>`<h2 id="bab${i}">${tw(x.en,x.ar)}</h2>`+x.m.map(i=>masala(D.masail[i])).join('')).join('');
 else headings(c,b);
}
const books=()=>schools().flatMap(s=>[...SCH[s][2]]);
const inR=(rg,i)=>rg.some(([a,z])=>i>=a&&i<z);
function vp(k,i){const v=D.books[k].vols;let x=v[0];for(const y of v)if(y[1]<=i)x=y;return x}
async function headings(c,b){
 b.innerHTML=`<form class="bar" id="bs"><input class="fld" lang="ar" style="flex:1 1 200px;width:auto;min-width:0" name="w" aria-label="${t('insearch')}" placeholder="${t('insearch')}"><button class="btn">${t('go')}</button></form><div id="res"></div><input class="fld" id="hf" lang="ar" aria-label="${t('filter')}" placeholder="${t('filter')}" style="margin:0 0 16px"><div class="toc"></div>`;
 const bx=$('.toc',b);if(!books().length){bx.innerHTML=`<p class="note">${t('pick')}</p>`;return}
 try{
  const L=await Promise.all(books().map(async k=>[k,(await get(`lib/${k}/toc.json`)).filter(h=>inR(c.rg[k],h[0]))]));
  const draw=f=>{f=norm(f.trim());bx.innerHTML=L.map(([k,h])=>{const g=f?h.filter(x=>norm(x[2]).includes(f)):h;
   return `<section class="${BOOK[k][4]}"><h3>${one(BOOK[k][0],BOOK[k][1])} (${g.length})</h3><ol>${g.map(x=>`<li><a lang="ar" class="${/^(كتاب|باب)/.test(x[2])?'l1':''}" href="#/b/${k}/${x[0]}/${x[3]}-${x[4]}"><span>${esc(x[2])}</span><small>${vp(k,x[0])[0]}</small></a></li>`).join('')}</ol></section>`}).join('')};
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
 document.body.dataset.page='search';main.innerHTML=`<h1 class="plain">${h.length} ${t('issues')}</h1><div class="bar">${qbtn()}</div>`+(h.length?h.map(masala).join(''):`<p class="note">${t('none')}</p>`);
}
function lib(){
 drawNav('books');
 main.innerHTML=banner(BK,'The eight books','الكتب الثمانية')+`<div class="toc" style="margin-top:20px">`+Object.keys(BOOK).map(k=>{const b=BOOK[k],d=D.books[k];return `<section class="${b[4]}"><h3>${tw(b[0],b[1])}</h3><p style="padding:0 16px;margin:12px 0 0">${one(b[2],b[3])}</p><div class="refs" style="padding-bottom:16px">${d.vols.map(v=>`<a class="ref" aria-label="${b[0]}, ${t('vol')} ${v[0]}" href="#/b/${k}/${v[1]}">${v[0]}</a>`).join('')}</div></section>`}).join('')+`</div>`;
}
function about(){
 drawNav('about');const n=Object.keys(D.masail).length,r=Object.values(D.masail).flatMap(m=>Object.values(m.ops)).reduce((a,o)=>a+o.refs.length,0);
 main.innerHTML=banner('','About this compendium','عن هذه الموسوعة')+(st.lang!=='ar'?`<div class="note"><p>It compares ${n} issues and sub-issues across the four schools, with ${r} references to eight books. All eight books are included in full, and each chapter lists every heading the books have on it.</p><p>The short Arabic and English summaries were written by an AI, Claude, to match the cited pages. They are study notes, not fatwas. Where a school has several views, the summary gives the relied-upon one and may leave others out. The daleel under each opinion was also chosen by the AI and tied to the page that carries it. Where the eight books gave none, or only another school\'s book had it, it was taken where possible from other books of the same school on <a href="https://shamela.ws">al-Maktabah al-Shamilah</a>, such as al-Ishraf and al-Dhakhirah; those links open Shamela. Each hadith was looked up by its wording in eleven collections there, and only the collections where it was found are named, with its number. The number says where it is, not how strong it is. Links to Abu Dawud and Ibn Majah open the hadith; the others open the book, where you type the number. The English is a short gist, not a translation. </p><p>Pressing and holding an Arabic word opens Edward Lane\'s Arabic-English Lexicon (1863 to 1893). A program matched the words to their roots, so some open the wrong entry. Lane died before finishing, so his entries from ق on are shorter. Names of scholars and books get a short note written by the AI, not by Lane. </p><p>The number of visitors is counted anonymously with GoatCounter, without cookies: each device or browser once. "Branch issues in the books" lists the headings and notes that follow each cited passage in the book itself; they are found automatically, so a few may belong to the next topic. Read the cited page, and ask a qualified scholar before acting on a ruling or teaching it. The chapters on penalties, jihad and emancipation describe classical law as the books record it.</p><p>Volume and page numbers follow the printed editions used by al-Maktabah al-Shamilah. In al-Majmu', volumes 10 to 12 are by al-Subki and 13 to 20 by al-Muti'i.</p><p>The digital texts come from al-Maktabah al-Shamilah through the <a href="https://github.com/OpenITI">OpenITI corpus</a>, licensed CC BY-NC-SA 4.0 for non-commercial use.</p></div>`:'')+
 (st.lang!=='en'?`<div class="note" lang="ar" style="margin-inline-start:${st.lang==='both'?'0':'0'}"><p>تقارن الموسوعة ${n} مسألة أصلية وفرعية بين المذاهب الأربعة، وفيها ${r} إحالة إلى ثمانية كتب. والكتب الثمانية مضمّنة بنصها الكامل، وفي كل باب جميع عناوينه في تلك الكتب.</p><p>الخلاصات العربية والإنجليزية كتبها الذكاء الاصطناعي (Claude) على وفق الصفحات المحال إليها، وهي للدراسة لا للفتوى، وتقتصر غالبًا على المعتمد في المذهب. والأدلة المذكورة تحت كل قول اختارها الذكاء الاصطناعي وأحالها إلى الصفحة التي وردت فيها. وما لم يوجد دليله في الكتب الثمانية، أو وُجد في كتاب مذهب آخر، أُخذ ما أمكن من كتب أخرى للمذهب نفسه في المكتبة الشاملة كالإشراف والذخيرة، وروابطها تفتح الشاملة. وبُحث عن كل حديث بلفظه في أحد عشر كتابًا من كتب السنة هناك، ولم يُذكر إلا ما وُجد فيه مع رقمه، والرقم للدلالة على الموضع لا للحكم على الحديث. والضغط المطول على كلمة عربية يفتح معجم إدوارد لين العربي الإنجليزي، وقد ربط برنامج آلي الكلمات بجذورها فقد يخطئ في بعضها، وأما أسماء العلماء والكتب فعليها تعريف قصير من الذكاء الاصطناعي لا من لين. أما «فروع في الكتب» فهي العناوين والفروع التالية للموضع المحال إليه في الكتاب نفسه، جُمعت آليًّا وقد يتعلق بعضها بالمسألة التالية. فارجع إلى الصفحة المذكورة، واسأل أهل العلم قبل العمل بالحكم أو تدريسه.</p><p>أرقام الأجزاء والصفحات موافقة لطبعات المكتبة الشاملة. والأجزاء 10-12 من المجموع للسبكي، و13-20 للمطيعي.</p><p>النصوص الرقمية من المكتبة الشاملة عن طريق مشروع OpenITI برخصة CC BY-NC-SA 4.0 للاستعمال غير التجاري.</p></div>`:'');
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
 reader.hidden=false;reader.style.setProperty('--fs',st.fs||0);document.body.style.overflow='hidden';reader.className=BOOK[k][4];
 const vol=vp(k,i),v=pg?pg[0]:vol[0],p=pg?pg[1]:'';
 let body='';
 if(pg){let o=0;const [s,e]=hl||[-1,-1];
  body=pg.slice(2).map(x=>{const y=x[0],s0=x.slice(1),a=o;o+=s0.length+1;if(y==='r')return '<hr>';
   let h;const f=Math.max(0,s-a),g=Math.min(s0.length,e-a);
   h=hl&&g>f&&s<a+s0.length&&e>a?esc(s0.slice(0,f))+'<mark>'+esc(s0.slice(f,g))+'</mark>'+esc(s0.slice(g)):esc(s0);
   return y==='h'?`<h3>${h}</h3>`:`<p class="${y}">${h}</p>`}).join('')
 }else body=`<p>${t('fail')}</p>`;
 reader.setAttribute('aria-label',BOOK[k][0]);
 reader.innerHTML=`<header><button class="btn" data-a="close">${t('close')}</button><div class="ttl">${one(BOOK[k][0],BOOK[k][1])}<small>${t('vol')} ${v}, ${t('page')} ${p}</small></div><div class="seg"><button data-fs="-1" aria-label="${t('small')}">A−</button><button data-fs="1" aria-label="${t('big')}">A+</button></div>${pg?`<a class="btn" target="_blank" rel="noopener" href="${shamela(k,i,v,p)}">${t('sham')}</a>`:''}</header>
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
 shown=back=h;drawer(false);
 if(a[0]!=='s')$('#q').value='';
 if(a[0]==='c')chapter(a[1]);
 else if(a[0]==='m'&&D.masail[a[1]]){const m=D.masail[a[1]];if(m.p)opened.add(m.id);chapter(m.ch);const e=$('#m-'+m.id);if(e){e.scrollIntoView();e.classList.add('hit')}return}
 else if(a[0]==='s'){$('#q').value=decodeURIComponent(a[1]||'');results($('#q').value)}
 else if(a[0]==='contents')contents();else if(a[0]==='books')lib();else if(a[0]==='about')about();else home();
 scrollTo(0,0);
}
function drawer(o){nav.classList.toggle('open',o);$('#shade').hidden=!o;$('#menu').setAttribute('aria-expanded',o);if(o)$('a',nav).focus({preventScroll:true})}
$('#shade').onclick=()=>drawer(false);
function redraw(){
 // keep the issue being read in place when a switch changes the layout
 const m=[...document.querySelectorAll('.mas')].find(e=>e.getBoundingClientRect().bottom>90),y=m&&m.getBoundingClientRect().top;
 save();chrome();const a=(shown||'#/').slice(2).split('/');
 a[0]==='c'?chapter(a[1]):a[0]==='m'?chapter(D.masail[a[1]].ch):a[0]==='s'?results($('#q').value):a[0]==='contents'?contents():a[0]==='books'?lib():a[0]==='about'?about():home();
 if(m){const e=document.getElementById(m.id);if(e&&scrollY>0)scrollBy(0,e.getBoundingClientRect().top-y)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 const refocus=s=>{const x=$(s);x&&x.focus({preventScroll:true})};
 if(d.l){st.lang=d.l;redraw();refocus(`[data-l=${d.l}]`)}
 else if(d.s){st.on=Object.keys(SCH).filter(s=>s===d.s?!st.on.includes(s):st.on.includes(s)).join('');redraw();refocus(b.classList.contains('arch')?`.arch[data-s=${d.s}]`:`.sw[data-s=${d.s}]`)}
 else if(d.bab){$('#bab'+d.bab).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 else if(d.fs){st.fs=Math.max(-2,Math.min(5,(st.fs||0)+ +d.fs));save();reader.style.setProperty('--fs',st.fs)}
 else if(d.tab){tab=d.tab;redraw();refocus(`[data-tab=${d.tab}]`)}
 else if(d.a==='quotes'){st.q=!st.q;redraw();refocus('[data-a=quotes]')}
 else if(d.a==='daleel'){st.d=!st.d;if(!st.d)for(const k of [...opened])if(k.startsWith('d-'))opened.delete(k);const go=()=>{redraw();refocus('[data-a=daleel]')};DL||!st.d?go():get('daleel.json?v='+VER).then(x=>{DL=x;go()}).catch(go)}
 else if(d.a==='close')closeBook();
 else if(b.id==='menu'){drawer(!nav.classList.contains('open'))}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){drawer(false);$('#menu').focus()}if(reader.hidden)return;if(e.key==='Escape')closeBook();
 if(!/INPUT|SELECT/.test(e.target.tagName)){if(e.key==='ArrowLeft')$('[data-go]:last-of-type',reader)?.click();if(e.key==='ArrowRight')$('[data-go]',reader)?.click()}
 if(e.key==='Tab'){const f=[...reader.querySelectorAll('button:not(:disabled),a,input,select,[tabindex]')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
let deb;$('#q').addEventListener('input',e=>{clearTimeout(deb);const v=e.target.value;deb=setTimeout(()=>{const was=(location.hash||'').startsWith('#/s/');const h=v.trim()?'#/s/'+encodeURIComponent(v):'#/';was?location.replace(h):location.hash=h},220)});
chrome();
fetch('data.json?v='+VER).then(r=>r.json()).then(async d=>{D=d;if(st.d)try{DL=await get('daleel.json?v='+VER)}catch(e){}addEventListener('hashchange',route);route()}).catch(()=>{main.innerHTML=`<p class="note">${t('fail')}</p>`});
