// Install the site as an app and keep every file on the device
{
const DATA='fiqh-data',KEY='fiqh-offline',MB=n=>Math.round(n/1048576);
const can='serviceWorker' in navigator&&'caches' in window&&isSecureContext;
const L=()=>st.lang==='ar',S=(en,ar)=>L()?ar:en;
let ask=null,busy=false,done=0,all=0,msg='',how=false;
const app=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ready=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
const DN='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',OK='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
const ios=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const steps=()=>ios()?S('To add the icon: in Safari, tap the Share button, then “Add to Home Screen”.','لإضافة الأيقونة: اضغط زر المشاركة في سفاري ثم «إضافة إلى الشاشة الرئيسية».'):S('To add the icon: open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.','لإضافة الأيقونة: افتح قائمة المتصفح (⋮) واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».');
window.drawInstall=()=>{
 const x=document.querySelector('#inst');if(!x)return;const p=s=>s?`<p${L()?' lang="ar"':''}>${s}</p>`:'',h=`<h2>${DN}${S('Use it offline','الاستعمال بلا إنترنت')}</h2>`;
 if(!can){x.innerHTML=h+p(S('This browser cannot save the site for offline use. Open it in Chrome, Edge or Safari.','هذا المتصفح لا يدعم الحفظ. افتح الموقع في كروم أو إيدج أو سفاري.'));return}
 if(busy){const c=all?Math.floor(done/all*100):0;x.innerHTML=h+p(S('Saving to this device. Keep the site open until it finishes.','جارٍ الحفظ على هذا الجهاز. اترك الموقع مفتوحًا حتى ينتهي.'))+`<div class="pbar" role="progressbar" aria-label="${S('Saving','الحفظ')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${c}"><i style="width:${c}%"></i></div>`+`<p id="ipc">${c}%</p>`+(how?p(steps()):'');return}
 if(ready()){x.innerHTML=h+p(S('Everything is saved on this device: the issues, the daleel, all eight books and Lane\'s Lexicon. Only links to Shamela and quran.com need the internet.','حُفظ كل شيء على هذا الجهاز: المسائل والأدلة والكتب الثمانية ومعجم لين. ولا تحتاج إلى الإنترنت إلا روابط الشاملة وquran.com.'))+(app()?'':p(steps()))+`<button class="cta" ${app()||!ask?'disabled':'data-inst'}>${app()||!ask?OK+S('Ready to use offline','جاهز بلا إنترنت'):DN+S('Add the app icon','إضافة أيقونة التطبيق')}</button>`;return}
 x.innerHTML=h+p(msg||S('Save the whole site, with all eight books and Lane\'s Lexicon, to this phone, tablet or computer. It downloads about 45 MB and takes about 170 MB of space, so use Wi-Fi.','احفظ الموقع كله مع الكتب الثمانية ومعجم لين على هاتفك أو جهازك اللوحي أو حاسوبك. ينزّل نحو 45 ميغابايت ويشغل نحو 170 ميغابايت، فاستعمل شبكة واي فاي.'))+`<button class="cta" data-inst>${DN}${S('Install to use offline','التثبيت للاستعمال بلا إنترنت')}</button>`;
};
const tick=()=>{const i=document.querySelector('#inst .pbar i');if(!i)return;const c=Math.floor(done/all*100)+'%';i.style.width=c;i.parentNode.setAttribute('aria-valuenow',parseInt(c));document.querySelector('#ipc').textContent=c};
const list=async()=>{const r=await fetch('offline-files.json?v='+VER,{cache:'no-cache'});if(!r.ok)throw 0;return r.json()};
const shell=()=>['./','index.html',...[...document.querySelectorAll('link[rel=stylesheet],script[src]')].map(e=>e.getAttribute('href')||e.getAttribute('src')),...['data','near','daleel'].map(f=>f+'.json?v='+VER)];
// a file is kept with its hash, so an interrupted or later save only fetches what is missing or changed
async function save(quiet){
 if(busy)return;busy=!quiet;done=0;all=0;msg='';drawInstall();let bad=0;
 try{
  if(!quiet&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  const F=await list(),c=await caches.open(DATA);all=F.reduce((a,f)=>a+f[1],0);
  const got0=[];for(const u of shell()){const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw 0;got0.push([u,r])}
  for(const [u,r] of got0){await c.delete(u,{ignoreSearch:true});await c.put(u,r)}
  const had=new Map();try{const o=await c.match('saved-list');if(o)for(const f of await o.json())had.set(f[0],f[2])}catch(e){}
  const have=new Set((await c.keys()).map(r=>r.url)),got=[];let i=0,full=false,n=0;
  const note=()=>c.put('saved-list',new Response(JSON.stringify(got)));
  const work=async()=>{while(i<F.length&&!full){const f=F[i++],u=new URL(f[0],location).href;
   try{if(!(have.has(u)&&had.get(f[0])===f[2])){const r=await fetch(f[0],{cache:'no-cache'});if(!r.ok)throw 0;await c.put(u,r)}got.push(f);if(++n%60===0)await note()}
   catch(e){bad++;if(e&&e.name==='QuotaExceededError')full=true}
   done+=f[1];if(!quiet)tick()}};
  await Promise.all(Array.from({length:6},work));await note();
  if(bad)msg=full?S('There is not enough free space on this device. Free some space, then press the button again.','لا توجد مساحة كافية على الجهاز. أفرغ بعض المساحة ثم اضغط الزر مرة أخرى.'):S('The internet dropped before everything was saved. Press the button again to carry on from where it stopped.','انقطع الاتصال قبل اكتمال الحفظ. اضغط الزر مرة أخرى للمتابعة من حيث توقف.');
  else try{localStorage.setItem(KEY,VER)}catch(e){}
 }catch(e){msg=S('It could not be saved. Connect to the internet, then press the button again.','تعذر الحفظ. اتصل بالإنترنت ثم اضغط الزر مرة أخرى.')}
 busy=false;drawInstall();
}
document.addEventListener('click',async e=>{
 if(!e.target.closest('[data-inst]'))return;
 how=false;if(!app()){if(ask){const a=ask;ask=null;a.prompt();a.userChoice.catch(()=>{}).then(()=>drawInstall())}else how=true}
 if(!ready())save();else drawInstall();
});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(!busy)drawInstall()});
addEventListener('appinstalled',()=>{ask=null;how=false;drawInstall()});
if(can){
 navigator.serviceWorker.register('sw.js').catch(()=>{});
 // the browser may have cleared its storage; and a new version of the site needs its changed files
 if(ready())caches.open(DATA).then(async c=>{if(!await c.match('saved-list')){localStorage.removeItem(KEY);drawInstall()}else if(ready()!==VER&&navigator.onLine)save(true)}).catch(()=>{});
}
drawInstall();
}
