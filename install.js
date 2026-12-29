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
