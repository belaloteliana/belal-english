// The Words tab: every word of the unit, its meaning, and a picture that explains it.
const PICI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18L10.5 13L14 16L17 13.5L21 17"/></svg>';
// Finds the unit and place a word came from, so review units use the same pictures.
const wsrc=(u,i)=>{const w=u.words[i];for(const x of u.rev?inRev(u):[u]){const n=x.words.indexOf(w);if(n>=0)return[x.id,n,w]}return[u.id,-1,w]};
const wpic=(u,i)=>{const[k,n]=wsrc(u,i),s=typeof WPH==='undefined'?null:WPH[k]?.[n],d=typeof WPIC==='undefined'?-1:WPIC[k]?.[n]??-1;return s?{img:s[1]?`img/w/${k}-${n}.webp`:'',s:s[0],d}:d>=0?{d}:null};
// ---- the dictionary: any word of a unit, or of a meaning, with its picture ----
const LOOK=(()=>{let G,M;const key=w=>w.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z' -]/g,'').trim();
 const make=()=>{G=new Map;M=new Map;for(const g of GLOSS)for(const f of[g[0].toLowerCase(),...g[1].split(' ').filter(Boolean)])if(!G.has(f))G.set(f,g);
  for(const l of[3,2,1])for(const u of ALL[l])if(!u.rev)u.words.forEach(([w],i)=>{const e={u,i},k=w.toLowerCase().replace(/\?|!|\.$/g,'').trim();for(const x of new Set([k,k.replace(/^(to|a|an|the) /,'')])){const L=M.get(x)||[];L.push(e);M.set(x,L)}})};
 const unitE=(L)=>{const {u,i}=L.find(x=>x.u.l===S.lvl)||L[0],p=wpic(u,i);return{w:u.words[i][0],m:u.words[i][1],s:p?.s,img:p?.img,d:p?.d}};
 const glE=g=>({w:g[0],m:g[2],s:g[3],img:g[4]?`img/w/g-${g[0].toLowerCase().replace("'",'')}.webp`:''});
 const exact=w=>{const a=M.get(w),b=G.get(w),c=typeof DICT!=='undefined'&&DICT[w];if(a){const e=unitE(a);if(!e.s||!e.img)for(const x of[b&&glE(b),c&&{s:c[1],img:c[2]?PXU(c[2]):''}])if(x){e.s||=x.s;e.img||=x.img}return e}return b?glE(b):c?{w:c[3]||w,m:c[0],s:c[1],img:c[2]?PXU(c[2]):''}:null};
 const forms=w=>[w,w.replace(/'s$/,''),w.replace(/s$/,''),w.replace(/es$/,''),w.replace(/ies$/,'y'),w.replace(/ied$/,'y'),w.replace(/ed$/,''),w.replace(/d$/,''),w.replace(/(.)\1(ed|ing|er|est)$/,'$1'),w.replace(/ing$/,''),w.replace(/ing$/,'e'),w.replace(/(ier|iest|ily)$/,'y'),w.replace(/est$/,''),w.replace(/st$/,''),w.replace(/er$/,''),w.replace(/r$/,''),w.replace(/ers?$/,''),w.replace(/ly$/,'')];
 const find=t=>{if(!G)make();const w=key(t);if(!w)return null;for(const f of forms(w))if(f.length>1||f===w){const e=exact(f);if(e)return e}return null};
 const far=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]};
 const near=t=>{if(!G)make();const w=key(t);return[...new Set([...M.keys(),...G.keys(),...(typeof DICT==='undefined'?[]:Object.keys(DICT))])].filter(k=>Math.abs(k.length-w.length)<3&&k.length>2).map(k=>[far(w,k)-(k[0]===w[0]?.5:0),k]).filter(x=>x[0]<=Math.max(1,w.length/3)).sort((a,b)=>a[0]-b[0]).slice(0,4).map(x=>x[1])};
 return{find,near,key}})();
// Each word of a meaning or a sentence can be opened: two clicks, or a long press on a phone.
const lk=h=>h.replace(/<[^>]*>|&(?!#39;)[a-z0-9#]+;|[A-Za-z](?:[A-Za-z’-]|&#39;(?=[a-z]))*/g,x=>/^[<&]/.test(x)?x:`<span class="lkw">${x}</span>`);
const SRCH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
let WS={q:''};
const wsOut=()=>{if(!WS.q)return'';const e=LOOK.find(WS.q);if(!e){const n=LOOK.near(WS.q);return `<div class="wsn"><p>There is no “${esc(WS.q)}” here yet.${n.length?' Did you mean:':' Check the spelling and try again.'}</p>${n.length?`<div class="row">${n.map((w,i)=>`<button id="wsg${i}" data-a="wsgo" data-v="${esc(w)}">${esc(w)}</button>`).join('')}</div>`:''}</div>`}
 return `<div class="wsr"><div class="wim">${wimOf(e)}</div><div class="wbd">${bodyOf(e)}<button class="go" data-a="wsay" id="wsay">Listen</button></div></div>`};
const wsBox=()=>`<section class="wsb"><h2>Find any word</h2><form class="wsf" data-f="wsf"><input id="wsi" type="text" aria-label="Type an English word" placeholder="Type a word" maxlength="30" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" value="${esc(WS.q)}"><button id="wsx" class="go" aria-label="Search">${SRCH}</button><button type="button" id="wsm" data-a="wsmic" aria-label="Search with your voice" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg></button></form><p class="wsv" id="wsv" role="status" hidden></p><div id="wso" aria-live="polite">${wsOut()}</div></section>`;
const needArt=()=>typeof WPIC==='undefined'&&wart().then(()=>typeof WPIC!=='undefined'&&S.view==='unit'&&S.tab==='words'&&!S.menu&&render());
const wordsTab=u=>{if(u.words.some((_,i)=>!wpic(u,i)?.img))needArt();return `<p class="m lead pl">Tap a word to hear it. ${matchMedia('(pointer:coarse)').matches?'Press and hold':'Double-click'} any word in a meaning to open it.</p><dl class="wl wp1">${u.words.map(([w,m],i)=>`<div><dt><button id="w-${i}" data-a="hear" data-v="${i}" aria-label="Hear ${esc(w)}">${esc(w)}</button></dt><dd>${lk(esc(m))}</dd>${wpic(u,i)?`<button class="wpb" id="wp-${i}" data-a="wpic" data-v="${i}" aria-label="Picture for ${esc(w)}">${PICI}</button>`:''}</div>`).join('')}</dl>${wsBox()}`};
// Marks the word in its sentence, also when it has an ending: "store" in "stored".
const markW=(s,w)=>{const e=esc(s),t=esc(w).replace(/^to /,''),p=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),r=t.length>4?p(t.replace(/(e|y)$/,''))+'[a-z]*':p(t)+'(?:s|es|ed|ing)?';return e.replace(new RegExp('\\b('+r+')(?![a-z])','i'),'<mark>$1</mark>')};
const wimOf=p=>`${p.d>=0&&typeof WART!=='undefined'?`<svg viewBox="0 0 32 32" aria-hidden="true" ${p.img?'hidden':''}>${WART[p.d]}</svg>`:p.img?'':`<b class="wtx">${esc(p.w)}</b>`}${p.img?`<img src="${p.img}" alt="${esc(p.s||p.w)}" onerror="this.previousElementSibling?.removeAttribute('hidden');this.remove()">`:''}`;
const bodyOf=(e,id='')=>`<h2 ${id}>${esc(e.w)}</h2><p>${lk(esc(e.m))}</p>${e.s?`<p class="eg">${lk(markW(e.s,e.w))}</p>`:''}`;
const sayE=e=>say(e.w+(e.s?'. '+e.s:''));
const WD=(()=>{const d=document.createElement('dialog');d.id='wpd';d.setAttribute('aria-labelledby','wpt');let u,i,st=[];
 const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 5L19 19M19 5L5 19"/></svg>',A='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5L16 12L9 19"/></svg>';
 const list=()=>u.words.map((_,k)=>k).filter(k=>wpic(u,k)),now=()=>st.at(-1)||{w:u.words[i][0],m:u.words[i][1],...wpic(u,i)};
 // st holds the words opened one from the other, so Back returns to the word before.
 const draw=()=>{const e=now(),L=st.length?[]:list();d.innerHTML=`<button class="wx" data-k="x" aria-label="Close">${X}</button><div class="wim">${wimOf(e)}</div><div class="wbd">${bodyOf(e,'id="wpt"')}<div class="wnv"><button data-k="h">Listen</button>${st.length?(st.length>1||u?'<em></em><button class="wbk" data-k="b">Back</button>':''):`<em>${L.indexOf(i)+1} of ${L.length}</em><button class="pv" data-k="-1" aria-label="Word before">${A}</button><button data-k="1" aria-label="Next word">${A}</button>`}</div></div>`;d.scrollTop=0};
 const show=()=>{if(!d.isConnected)document.body.append(d);draw();if(!d.open)d.showModal();sayE(now())};
 const go=k=>{if(st.length)return;const L=list();i=L[(L.indexOf(i)+k+L.length)%L.length];draw();d.querySelector(`[data-k="${k}"]`).focus()};
 d.addEventListener('click',e=>{if(e.target===d)return d.close();const k=e.target.closest('[data-k]')?.dataset.k;if(k==='x')d.close();else if(k==='h')sayE(now());else if(k==='b'){st.pop();draw()}else if(k)go(+k)});
 d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
 d.addEventListener('close',()=>{window.speechSynthesis?.cancel();u&&$('#wp-'+i)?.focus();u=null;st=[]});addEventListener('popstate',()=>d.open&&d.close());
 return{open(n){u=U();i=+n;st=[];show()},look(e){if(!d.open)u=null;st.push(e);show()}}})();
{let t=0,x=0,y=0,el=null,done=0,held=0;const open=s=>{const w=s.textContent,e=LOOK.find(w);if(e?.d>=0&&!e.img&&typeof WPIC==='undefined')needArt();getSelection()?.removeAllRanges();e?WD.look(e):WD.look({w,m:'This word has no meaning here yet.'})};
 const off=()=>{clearTimeout(t);el?.classList.remove('on');el=null};
 document.addEventListener('dblclick',e=>{const s=e.target.closest?.('.lkw');if(s&&Date.now()-done>700)open(s)});
 document.addEventListener('touchstart',e=>{off();held=0;const s=e.touches.length===1&&e.target.closest?.('.lkw');if(!s)return;x=e.touches[0].clientX;y=e.touches[0].clientY;el=s;s.classList.add('on');for(const v of['touchend','touchcancel'])s.addEventListener(v,()=>s.isConnected||up(),{once:true});t=setTimeout(()=>{off();held=1;done=Date.now();navigator.vibrate?.(15);open(s)},450)},{passive:true});
 document.addEventListener('touchmove',e=>{if(el&&Math.hypot(e.touches[0].clientX-x,e.touches[0].clientY-y)>10)off()},{passive:true});
 const up=()=>{if(held){held=0;done=Date.now()}off()};for(const v of['touchend','touchcancel'])document.addEventListener(v,up);
 // The finger is still down when the word opens, so its click must not press anything.
 document.addEventListener('click',e=>{if(held||Date.now()-done<350){e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest?.('.lkw')&&(el||Date.now()-done<1500))e.preventDefault()})}
const wsRun=q=>{WS.q=q.trim();const o=$('#wso');if(!o)return;o.innerHTML=wsOut();$('#wsi').value=WS.q;const e=WS.q&&LOOK.find(WS.q);if(e){if(e.d>=0&&!e.img)needArt();sayE(e)}o.firstElementChild?.scrollIntoView({block:'nearest',behavior:'smooth'})};
// Say the word instead of typing it. Of the words the browser thinks it heard, the first one that is in the dictionary wins.
const WSM=(()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;let rec,tm,tok=0;
 const note=t=>{const p=$('#wsv');if(p){p.textContent=t;p.hidden=!t}},look=on=>{$('#wsm')?.setAttribute('aria-pressed',on);const i=$('#wsi');if(i)i.placeholder=on?'Say a word':'Type a word'};
 const off=()=>{tok++;clearTimeout(tm);const r=rec;rec=null;try{r?.abort()}catch{}look(false)};
 const tap=()=>{if(rec){try{rec.stop()}catch{}return}if(!R)return note('This browser cannot listen. Open Bill in Chrome, or type the word.');
  window.speechSynthesis?.cancel();EAR.stop();note('');const k=++tok,r=rec=new R();let L=[],err='';r.lang='en-US';r.interimResults=true;r.maxAlternatives=5;r.continuous=false;
  r.onresult=e=>{if(k!==tok)return;const x=[...e.results].at(-1);L=[...x].map(a=>a.transcript.replace(/[.,?!]/g,'').trim().toLowerCase()).filter(Boolean);const i=$('#wsi');if(i&&L[0])i.value=L[0]};
  r.onerror=e=>{err=e.error};r.onend=()=>{if(k!==tok)return;off();if(!$('#wsi'))return;if(L.length)return wsRun((L.find(w=>LOOK.find(w))||L[0]).slice(0,30));note(/not-allowed|service|audio-capture/.test(err)?'The microphone is closed for this page. Allow it in the browser, then try again.':err==='network'?'Voice needs the internet. Check the connection, then try again.':'I did not hear you. Tap the microphone and try again.')};
  $('#wsi').value='';look(true);tm=setTimeout(()=>{try{r.stop()}catch{}},9000);try{r.start()}catch{err='not-allowed';r.onend()}};
 addEventListener('pagehide',off);return{tap,off:()=>{off();note('')}}})();
Object.assign(A,{wsmic(){WSM.tap();return 1},wpic(v){WD.open(v);return 1},wsf(){WSM.off();wsRun($('#wsi').value);$('#wsi').blur();return 1},wsgo(v){WSM.off();wsRun(v);return 1},wsay(){const e=LOOK.find(WS.q);e&&sayE(e);return 1}});
