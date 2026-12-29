// Bill TV: short videos of the app's own, and the listening game built on them.
// A video is {id,t:title,p:picture,l:[[speaker, sentence, gap word?],...]}. A speaker is 0 or 1.
const SPEED={slow:.72,normal:.95,fast:1.25}, LV=[['Easy','Slow, with captions. Three words to choose from.','slow',1],['Medium','Normal speed, no captions. Four words that sound alike.','normal',0],['Hard','Fast, no captions. Type the word you hear.','fast',0]];
const VPIC=['v-talk','v-work','v-study','v-party','v-home','v-road','v-plane','v-giza','v-camp','v-bowl','v-show','p-stage','p-kitchen','p-clock','p-traffic','p-library'];
const mine=()=>S.my??={};
const vidsIn=u=>[...(mine()[u.id]||[]).map((v,i)=>({t:v.t,p:v.p,l:v.l,id:`${u.id}:m${i}`,u,own:1})),...(VID[u.id]||[]).map(([t,p,l],i)=>({t,p,l,id:`${u.id}:${i}`,u}))];
const vidsOf=u=>u.rev?inRev(u).flatMap(vidsIn):vidsIn(u);
const vidBy=id=>vidsIn(byId(String(id).split(':')[0])).find(v=>v.id===id);
const wc=t=>t.split(/\s+/).length, lineSec=(t,r=.95)=>wc(t)/(2.55*r)+.35, vidSec=(v,r=.95)=>v.l.reduce((s,l,i)=>s+(realOf(v)?realOf(v)[i].d/(r/.95):lineSec(l[1],r))+.45,1.4);
// Level 3 videos show real people. V3 gives each sentence its clip, the length of its voice, and when each word is said.
const realOf=v=>{if(v.real!==undefined)return v.real;let R=null;if(typeof V3!=='undefined'&&v.u&&!v.own&&!v.wv){const k=v.id.replace(':','_');R=v.l.map((_,i)=>{const x=V3[k+'_'+i];return x&&{c:x[0],d:x[1],w:x[2],a:`voice/v/${k}_${i}.mp3`}});if(!R.every(Boolean))R=null}return v.real=R};
const poster=c=>c[0]==='w'?`img/w/${c.slice(1)}.webp`:`img/v3/${c}.webp`,still0=c=>/^[iw]/.test(c);
const mmss=s=>(s=Math.round(s),(s/60|0)+':'+String(s%60).padStart(2,'0'));

// ---- the words a video teaches ----
const IRR={take:'taken|took',write:'written|wrote',put:'putting',build:'built',choose:'chose|chosen',spend:'spent',give:'gave|given',lose:'lost',see:'seen'};
const wordRe=w=>{const b=w.toLowerCase().split(' ')[0].replace(/[^a-z'-]/g,''),s=b.replace(/(e|y)$/,''),l=b.at(-1);return new RegExp(`^(?:${IRR[b]?IRR[b]+'|':''}(?:${b}|${s})(?:s|es|ed|d|ing|ies|ied|ly|${l}ing|${l}ed)?)$`,'i')};
const bare=t=>t.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g,'');
const keysOf=v=>v.keys??=one(v.u).words.map(([w,m])=>({w,m,re:wordRe(w)}));
const isKey=(v,t)=>keysOf(v).some(k=>k.re.test(bare(t)));
const taught=v=>{const T=v.l.flatMap(l=>l[1].split(/\s+/).map(bare));return keysOf(v).filter(k=>T.some(t=>k.re.test(t)))};
const POOL={};const pool=()=>POOL[S.lvl]??=[...new Set(UNITS.filter(u=>!u.rev).flatMap(vidsIn).flatMap(v=>v.l.flatMap(l=>l[1].split(/\s+/).slice(1).filter(t=>isKey(v,t)).map(t=>bare(t)))).filter(t=>t.length>2&&/^[a-z]+$/.test(t)))];
const lev=(a,b)=>{let p=range(b.length+1);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const SAME=[['write','right'],['wait','weight'],['meet','meat'],['aisle','isle'],['mail','male'],['sea','see'],['flour','flower'],['brake','break'],['sale','sail']];
function gapOf(v,i,used,lv){const[,text,own]=v.l[i],T=text.split(/\s+/),ok=t=>/^[A-Za-z]+(?:[-'][a-z]+)*$/.test(t)&&t.length>2&&!used.includes(t.toLowerCase());
 let c=own?T.map((t,k)=>[bare(t),k]).filter(([t])=>t.toLowerCase()===own.toLowerCase()):T.map((t,k)=>[bare(t),k]).filter(([t,k])=>ok(t)&&isKey(v,t)&&(k||T.length<4));
 if(!c.length)c=T.map((t,k)=>[bare(t),k]).filter(([t,k])=>k&&ok(t)&&/^[a-z]+$/.test(t)&&t.length>4);if(!c.length)return null;
 const[w,k]=c[Math.random()*c.length|0],lo=w.toLowerCase(),end=lo.match(/(ing|ed|ly|s)$/)?.[0]||'',here=T.map(t=>bare(t).toLowerCase());used.push(lo);
 const others=shuffle(pool()).filter(x=>x!==lo&&!here.includes(x)&&!SAME.some(p=>p.includes(x)&&p.includes(lo))).map(x=>[x,lev(x,lo)/Math.max(x.length,lo.length)-(end&&x.endsWith(end)?.18:0)-(x[0]===lo[0]?.12:0)]).sort((a,b)=>a[1]-b[1]);
 const n=lv?3:2,alt=(lv?shuffle(others.slice(0,6)):shuffle(others.slice(8,90))).slice(0,n).map(x=>k&&/^[a-z]/.test(w)?x[0]:x[0][0].toUpperCase()+x[0].slice(1));
 return{k,w,a:[w,...alt],q:T.map((t,j)=>j===k?t.replace(w,'___'):t).join(' ')}}

// ---- four people ----
const WHO=[{w:1,skin:'#dba57f',top:'#ff8f66'},{w:0,skin:'#b87d57',top:'#0f3f46'},{w:1,skin:'#efc3a0',top:'#2b7a5f'},{w:0,skin:'#d79e74',top:'#e9c46a'}];
const person=i=>{const p=WHO[i],s=p.skin,hair=['','#231a17','#5a3524','#1f1a1a'][i];
 const back=i===2?`<path d="M62 104C56 40 92 18 120 18S184 40 178 104C176 142 190 168 184 196H56C50 168 64 142 62 104Z" fill="${hair}"/>`:i===0?`<path d="M58 108C52 42 90 14 120 14S188 42 182 108C180 150 196 178 200 214H40C44 178 60 150 58 108Z" fill="#17525a"/>`:'';
 const front=[`<path d="M70 104C70 56 96 40 120 40S170 56 170 104C170 60 150 50 120 50S70 60 70 104Z" fill="#0c353b"/><path d="M58 150C80 186 160 186 182 150C196 186 206 214 188 232C150 250 90 250 52 232C34 214 44 186 58 150Z" fill="#17525a"/><path d="M74 176C104 204 150 200 176 170" fill="none" stroke="#0c353b" stroke-width="4" stroke-linecap="round" opacity=".6"/>`,
 `<path d="M72 96C62 44 92 26 122 26S180 46 168 96C166 74 158 62 146 60C122 62 98 58 88 62C78 68 74 80 72 96Z" fill="${hair}"/><path d="M74 108C76 154 96 170 120 170S164 154 166 108C160 126 152 131 140 128C128 124 112 124 100 128C88 131 80 126 74 108Z" fill="${hair}"/><path d="M104 139Q120 132 136 139L134 148Q120 154 106 148Z" fill="${s}"/><g fill="#ffffff22" stroke="#111" stroke-width="3.4"><rect x="82" y="88" width="32" height="24" rx="9"/><rect x="126" y="88" width="32" height="24" rx="9"/><path d="M114 97Q120 93 126 97M82 96L73 93M158 96L167 93" fill="none"/></g>`,
 `<path d="M70 102C70 56 92 36 126 34C156 38 172 62 170 102C164 82 150 68 128 60C112 76 88 82 70 102Z" fill="${hair}"/>`,
 `<path d="M71 98C60 46 84 26 108 28C138 14 182 40 169 98C167 82 162 72 154 66C130 72 104 68 88 62C78 70 74 82 71 98Z" fill="${hair}"/>`][i];
 return `<svg viewBox="0 0 240 262" class="pp" aria-hidden="true"><g class="bod">${i?back:''}<path d="M18 262C20 214 54 200 92 192L120 206L148 192C186 200 220 214 222 262Z" fill="${p.top}"/>${i?`<path d="M98 158V196Q120 218 142 196V158Z" fill="${s}"/><path d="M98 168Q120 186 142 168V178Q120 196 98 176Z" fill="#000" opacity=".12"/>`:back}${i===1?'<path d="M92 192L120 216L104 234L84 196ZM148 192L120 216L136 234L156 196Z" fill="#fff"/>':i===3?'<path d="M90 193Q120 224 150 193L158 198Q120 240 82 198Z" fill="#0f3f46"/>':''}<g class="hdg">${i?`<ellipse cx="70" cy="106" rx="8" ry="12" fill="${s}"/><ellipse cx="170" cy="106" rx="8" ry="12" fill="${s}"/>`:''}<path d="M71 92C71 56 92 42 120 42S169 56 169 92C169 134 150 166 120 166S71 134 71 92Z" fill="${s}"/><path d="M118 104Q113 119 119 121Q123 122 126 119" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/><g class="ey" fill="#1c1513"><ellipse cx="98" cy="100" rx="5" ry="6.4"/><ellipse cx="142" cy="100" rx="5" ry="6.4"/><circle cx="100" cy="98" r="1.7" fill="#fff"/><circle cx="144" cy="98" r="1.7" fill="#fff"/></g><path class="br" d="M87 85Q97 79 108 84M132 84Q143 79 153 85" fill="none" stroke="${hair||'#3a2620'}" stroke-width="4.4" stroke-linecap="round"/>${p.w?`<g fill="#e0633f" opacity=".22"><circle cx="86" cy="120" r="9"/><circle cx="154" cy="120" r="9"/></g>`:''}${front}<path class="sm" d="M104 ${i===1?141:138}Q120 ${i===1?149:151} 136 ${i===1?141:138}" fill="none" stroke="${p.w?'#a8402a':'#7a3a2c'}" stroke-width="4" stroke-linecap="round"/><g class="mo"><ellipse cx="120" cy="142" rx="13" ry="9" fill="#5a1d18"/><path d="M109 138Q120 134 131 138L130 141Q120 139 110 141Z" fill="#fff"/><path d="M112 148Q120 144 128 148Q120 153 112 148Z" fill="#e0785f"/></g></g></g></svg>`};
const CAST={'3-22-1':0,'3-14-2':3,'3-23-1':1,'3-32-2':1,'3-16-2':3,'1-1-1':0,'1-2-1':1,'1-2-2':3,'1-3-1':3,'1-4-1':1,'1-5-1':0,'1-5-2':3,'1-7-2':2,'1-17-1':1,'1-17-2':3,'1-21-1':3,'1-27-2':1,'1-33-1':2,'1-33-2':3,'1-34-1':1,'1-35-1':0,'2-37-1':2,'2-39-1':2};
const castOf=v=>{const two=v.l.some(l=>l[0]),h=[...v.t].reduce((s,c)=>s*31+c.charCodeAt(0)>>>0,7),m=[1,3][h>>1&1],w=[0,2][h>>2&1],c=CAST[v.u&&!v.own?`${v.u.id}-${+v.id.split(':')[1]+1}`:''];return two?(c!=null&&!WHO[c].w||c==null&&h>>3&1?[c??m,w]:[c??w,m]):[c??h%4]};

// ---- the screen ----
const TV=(()=>{const el=document.createElement('div');el.className='tv';el.innerHTML=`<div class="stg"><img class="bgp" alt=""><video class="rlv" muted playsinline preload="auto"></video><video class="rlv" muted playsinline preload="auto"></video><div class="ppl"></div><p class="cap" aria-live="off"></p><div class="ttl"></div><button class="bp" aria-label="Play"></button></div><div class="ctl"><button class="pb" aria-label="Pause"></button><div class="pg"></div><span class="tmx"></span><select class="spd" aria-label="Speed"><option value="slow">Slow</option><option value="normal">Normal</option><option value="fast">Fast</option></select><button class="ccb" aria-pressed="true" aria-label="Captions"><span>Captions</span><span>CC</span></button><button class="fs" aria-label="Full screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4V9M15 4H20V9M9 20H4V15M15 20H20V15"/></svg></button></div><p class="nov" hidden>This device has no English voice, so the captions stay on.</p>`;
 const q=s=>el.querySelector(s),ic=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${{play:'<path d="M7 4.5V19.5L20 12Z"/>',pause:'<rect x="6" y="5" width="4.2" height="14" rx="1"/><rect x="13.8" y="5" width="4.2" height="14" rx="1"/>',again:'<path d="M12 5a7 7 0 1 1-6.6 4.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M12.6 1L7 5L12.6 9Z"/>'}[k]}</svg>`;
 const T={el,v:null,i:-1,on:false,mode:'watch',spd:'normal',cap:true,gaps:[],shown:[],after:null,fin:null};
 let still=()=>{},tok=0,t0=0,est=1,utt,wait=0,heardIt=false,timers=[],pend=null;
 const later=(f,ms)=>{const k=tok;timers.push(setTimeout(()=>k===tok&&f(),ms))},halt=()=>{tok++;timers.forEach(clearTimeout);timers=[];wait=0;pend=null;still();try{speechSynthesis.cancel()}catch{}};
 const rate=()=>SPEED[T.spd];
 const paint=()=>{const st=T.on?'pause':T.end?'again':'play';if(el.dataset.st!==st){el.dataset.st=st;q('.pb').innerHTML=q('.bp').innerHTML=ic(st);const l={pause:'Pause',play:'Play',again:'Play again'}[st];q('.pb').setAttribute('aria-label',l);q('.bp').setAttribute('aria-label',l)}
  q('.ccb').setAttribute('aria-pressed',T.cap);q('.spd').value=T.spd;q('.nov').hidden=!S.novoice};
 const talk=i=>el.querySelectorAll('.ppl>div').forEach((d,k)=>{d.classList.toggle('on',T.v.l[i]&&T.v.l[i][0]===k);d.classList.toggle('talk',!!wait&&T.v.l[i]?.[0]===k)});
 const caption=()=>{const c=q('.cap'),l=T.v?.l[T.i];if(!l||T.mute||!(T.cap||S.novoice||T.v.wv)){c.hidden=true;return}const g=T.gaps[T.i],hide=g&&!T.shown.includes(T.i)&&!S.novoice;c.hidden=false;if(T.v.wv){wordCard(el,T);return}c.dataset.n=-1;c.innerHTML=l[1].split(/\s+/).map((t,k)=>{const x=esc(t);return hide&&k===g.k?x.replace(esc(g.w),'<u></u>'):`<span class="${T.v.u&&isKey(T.v,t)?'k':''}">${x}</span>`}).join(' ')};
 const total=()=>vidSec(T.v,rate())-1.4;
 // Real people: two video layers take turns, so the next clip is ready before it is needed.
 const vs=el.querySelectorAll('.rlv'),au=new Audio();let vi=0;au.preload='auto';for(const v of vs)v.muted=true;
 const src=(v,c)=>{if(still0(c))return;const f=`clips/${c}.mp4`;if(v.dataset.c!==c){v.dataset.c=c;v.src=f}};
 const shot=(c,sec,next)=>{const b=q('.bgp');b.src=poster(c);if(still0(c)){vs.forEach(v=>{v.pause();v.classList.remove('on')});b.style.animation='none';b.offsetWidth;b.style.animation=`rlz ${Math.max(5,sec+1)}s linear both`;if(next&&!still0(next))setTimeout(()=>src(vs[vi],next),300);return}b.style.animation='none';let v=vs[vi];if(v.dataset.c!==c){vi=1-vi;v=vs[vi];src(v,c)}try{v.currentTime=0}catch{}const pace=()=>{if(v.duration)v.playbackRate=Math.max(.5,Math.min(1,v.duration/sec))};pace();v.onloadedmetadata=pace;v.classList.add('on');vs[1-vi].classList.remove('on');v.play().catch(()=>{});if(next)setTimeout(()=>{if(vs[vi]===v)src(vs[1-vi],next)},500)};
 still=()=>{au.pause();au.onended=au.onerror=null;vs.forEach(v=>v.pause())};
 // The words light up as they are said.
 const light=()=>{if(!T.real)return;const c=q('.cap');if(c.hidden)return;const w=T.real[T.i]?.w,t=wait?au.currentTime+.06:1e9;let n=0;if(w)while(n<w.length&&w[n]<=t)n++;if(+c.dataset.n!==n){c.dataset.n=n;[...c.children].forEach((x,k)=>x.classList.toggle('sd',k<n))}};
 const prog=()=>{if(!T.v)return;const s=el.querySelectorAll('.pg i'),f=T.end?1:wait?Math.min(.98,(Date.now()-t0)/1000/est):T.done===T.i?1:0;s.forEach((x,k)=>x.style.width=(k<T.i||T.end?100:k===T.i?f*100:0)+'%');const d=T.v.l.map((l,i)=>(T.real?T.real[i].d/(rate()/.95):lineSec(l[1],rate()))+.45),now=T.end?total():d.slice(0,Math.max(0,T.i)).reduce((a,b)=>a+b,0)+(T.i<0?0:d[T.i]*f);q('.tmx').textContent=`${mmss(now)} / ${mmss(total())}`;q('.bgp').style.transform=`scale(${(1.04+.12*now/total()).toFixed(3)})`};
 const VOX={w:/female|woman|samantha|zira|jenny|aria|susan|hazel|karen|moira|tessa|fiona|victoria|ava|allison|sonia|libby|michelle|google us english/i,m:/\bmale|david|mark\b|guy\b|daniel|alex\b|george|ryan|james|fred|tom\b|christopher|eric|uk english male/i};
 const voiceOf=c=>{const l=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),g=WHO[c].w?'w':'m',o=g==='w'?'m':'w',fit=v=>VOX[g].test(v.name)&&!(g==='m'&&/female/i.test(v.name)),good=l.filter(fit).sort((a,b)=>/US|GB/.test(b.lang)-/US|GB/.test(a.lang));if(good[0])return[good[0],1];const two=l.filter(v=>v.lang!==voice?.lang&&!VOX[o].test(v.name));return[g==='m'?two[0]||voice:voice,g==='w'?1.12:.72]};
 const speak=(i,r,then)=>{halt();const k=tok,l=T.v.l[i];T.i=i;T.on=true;T.end=false;T.done=-1;est=lineSec(l[1],r);t0=Date.now();wait=1;heardIt=false;pend=then;q('.ttl').classList.remove('on');voices();
  const over=()=>{if(k!==tok||!wait)return;wait=0;T.done=i;talk(i);prog();later(()=>{pend=null;then()},420)};
  const quiet=()=>{if(k!==tok||heardIt)return;S.novoice=true;paint();caption();later(over,Math.max(200,est*1000-(Date.now()-t0)))};
  const X=T.real?.[i];if(X){est=X.d/(r/.95);shot(X.c,est+.5,T.real[i+1]?.c);au.src=X.a;au.playbackRate=au.defaultPlaybackRate=r/.95;au.onended=over;const fall=()=>{if(k===tok&&wait&&!au.currentTime){est=lineSec(l[1],r);t0=Date.now();voiced()}};au.onerror=fall;au.onplaying=()=>{t0=Date.now()-au.currentTime*1000/(r/.95)};au.play().catch(e=>{if(k!==tok)return;e.name==='NotAllowedError'?T.pause():fall()});later(over,est*2600+6000);talk(i);caption();paint();prog();return}
  voiced();function voiced(){if(window.speechSynthesis){utt=new SpeechSynthesisUtterance(l[1]);const[v,p]=voiceOf(T.cast[l[0]]??0);if(v)utt.voice=v;utt.lang=v?.lang||'en-US';utt.pitch=p;utt.rate=r;utt.onstart=()=>{if(k===tok){heardIt=true;t0=Date.now();if(S.novoice){S.novoice=false;paint();caption()}}};utt.onend=()=>{heardIt?over():quiet()};utt.onerror=()=>{if(k===tok)heardIt?over():quiet()};
   later(()=>{if(k===tok&&!speechSynthesis.speaking&&!heardIt)quiet()},1600);later(over,est*2600+4000);setTimeout(()=>{if(k===tok)speechSynthesis.speak(utt)},40)}else quiet()}
  talk(i);caption();paint();prog()};
 const next=()=>{const i=T.i;if(T.after&&T.gaps[i]&&!T.shown.includes(i)){T.on=false;paint();T.after(i);return}T.go(i+1)};
 Object.assign(T,{
  load(v,o={}){halt();Object.assign(T,{v,i:-1,on:false,end:false,done:-1,gaps:[],shown:[],after:null,fin:null,mute:false,mode:'watch'},o);T.real=realOf(v);T.cast=castOf(v);still();vs.forEach(x=>x.classList.remove('on'));el.className='tv m-'+T.mode+(v.wv?' wv':'')+(T.real||v.c?' rlx':'');if(!v.wv)q('.bgp').src=v.c||T.real?poster(v.c||T.real[0].c):`img/tv/${v.p}.webp`;if(T.real)src(vs[vi],T.real[0].c);q('.ppl').className='ppl p'+T.cast.length;q('.ppl').innerHTML=v.wv?'<i></i><div class="ar"></div>':T.cast.map(c=>`<div>${person(c)}</div>`).join('');if(v.wv)wordCard(el,T,1);q('.pg').innerHTML=v.l.map(l=>`<b style="flex-grow:${wc(l[1])}"><i></i></b>`).join('');q('.ttl').innerHTML=`<b>${esc(v.t)}</b>`;q('.ttl').classList.toggle('on',T.mode!=='clip');caption();paint();prog()},
  go(i){if(i>=T.v.l.length){halt();T.on=false;T.end=true;talk(-1);paint();prog();T.fin?.();return}speak(i,rate(),next)},
  play(){if(!T.v||T.on)return;if(T.mode==='clip'){T.clip();return}T.on=true;if(T.end||T.i<0){T.end=false;T.i=-1;q('.ttl').classList.add('on');caption();halt();paint();prog();later(()=>T.go(0),1300)}else if(T.done===T.i){const g=T.gaps[T.i];if(T.after&&g&&!T.shown.includes(T.i))T.again();else T.go(T.i+1)}else T.go(T.i)},
  pause(){halt();T.on=false;if(T.v)talk(T.i);paint()},
  again(r){T.mute=false;speak(Math.max(0,T.i),r||rate(),()=>{T.on=false;T.mute=S.q?.mode==='tv'&&!S.q.done;T.sync()})},
  clip(r){T.mute=false;if(T.v.c)shot(T.v.c,lineSec(T.v.l[0][1],r||rate()));speak(0,r||rate(),()=>{T.on=false;vs.forEach(v=>v.pause());T.end=T.mute=true;T.sync();prog()})},
  show(){if(T.i>=0)T.shown.push(T.i);T.mute=false;caption()},
  stop(){if(T.on||wait)T.pause()},
  sync(){caption();light();paint()}});
 const flip=()=>T.on?T.pause():T.play();
 q('.pb').onclick=flip;q('.bp').onclick=flip;q('.stg').onclick=e=>{if(!e.target.closest('button'))flip()};
 q('.spd').onchange=e=>{T.spd=e.target.value;if(T.mode==='watch'){S.spd=T.spd;save()}if(T.on&&T.i>=0){const p=T.i;halt();T.go(p)}prog()};
 q('.ccb').onclick=()=>{T.cap=!T.cap;if(T.mode==='watch'){S.cc=T.cap;save()}T.sync()};
 q('.fs').onclick=()=>{const f=document.fullscreenElement;Promise.resolve(f?document.exitFullscreen():(el.requestFullscreen||el.webkitRequestFullscreen)?.call(el)).catch(()=>{})};
 q('.bgp').onerror=e=>e.target.style.visibility='hidden';q('.bgp').onload=e=>e.target.style.visibility='';
 // Tap a part of the bar to go to that sentence.
 q('.pg').onclick=e=>{const k=[...q('.pg').children].indexOf(e.target.closest('b'));if(k<0||T.mode!=='watch')return;halt();T.mute=T.end=false;q('.ttl').classList.remove('on');T.go(k)};
 setInterval(()=>{if(T.on){prog();light()}},90);addEventListener('pagehide',()=>T.stop());
 T.voiceOf=voiceOf;return T})();
// render() rewrites the page, so the screen moves into its place afterwards.
const mountTV=()=>{const s=$('#tvslot');if(s){if(TV.el.parentNode!==s)s.append(TV.el)}else{TV.stop();TV.el.remove()}YTP.place();RV.place();if(S.view!=='prac'&&PV.live){PV.live=false;PV.stop()}};

// ---- the tab, the shelf and the watch page ----
const vcard=(v,sub)=>`<button class="vc" id="v-${v.id.replace(':','_')}" data-a="watch" data-v="${v.id}"><span class="th">${realOf(v)?`<img class="rlp" src="${poster(realOf(v)[0].c)}" alt="" loading="lazy">`:`<img src="img/tv/${v.p}.webp" alt="" loading="lazy"><span class="pps c${castOf(v).length}">${castOf(v).map(person).join('')}</span>`}<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#fff"/><path d="M19 14.5V33.5L35 24Z" fill="var(--n)"/></svg><em>${mmss(vidSec(v))}</em></span><b>${esc(v.t)}</b>${sub?`<small>${sub}</small>`:''}</button>`;
const kind=v=>v.own?'Your video':v.l.some(l=>l[0])?'Conversation':+v.id.split(':')[1]===2?'Story':'One speaker';
// Lesson is there only for a unit that has one. A tab the unit does not have falls back to its games.
const tabNow=(u=U())=>S.tab==='lesson'?LS.has(u)?'lesson':'games':['tv','prac','words'].includes(S.tab)?S.tab:'games';
const tabs=()=>{const n=tabNow();return `<div class="tabs" role="tablist">${[['tb4','lesson','Lesson'],['tb3','words','Words'],['tb1','tv','Bill TV'],['tb0','games','Games'],['tb2','prac','Practice']].filter(t=>t[1]!=='lesson'||LS.has(U())).map(([i,k,l])=>`<button id="${i}" role="tab" data-a="tab" data-v="${k}" aria-selected="${n===k}">${l}</button>`).join('')}</div>`};
// ---- film moments, played by YouTube's own player between two times ----
const clipsIn=u=>(CLIPS[u.id]||[]).map((c,i)=>({...c,u,key:u.id+':f'+i})), clipsOf=u=>u.rev?inRev(u).flatMap(clipsIn):clipsIn(u);
const clipBy=k=>clipsIn(byId(String(k).split(':')[0])).find(c=>c.key===k);
// An iframe starts again when it moves in the page, so it stays in one place and is laid over its slot.
const YTP=(()=>{let host,p,c,ready,rate=1,cap=false,done,bad=0,vid,want=false,over=false,since=0,tries=0,capd=false;const T={on:false};
 const api=()=>ready??=new Promise((ok,no)=>{if(window.YT?.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{ready=null;no()};document.head.append(s);setTimeout(no,12000)});
 const fail=()=>{want=false;if(!c){host?.remove();host=p=null;return}if(done&&++bad<5){done();return}T.err=true;host?.remove();host=p=null;T.place()};
 const state=v=>{if(T.on!==v){T.on=v;T.onplay?.(v)}};
 const caps=()=>{try{if(cap){p.loadModule('captions');p.setOption('captions','track',{languageCode:'en'})}else if((p.getOptions?.()||[]).includes('captions'))p.unloadModule('captions')}catch{}};
 // Moves inside the video that is already open, and loads a video only when it is a different one. Loading the same video again left a black screen.
 const from=t=>{want=true;over=false;since=Date.now();state(true);if(vid===c.id){p.seekTo(t,true);p.playVideo()}else{vid=c.id;capd=false;wait(true);p.loadVideoById({videoId:c.id,startSeconds:t})}};
 // While a clip loads, its picture shows with a turning ring.
 const wait=v=>{const w=host?.querySelector('.ywt');if(w){w.hidden=!v;if(v)w.style.backgroundImage=`url(https://i.ytimg.com/vi/${c.id}/hqdefault.jpg)`}};
 const box=()=>{host=document.createElement('div');host.className='yth';host.innerHTML='<div class="ywt"><i></i></div>';host.append(fullBar());document.body.append(host)};
 const end=()=>{want=false;over=true;state(false);if(done)done();else p.pauseVideo()};
 const busy=()=>{if(p?.loadVideoById)return false;toast('The clip is still loading.');return true};
 const make=()=>{const h=host;p=null;vid=null;h.querySelector('iframe')?.remove();let d=h.querySelector('.ytb');if(!d){d=document.createElement('div');d.className='ytb';h.prepend(d)}
  api().then(()=>{if(h!==host)return;const me=p=new YT.Player(d,{width:'100%',height:'100%',playerVars:{controls:0,disablekb:1,fs:0,iv_load_policy:3,rel:0,playsinline:1,cc_lang_pref:'en'},events:{onReady:()=>{if(me===p&&h===host&&c)from(c.a)},onError:()=>me===p&&h===host&&fail(),onApiChange:()=>me===p&&caps(),
   onStateChange:e=>{if(h!==host||me!==p)return;if(e.data===1){wait(false);bad=tries=0;since=Date.now();if(!want&&!over)want=true;p.setPlaybackRate(rate);if(!capd){capd=true;const off=()=>{if(me!==p)return;if(cap)caps();else try{p.unloadModule('captions')}catch{}};off();setTimeout(off,900)}}
    if(e.data===2&&want&&Date.now()-since>600)want=false;if(e.data===0&&want)return end();state(want&&!over)}}})}).catch(()=>h===host&&fail())};
 // Stops at the end of the clip, and gives a push when the picture does not start.
 setInterval(()=>{if(!host||!p?.getPlayerState||!c)return;let s,t;try{s=p.getPlayerState();t=p.getCurrentTime()}catch{return}if(s===1&&want&&vid===c.id&&t>=c.b-.1&&t<c.b+20&&Date.now()-since>500)return end();if(!want||s===1||document.hidden)return;const w=Date.now()-since;if(w>5000&&s!==3)wait(false);if(tries<1&&w>4000&&s!==3){tries=1;p.playVideo()}else if(tries<2&&w>16000&&s!==3){tries=2;since=Date.now();make()}else if(w>35000){tries=0;fail()}},100);
 Object.assign(T,{
  place(){const s=$('#ytslot');if(!s){
   // The player stays ready behind the page, so the next clip opens faster.
   if(host&&host.style.display!=='none'){if(isFull())fullOff();host.style.display='none';try{p?.pauseVideo?.()}catch{}}c=done=null;want=false;T.on=false;if(!host&&navigator.onLine&&(S.view==='shelf'||S.view==='unit'&&S.tab==='tv')){box();host.style.display='none';make()}return}if(T.err){s.innerHTML='<p>The clip could not open. Check the internet connection, then open it again.</p>';return}if(!host)return;const r=s.getBoundingClientRect();Object.assign(host.style,{left:r.left+scrollX+'px',top:r.top+scrollY+'px',width:r.width+'px',height:r.height+'px'})},
  open(k,then){c=typeof k==='string'?clipBy(k):k;done=then;bad=tries=0;T.err=cap=T.on=want=over=false;rate=1;if(host){host.style.display='';wait(true);if(p?.loadVideoById)return from(c.a);since=Date.now();return}box();since=Date.now();wait(true);make()},
  play(r){if(busy())return;rate=r;p.setPlaybackRate(r);from(c.a)},
  next(x){c=x;if(p?.loadVideoById)from(c.a)},at(s){if(!busy())from(Math.max(c.a,s))},
  hold(){try{p?.pauseVideo?.()}catch{}},
  flip(){if(busy())return;if(want){if(p.getPlayerState()!==1&&Date.now()-since<4000)return;want=false;p.pauseVideo();state(false)}else if(over||vid!==c.id||p.getPlayerState()!==2)from(c.a);else{want=true;since=Date.now();state(true);p.playVideo()}},
  slow(){rate=rate<1?1:.75;p?.setPlaybackRate?.(rate);return rate<1},go(t){if(!busy())from(Math.max(c.a,Math.min(c.b-.6,c.a+t)))},
  pos(){try{return over?c.b-c.a:vid!==c.id?0:Math.max(0,Math.min(c.b-c.a,p.getCurrentTime()-c.a))||0}catch{return 0}},len:()=>c?c.b-c.a:1,
  now(){try{return p?.getPlayerState?.()===1?p.getCurrentTime():-1}catch{return -1}},
  caps(){cap=!cap;if(p)caps();return cap}});
 addEventListener('resize',()=>T.place());return T})();
// The bar under a clip: play or pause, start again, and drag to any point.
const SKI={play:'<path d="M7 4.5V19.5L20 12Z"/>',pause:'<rect x="6" y="5" width="4.2" height="14" rx="1"/><rect x="13.8" y="5" width="4.2" height="14" rx="1"/>'};
const skBar=()=>`<div class="skb" dir="ltr"><button type="button" class="skp" aria-label="Play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SKI.play}</svg></button><button type="button" class="ska" aria-label="Play from the start"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 5a7 7 0 1 1-6.6 4.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M12.6 1L7 5L12.6 9Z"/></svg></button><input type="range" class="skr" min="0" max="1000" value="0" step="1" aria-label="Move to a point in the clip"><span>0:00</span></div>`;
{let held=null;const paint=b=>{const i=b.querySelector('.skr'),L=YTP.len(),t=held===i?i.value/1000*L:YTP.pos();if(held!==i)i.value=t/L*1000;i.style.setProperty('--f',i.value/10+'%');b.querySelector('span').textContent=`${mmss(Math.floor(t+.2))} / ${mmss(Math.round(L))}`;const p=b.querySelector('.skp');if(p.dataset.s!==''+YTP.on){p.dataset.s=YTP.on;p.setAttribute('aria-label',YTP.on?'Pause':'Play');p.firstChild.innerHTML=SKI[YTP.on?'pause':'play']}};
 setInterval(()=>document.querySelectorAll('.skb').forEach(paint),150);
 addEventListener('input',e=>{if(e.target.matches?.('.skr')){held=e.target;paint(held.parentNode)}});
 addEventListener('change',e=>{if(e.target.matches?.('.skr')){const v=e.target.value/1000*YTP.len();held=null;YTP.go(v)}});
 addEventListener('click',e=>{const b=e.target.closest?.('.skp,.ska');if(b)b.matches('.skp')?YTP.flip():YTP.go(0)})}
const ccard=(c,sub)=>`<button class="vc" id="v-${c.key.replace(':','_')}" data-a="clip" data-v="${c.key}"><span class="th cl"><img src="https://i.ytimg.com/vi/${c.id}/mqdefault.jpg" alt="" loading="lazy"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#fff"/><path d="M19 14.5V33.5L35 24Z" fill="var(--n)"/></svg><em>${mmss(Math.ceil(c.b-c.a))}</em></span><b>${esc(c.w)}</b><small>${esc(c.f)}${sub?', '+sub:''}</small></button>`;
const moments=u=>{const L=clipsOf(u);return L.length?`<section class="fm"><div class="fh"><h2>Film moments</h2><button class="go" id="pall" data-a="scene" data-v="u${u.id}">Play all</button></div><p>Tap a picture to play a few seconds of a real film, with a word from ${u.rev?'these units':'this unit'}.</p><div class="vg">${L.map(c=>ccard(c,u.rev?'Unit '+c.u.n:'')).join('')}</div></section>`:''};
const clipv=()=>{const c=clipBy(S.w),m=one(c.u).words.find(w=>w[0]===c.w);return `<main class="wrap page wp">${crumb('totv','Bill TV')}<div class="tvg"><div><div id="ytslot"></div><p class="wcp"></p>${skBar()}<div class="row btns"><button class="go" id="yp" data-a="yplay" data-v="1">Play</button><button id="ys" data-a="yplay" data-v="0.75">Slowly</button><button id="yc" data-a="ycap" aria-pressed="${!!S.ycap}">Captions</button>${fullBtn()}</div></div><div><p class="m">Listen for this word</p><h1>${esc(c.w)}</h1>${m?`<p>${esc(m[1])}</p>`:''}<p class="m">${esc(c.f)}. Played by YouTube from the ${esc(c.c)} channel.</p></div></div></main>`};

// Each word opens a search on PlayPhrase, a site of film lines a few seconds long. It allows no embedding, so these are links.
const films=u=>u.rev||!u.words.length?'':`<section class="fl"><h2>Hear it in films</h2><p>Tap a word. PlayPhrase opens in a new tab and plays short film lines with that word.</p><ul>${u.words.map(([w])=>`<li><a href="https://www.playphrase.me/#/search?q=${encodeURIComponent(w)}&language=en" target="_blank" rel="noopener noreferrer"${w.length>10?` class="lg"`:""}>${esc(w)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h10v10M19 5 6 18"/></svg></a></li>`).join('')}</ul><p class="m">The lines come from real films and series, so listen to them yourself before class.</p></section>`;
const tvTab=u=>{const L=vidsOf(u);return `${moments(u)}${unitScenes(u)}<div class="tvs"><h2>Short videos</h2><div class="tvh"><p>Short videos with the words of ${u.rev?'these units':'this unit'}. Watch one, or play the listening game.</p><div class="row"><button class="go" id="tvplay" data-a="tvgame">Listen and complete</button>${u.rev?'':`<button id="nv" data-a="newvid">${S.nv?'Close the form':'Make a video'}</button>`}</div></div>${S.nv&&!u.rev?vform():''}<div class="vg">${L.map(v=>vcard(v,u.rev?`Unit ${v.u.n}`:kind(v))).join('')}</div></div>${films(u)}`};
const vform=()=>{const n=S.nv;return `<form class="vf" data-f="savevid"><h2>${n.id?'Change the video':'Make a video'}</h2><label>Title<input id="nvt" maxlength="60" autocomplete="off" value="${esc(n.t)}"></label><label>What they say<textarea id="nvx" spellcheck="false">${esc(n.x)}</textarea></label><p class="m">One sentence on each line. For two people, start the lines with A: and B:. Put stars around a *word* to choose the word students must catch.</p><fieldset><legend>Background</legend><div class="bgs">${VPIC.map((p,i)=>`<label><input type="radio" name="nvp" value="${p}" ${p===n.p?'checked':''}><img src="img/tv/${p}.webp" alt="Background ${i+1}" loading="lazy"></label>`).join('')}</div></fieldset><div class="row"><button class="go" id="nvs">Save the video</button><button type="button" id="nvc" data-a="newvid">Cancel</button></div></form>`};
const watch=()=>{const v=vidBy(S.w)||vidsOf(U())[0],L=vidsOf(v.u).filter(x=>x.id!==v.id);return `<main class="wrap page wp">${crumb(S.from==='tv'?'shelf':'totv',S.from==='tv'?'All videos':'Bill TV')}<div class="wg2"><div><div id="tvslot"></div><h1>${esc(v.t)}</h1><p class="m">${fullName(v.u)}</p><div class="row wa"><button class="go" id="tvplay" data-a="tvgame" data-v="${v.id}">Listen and complete</button>${v.own?`<button id="ve" data-a="editvid" data-v="${v.id}">Edit</button><button id="vd" data-a="delvid" data-v="${v.id}">Delete</button>`:''}</div>${taught(v).length?`<h3>Words in this video</h3><dl class="wl">${taught(v).map(k=>{const i=one(v.u).words.findIndex(w=>w[0]===k.w);return `<div><dt><button id="w-${i}" data-a="hearw" data-v="${esc(k.w)}" aria-label="Hear ${esc(k.w)}">${esc(k.w)}</button></dt><dd>${esc(k.m)}</dd></div>`}).join('')}</dl>`:''}</div><aside><h3>Watch next</h3><div class="vn">${L.map(x=>vcard(x,kind(x))).join('')}</div></aside></div></main>`};
const shelf=()=>`<main class="wrap page">${crumb('level','Level '+S.lvl)}<h1>Bill TV</h1>${shelfTop()}<section class="tvs"><h2>Short videos</h2><p class="m lead">${UNITS.filter(u=>!u.rev).flatMap(vidsIn).length} short videos, three or more for each unit.</p><div class="parts" role="group" aria-label="Units">${PARTS.map(([a,b],i)=>`<button id="tpt${i}" data-a="part" data-v="${i}" aria-pressed="${i===S.part}">Units ${a}–${b}</button>`).join('')}</div>${UNITS.filter(u=>!u.rev&&((u.n-1)/10|0)===S.part).map(u=>`<section class="su"><h3>${fullName(u)}</h3><div class="vg">${vidsIn(u).map(v=>vcard(v,kind(v))).join('')}</div></section>`).join('')}</section></main>`;

// ---- the game: listen and complete ----
GAMES.tv=['Listen and complete','Watch, listen and catch the word.','Watch the video. It stops after a sentence and one word is missing. The team chooses the word, or types it on Hard. A fast answer is worth up to 100 more points. If a team is wrong, the next team can steal. Use Captions and the speed menu to make it easier or harder.'];
STEAL.push('tv');INLINE.push('tv');
const lvPick=()=>`<fieldset class="lvs3"><legend>Level</legend>${LV.map(([n,d],i)=>`<button type="button" id="lvl${i}" data-a="lvl" data-v="${i}" aria-pressed="${i===(S.lv||0)}"><b>${n}</b><small>${d}</small></button>`).join('')}</fieldset><div class="row cc1"><span>Captions</span><div class="seg"><button id="cc1" data-a="gcc" data-v="1" class="${S.gcc?'on':''}" aria-pressed="${!!S.gcc}">On</button><button id="cc0" data-a="gcc" data-v="0" class="${S.gcc?'':'on'}" aria-pressed="${!S.gcc}">Off</button></div></div>`;
const tvLoad=g=>{const v=g.list[g.at],used=[],lv=g.lv;TV.load(v,{mode:'game',spd:LV[lv][2],cap:!!S.gcc,gaps:v.l.map((l,i)=>gapOf(v,i,used,lv)),after(i){const p=TV.gaps[i];TV.mute=true;ask(-1,'tv',(lv+1)*100,{Q:{q:p.q,say:v.l[i][1],a:p.a,type:lv===2,top:lv===2?'Type the missing word.':'Which word did you hear?'},order:shuffle(range(p.a.length))});TV.sync();if(lv===2)S.foc='#tvi';render()},fin(){if(S.g!==g||g.over)return;if(++g.at<g.list.length){tvLoad(g);render()}else{g.at--;finish();render()}}});TV.play()};
START.tv=g=>{g.lv=S.lv||0;const L=vidsOf(U()),f=L.find(v=>v.id===S.tv0),r=[f,...shuffle(L.filter(v=>v!==f))].filter(Boolean),need=Math.max(6,S.teams.length*2);g.list=[];let n=0;for(const v of r){g.list.push(v);n+=v.l.length;if(n>=need)break}g.at=0;tvLoad(g)};
VIEW.tv=g=>`<div class="tvg ${S.q?'ask':''}"><div id="tvslot"></div><div>${S.q?qbox():`<div class="wt"><p class="m">Video ${g.at+1} of ${g.list.length}: ${esc(g.list[g.at].t)}</p><h2>Listen, ${tn()}</h2><p>The next word is yours. The video stops after the sentence.</p></div>`}</div></div>`;
CONT.tv=()=>{TV.show();nextTurn();TV.go(TV.i+1)};
VIEW.listen=g=>`<p class="say">Question ${g.at+1} of ${g.list.length}</p><div class="tvg ask"><div id="tvslot"></div><div>${S.q?qbox():''}</div></div>`;
const clipAsk=()=>{const g=S.g,u=U(),pics=(VID[u.id]||VID[u.l+'-'+(u.n-1)]).map(v=>v[1]);const rs=vidsIn(byId(VID[u.id]?u.id:u.l+'-'+(u.n-1))).flatMap(v=>realOf(v)||[]);TV.load({t:'clip'+g.at,p:pics[g.at%pics.length],c:rs[g.at*5%rs.length]?.c,l:[[0,S.q.Q.say]]},{mode:'clip',spd:'normal',cap:false});TV.clip()};

let KEEP;Object.assign(A,{
 clip(k){if(!clipBy(k))return 1;S.w=k;S.view='clip';S.from='';S.nv=null;S.ycap=false;TV.stop();YTP.open(k);scrollTo(0,0)},yplay(r){YTP.play(+r);return 1},ycap(){S.ycap=YTP.caps()},
 tab(v){S.tab=v;S.nv=null},totv(){S.tab='tv';S.view='unit';S.g=S.q=null;scrollTo(0,0)},shelf(){S.view='tv';S.menu=false;S.from='tv';S.g=S.q=null;scrollTo(0,0)},
 watch(id){const v=vidBy(id);if(!v)return 1;if(S.view==='tv'){S.from='tv';S.unit=v.u.id}else if(S.view==='unit')S.from='';S.w=id;S.view='watch';S.nv=null;TV.load(v,{mode:'watch',spd:S.spd||'normal',cap:S.cc!==false});scrollTo(0,0);TV.play()},
 hearw(w){TV.pause();say(w,.8);return 1},
 tvgame(id){S.tv0=id||'';if(id&&!U().rev)S.unit=id.split(':')[0];A.start('tv')},
 lvl(v){S.lv=+v;S.gcc=LV[v][3];save()},gcc(v){S.gcc=+v;save()},
 newvid(){S.nv=S.nv?null:{t:'',x:'',p:byId(S.unit).pic==='review'?'v-talk':'v-'+byId(S.unit).pic};if(S.nv)S.foc='#nvt'},
 editvid(id){const v=vidBy(id),two=v.l.some(l=>l[0]);S.unit=v.u.id;S.tab='tv';S.view='unit';S.nv={id,t:v.t,p:v.p,x:v.l.map(([w,t,g])=>(two?'AB'[w]+': ':'')+(g?t.split(' ').map(x=>bare(x)===g?x.replace(g,`*${g}*`):x).join(' '):t)).join('\n')};scrollTo(0,0);S.foc='#nvt'},
 delvid(id){const v=vidBy(id),L=mine()[v.u.id],i=+id.split(':m')[1],[x]=L.splice(i,1);S.unit=v.u.id;save();A.totv();KEEP=x;setTimeout(()=>toast('Video deleted',()=>{L.splice(i,0,x);save();render()}),50)},
 savevid(){const t=$('#nvt').value.trim(),x=$('#nvx').value,p=$('[name=nvp]:checked')?.value||'v-talk',l=x.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const m=s.match(/^([AaBb])\s*:\s*(.+)$/),z=m?m[2]:s,g=z.match(/\*([A-Za-z'-]+)\*/)?.[1];return[m&&/b/i.test(m[1])?1:0,z.replace(/\*/g,'').trim(),...(g?[g]:[])]}).filter(l=>l[1]);
  if(!t||!l.length){toast(!t?'Write a title first.':'Write at least one sentence.');return 1}
  const L=mine()[S.unit]??=[],o={t,p,l:l.slice(0,20)};if(S.nv.id)L[+S.nv.id.split(':m')[1]]=o;else L.unshift(o);S.nv=null;save();setTimeout(()=>toast('Video saved'),50)},
 speak(r){const k=S.g?.k;if(k==='tv'){TV.again(SPEED[TV.spd]*(+r<.8?.68:1))}else if(k==='listen')TV.clip(+r);else say(S.q.Q.say,+r);return 1},
 tvt(){const x=val('#tvi');if(!x)return 1;answer(letters(x)===letters(S.q.Q.a[0])?0:S.q.out.length+1);return 1}});

