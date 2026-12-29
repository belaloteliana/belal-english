// Put Bill on the home screen of a phone or a computer.
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let askInst=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();askInst=e;if(S.view==='home'&&!S.menu)render()});
addEventListener('appinstalled',()=>{askInst=null;if(/home|inst/.test(S.view)){A.home();render()}toast('Bill is installed. Open it from your home screen.')});
const canInst=()=>!standalone()&&/^http/.test(location.protocol);
const DEV=/iphone|ipad/i.test(navigator.userAgent)||/mac/i.test(navigator.platform)&&navigator.maxTouchPoints>1?'ios':/android/i.test(navigator.userAgent)?'and':'pc';
const HOW={and:['On an Android phone',['Open this page in Chrome','If you opened it from a chat, copy the link and open it in Chrome.'],['Tap the three dots','They are at the top of Chrome.'],['Tap Add to Home screen','On some phones it says Install app.'],['Tap Install','Bill appears with your other apps.']],
 ios:['On an iPhone or iPad',['Open this page in Safari','If you opened it from a chat, copy the link and open it in Safari.'],['Tap Share','It is the square with an arrow.'],['Tap Add to Home Screen','Scroll down the list to find it.'],['Tap Add','Bill appears with your other apps.']],
 pc:['On a computer',['Open this page in Chrome or Edge','Use the same link.'],['Look at the address bar','Click the small install icon at its right end.'],['Click Install','Bill opens in its own window.']]};
const instv=()=>`<main class="wrap page gd">${crumb('home','Home')}<h1>Install Bill</h1><p class="m lead">Bill gets its own icon and opens on the full screen. The games work without internet. Film clips still need it.</p>${[DEV,...Object.keys(HOW).filter(k=>k!==DEV)].map(k=>`<h2>${HOW[k][0]}</h2><ol class="stp">${HOW[k].slice(1).map(([a,b])=>`<li><b>${a}</b><p>${b}</p></li>`).join('')}</ol>`).join('')}</main>`;
Object.assign(A,{async inst(){S.menu=false;if(askInst){const e=askInst;askInst=null;render();e.prompt();const r=await e.userChoice.catch(()=>null);if(r?.outcome!=='accepted')askInst=null;return 1}S.view='inst';S.g=S.q=null;scrollTo(0,0);render()}});
if('serviceWorker'in navigator&&/^http/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>setTimeout(()=>r.active?.postMessage('pics'),4000)).catch(()=>{}));
// An installed app stays open in the background, so look for a new version every time it comes back to the front.
const UPD=(()=>{const ver=t=>t.match(/app\.js\?v=(\w+)/)?.[1],mine=ver(document.documentElement.innerHTML);let next='',last=0,busy=0;
 const go=()=>{try{sessionStorage.upd=JSON.stringify({n:next,v:/game|teams/.test(S.view)?'unit':S.view,u:S.unit,l:S.lvl,t:S.tab})}catch{}location.reload()};
 const bar=()=>{if($('#upd'))return;const d=document.createElement('div');d.id='upd';d.setAttribute('role','status');d.innerHTML='<span>There is a new version of Bill.</span><button>Update</button>';d.lastChild.onclick=go;document.body.append(d)};
 const look=async()=>{if(!mine||busy||document.hidden||Date.now()-last<20000)return;busy=1;last=Date.now();try{const r=await fetch('./',{cache:'no-store',headers:{'x-new':'1'}}),v=r.ok&&ver(await r.clone().text());if(v&&v!==mine){next=v;for(const k of await caches.keys())if(/^bill-(?!img|font)/.test(k))await(await caches.open(k)).put('./',r.clone());let tried='';try{tried=JSON.parse(sessionStorage.upd||'{}').n}catch{}
  if(tried!==v&&/^(home|levels|level|unit|tv|inst)$/.test(S.view)&&!S.nv&&!S.menu&&!S.setup)go();else bar()}}catch{}busy=0};
 document.addEventListener('visibilitychange',look);addEventListener('focus',look);addEventListener('online',look);setInterval(look,300000);
 return{look,mine,back(){let o;try{o=JSON.parse(sessionStorage.upd||'')}catch{}if(o&&o.n===mine&&!o.d){sessionStorage.upd=JSON.stringify({...o,d:1});if(/^(level|unit)$/.test(o.v)){setLv(o.l);if(o.v==='unit'){A.unit(o.u);S.tab=o.t}else A.level(String(o.l));render()}toast('Bill is up to date.')}else setTimeout(look,1500)}}})();
if(/^http/.test(location.protocol))addEventListener('load',()=>UPD.back());
