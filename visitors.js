// Unique visitors, counted with GoatCounter: each device or browser is counted once, on its first visit. No cookies, nothing personal.
{
const GC='https://zax1972.goatcounter.com',P='/Fiqh-Compendium/unique-visitors',K='fiqh-visitor',box=document.querySelector('#visits');
const seen=()=>{try{return localStorage.getItem(K)}catch(e){return 1}};
let n=0;
const draw=()=>{if(!n)return;const ar=st.lang==='ar';box.lang=ar?'ar':'en';box.dir=ar?'rtl':'ltr';box.textContent='👁️ '+(ar?'عدد الزوار: '+n:n+(n==='1'?' unique visitor':' unique visitors')+' to this website');box.hidden=false};
const read=()=>fetch(GC+'/counter/'+encodeURIComponent(P)+'.json?r='+Math.floor(Date.now()/6e5)).then(r=>r.ok?r.json():null).then(j=>{n=j&&j.count&&j.count!=='0'?j.count:seen()==='1'?'1':0;draw()}).catch(()=>{});
document.addEventListener('click',e=>{if(e.target.closest('[data-l]'))setTimeout(draw)});
if(/\.github\.io$/.test(location.hostname)){
 if(seen())read();
 else{
  const s=document.createElement('script');s.async=true;s.dataset.goatcounter=GC+'/count';s.src='https://gc.zgo.at/count.js';window.goatcounter={no_onload:true,no_events:true};
  s.onerror=read;
  s.onload=()=>{const g=window.goatcounter;if(g.filter&&g.filter())return read();
   const i=new Image();i.onload=()=>{try{localStorage.setItem(K,'1')}catch(e){}read()};i.onerror=read;i.src=g.url({path:P,title:'Fiqh Compendium: unique visitors',event:false})};
  document.head.appendChild(s);
 }
}
}
