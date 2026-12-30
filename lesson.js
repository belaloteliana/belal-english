// The Lesson tab: a short lesson that explains the unit, a video of its grammar only, and in a review unit a video of the nine units before it.
const LS=(()=>{
const has=u=>u.rev?!!inRev(u).find(x=>LSN.U[x.id]):!!LSN.U[u.id];
const X=LSN.X,V=LSN.V,url=v=>`voice/l/${V[v][0]}.mp3`,len=v=>V[v][1]/10,pic=p=>`img/w/3-${p}.webp`;
const P=new Audio();P.preload='auto';let el,ft,S0=[],U0,i=-1,run=0,tick=0,q=0,put=[],seen=new Set(),ord=[],mode='';
const $1=s=>el.querySelector(s),$$1=s=>[...el.querySelectorAll(s)],hold=t=>new Promise(r=>setTimeout(r,t));
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5V14.5H7.5L12 18.5V5.5L7.5 9.5Z" fill="currentColor"/><path d="M15.5 9A4.5 4.5 0 0 1 15.5 15M18 6.5A8 8 0 0 1 18 17.5"/></svg>',LFT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5L8 12L14.5 18.5"/></svg>',XX='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>',PLY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5V19L19 12Z" fill="currentColor"/></svg>',PAU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5H10.5V19H7ZM13.5 5H17V19H13.5Z" fill="currentColor"/></svg>';
const BIGP='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#fff"/><path d="M19 14.5V33.5L35 24Z" fill="var(--n)"/></svg>';
// ---- a sentence: [grammar word] {action}. Every spoken word is its own piece, so it can light up. ----
const cut=t=>[...t.matchAll(/\[(.+?)\]|\{(.+?)\}|([^[{]+)/g)].map(m=>m[1]?['cr',m[1]]:m[2]?['yl',m[2]]:['',m[3]]);
const plain=t=>t.replace(/[[\]{}]/g,'');
const words=(t,dim)=>{let n=0;const ps=cut(t),one=(c,s)=>s.split(/( +)/).filter(x=>x).map(x=>/^ +$/.test(x)?(n++,' '):`<span data-n="${n}"${dim?' class="w0"':''}>${esc(x)}</span>`).join('');let o='';
 for(let k=0;k<ps.length;k++){const[c,s]=ps[k];const joined=c==='cr'&&ps[k+1]?.[1]===' '&&ps[k+2]?.[0]==='yl';const h=one(c,s);
  if(joined){n++;o+=`<b class="lpr"><i class="lcr">${h}</i><i class="lyl">${one('yl',ps[k+2][1])}</i></b>`;k+=2}else o+=c?`<i class="l${c} lo">${h}</i>`:h}return o};
const line=(t,o={})=>`<p class="lln ${o.c||''}">${words(t,o.dim)}</p>`;
// When each word is said, worked out from its length
const starts=(t,d)=>{const w=plain(t).split(' '),k=w.map(x=>x.length+1.6+(/[,.?!]$/.test(x)?3.5:0)),s=k.reduce((a,b)=>a+b,0)-3.5;let a=.05;return k.map(x=>{const r=a;a+=x/s*(d-.1);return r})};
const light=(T,box,t)=>box.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('w0',(T[x.dataset.n]??0)>t));
const say=(v,on,t)=>{const k=++run;P.pause();clearInterval(tick);el.querySelectorAll('.w0').forEach(x=>x.classList.remove('w0'));return new Promise(ok=>{const T=on?starts(t,len(v)):0;if(on)light(T,on,-1);P.src=url(v);let over=false;const end=()=>{if(over)return;over=true;clearInterval(tick);if(k!==run)return ok(false);if(on)light(T,on,99);setTimeout(()=>ok(k===run),350)};P.onended=P.onerror=end;P.play().catch(()=>k===run?end():ok(false));if(on)tick=setInterval(()=>k===run&&!P.paused&&light(T,on,P.currentTime+.08),60)})};
const pop=ok=>{if(!S.sound)return;try{const c=pop.c??=new(window.AudioContext||webkitAudioContext)(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.frequency.setValueAtTime(ok?520:260,t);o.frequency.exponentialRampToValueAtTime(ok?900:190,t+.13);g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.21)}catch{}};
const ph=p=>`<div class="lph"><img src="${pic(p)}" alt=""></div>`,ready=()=>ft.querySelector('.lnx')?.classList.add('rd');
const mix=(n,a)=>[...Array(n).keys()].sort((x,y)=>(x*7+a*3+2)%5-(y*7+a*3+2)%5);
// Pieces to build a sentence from. A piece can hold two colours: look + s
const tiles=t=>{const o=[];let gap=true;for(const[c,s]of cut(t.replace(/([^.])\.$/,'$1'))){if(c){if(gap||!o.length)o.push([[c,s]]);else o.at(-1).push([c,s]);gap=false;continue}
 const lead=/^ /.test(s),w=s.trim().split(/ +/).filter(x=>x);if(!lead&&o.length&&!gap&&w.length)o.at(-1).push(['',w.shift()]);for(let k=0;k<w.length;k+=2)o.push([['',w.slice(k,k+2).join(' ')]]);gap=/ $/.test(s)||lead&&!w.length}return o};
const tx=T=>T.map(x=>x[1]).join(''),th=T=>T.length===1?esc(T[0][1]):T.map(([c,s])=>c?`<u class="l${c}">${esc(s)}</u>`:esc(s)).join(''),tc=T=>T.length===1&&T[0][0]?'l'+T[0][0]:'';
// ---- the screens ----
const VW={
 S:s=>ph(s.p)+line(s.l[0][0],{dim:1}),
 N:s=>ph(s.p)+`<p class="lnm">${esc(s.w)}</p>`+line(s.t,{dim:1}),
 P:s=>ph(s.p)+line(s.q,{c:'s'})+`<div class="lop">${(i%2?[1,0]:[0,1]).map(j=>`<button data-p="${j}">${esc(s.a[j])}</button>`).join('')}</div>`,
 T:s=>line(s.t,{c:'s'})+`<div class="lg3">${s.l.map((x,j)=>`<button data-l="${j}"><img src="${pic(x[0])}" alt="">${line(x[1])}</button>`).join('')}</div>`,
 F:s=>line(s.t,{c:'s'})+`<p class="lhr">${words(s.l[ord[q]][1])}</p><div class="lg3 lf">${s.l.map((x,j)=>`<button data-f="${j}" aria-label="Photo ${j+1}"><img src="${pic(x[0])}" alt=""></button>`).join('')}</div>`,
 W:s=>line(s.t,{c:'s'})+`<p class="lln" id="lwl">${words(s.o[0][1])}</p><div class="lpp">${s.o.map((w,j)=>`<button data-w="${j}" aria-pressed="${!j}">${esc(w[0])}</button>`).join('')}</div><p class="lti" id="lwt"></p>`,
 B:s=>{const x=s.l[q],C=tiles(x[1]);return line('Now build the sentence.',{c:'s'})+ph(x[0])+`<div class="lsl">${C.map((c,j)=>j<put.length?`<b class="${tc(c)}">${th(c)}</b>`:'<em></em>').join('')}</div><div class="ltl">${put.length===C.length?(q<s.l.length-1?'<button class="lgo" id="lnq">Next picture</button>':''):mix(C.length,q).filter(j=>!put.includes(j)).map(j=>`<button class="${tc(C[j])}" data-c="${j}">${th(C[j])}</button>`).join('')}</div>`},
 L:s=>ph(s.p)+line(s.t,{c:'s'})+`<div class="lbx"><div class="lch"></div><button class="lgo" id="ladd">Add a sentence</button></div>`,
 E:s=>line('You can do this now.',{c:'s'})+`<div class="lg4">${s.c.map((c,j)=>`<button data-e="${j}"><small>${esc(c[0])}</small>${line(c[1])}</button>`).join('')}</div><div class="lop"><button class="lgo" id="lfin">Finish</button><button id="lagain">Start again</button></div>`};
const TINT={S:'calm',N:'calm',P:'calm',T:'sun',F:'sun',W:'sun',B:'sky',L:'sky',E:'calm'},KIND={B:'sm',P:'sm',L:'lbig'};
const draw=()=>{const s=S0[i];box.dataset.c=TINT[s.k];el.className=KIND[s.k]||'';el.innerHTML=VW[s.k](s);
 ft.innerHTML=`<button class="lr" id="lbk" aria-label="Back" ${i?'':'disabled'}>${LFT}</button>${i<S0.length-1?'<button class="lnx" id="lnx">Next</button>':''}<button class="lr" id="lrp" aria-label="Hear it again">${SPK}</button><div class="lpg"><i style="width:${(i+1)/S0.length*100}%"></i></div>`};
const play=async()=>{const s=S0[i],at=i,on=()=>at===i&&mode==='les',L=()=>$1('.lln');await hold(400);if(!on())return;
 if(s.k==='S'){for(const[t,v]of s.l){L().innerHTML=words(t,1);if(!await say(v,L(),t)||!on())return;await hold(450);if(!on())return}ready()}
 else if(s.k==='N'){if(await say(s.v,L(),s.t)&&on())ready()}
 else if(s.k==='P')say(s.v,L(),s.q);
 else if(s.k==='T'){if(!await say(s.v,L(),s.t))return;for(let j=0;j<3;j++){if(!on())return;const b=$$1('.lg3 button')[j];$$1('.lg3 button').forEach(x=>x.classList.toggle('on',x===b));if(!await say(s.l[j][2],b.querySelector('.lln'),s.l[j][1]))return;await hold(300)}$$1('.on').forEach(x=>x.classList.remove('on'));ready()}
 else if(s.k==='F'){if(q||await say(s.v,L(),s.t))if(on())say(s.l[ord[q]][2],$1('.lhr'),s.l[ord[q]][1])}
 else if(s.k==='W'){if(await say(s.v,L(),s.t)&&on())pickW(0)}
 else if(s.k==='B')say(X.build,L(),'Now build the sentence.');
 else if(s.k==='L')say(s.v,L(),s.t);
 else say(X.end,L(),'You can do this now.')};
const pickW=async j=>{const s=S0[i],at=i,e=$1('#lwl'),old=e.querySelector('.lcr')?.textContent;$$1('[data-w]').forEach((b,k)=>b.setAttribute('aria-pressed',k===j));e.innerHTML=words(s.o[j][1]);const h=e.querySelector('.lcr');if(h&&h.textContent!==old)h.classList.add('lfl');else if(!h&&old)e.querySelector('.lyl')?.classList.add('lfl');seen.add(j);
 if(!await say(s.o[j][2],e,s.o[j][1])||at!==i)return;
 if(seen.size>=Math.min(4,s.o.length)&&!$1('#lwt').textContent){$1('#lwt').innerHTML=words(s.e);await say(s.ve,$1('#lwt'),s.e);if(at===i)ready()}};
const to=n=>{i=n;q=0;put=[];seen=new Set();run++;P.pause();clearInterval(tick);if(S0[i].k==='F')ord=mix(3,U0.n);draw();box.scrollTo(0,0);play();S0.slice(i+1,i+2).forEach(s=>(s.l||s.c||[]).concat([s]).forEach(x=>{const v=Array.isArray(x)?x.at(-1):x.v;if(+v>=0&&V[v])fetch(url(v)).catch(()=>{});const p=Array.isArray(x)?(/^\d+-\d+$/.test(x[0])&&x[0]):x.p;if(p)new Image().src=pic(p)}))};
const click=async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,s=S0[i],at=i;
 if(b.id==='lx')return shut();if(mode==='vid')return vclick(b,e);
 if(b.id==='lagain')to(0);else if(b.id==='lfin'){(S.ld??={})[U0.id]=1;save();shut()}else if(b.id==='lnx')to(i+1);else if(b.id==='lbk')to(i-1);else if(b.id==='lrp')s.k==='F'?say(s.l[ord[Math.min(q,2)]][2]):play();
 else if(d.p){const ok=d.p==='0';pop(ok);if(!ok){b.classList.add('no');b.disabled=true;return}b.classList.add('ok');$$1('[data-p]').forEach(x=>x.disabled=true);if(!await say(s.va)||at!==i)return;$1('.lop').insertAdjacentHTML('afterend',`<p class="lbb">${esc(s.b)}</p>`);if(await say(s.vb)&&at===i)ready()}
 else if(d.l){$$1('.lg3 button').forEach(x=>x.classList.toggle('on',x===b));say(s.l[d.l][2],b.querySelector('.lln'),s.l[d.l][1])}
 else if(d.f){if(q>2||+d.f!==ord[q]){if(q<3){pop(0);b.classList.remove('lsh');b.offsetWidth;b.classList.add('lsh')}return}pop(1);$$1('.lf button').forEach(x=>x.classList.toggle('on',x===b));const n=q;await say(s.l[ord[n]][2],$1('.lhr'),s.l[ord[n]][1]);if(at!==i||q!==n)return;b.classList.add('dn');b.classList.remove('on');if(++q<3){$1('.lhr').innerHTML=words(s.l[ord[q]][1]);say(s.l[ord[q]][2],$1('.lhr'),s.l[ord[q]][1])}else ready()}
 else if(d.w)pickW(+d.w);
 else if(d.c){const C=tiles(s.l[q][1]);if(tx(C[d.c])!==tx(C[put.length])){pop(0);b.classList.remove('lsh');b.offsetWidth;b.classList.add('lsh');return}pop(1);put.push(put.length);
  draw();const n=q;if(put.length===C.length&&await say(s.l[n][2])&&at===i&&n===q&&n===s.l.length-1)ready()}
 else if(b.id==='lnq'){q++;put=[];draw()}
 else if(b.id==='ladd'){const x=s.l[q];$1('.lch').insertAdjacentHTML('beforeend',`<p class="lbb">${esc(x[0])}</p>`);q++;if(q===s.l.length)b.remove();const n=q;if(!await say(x[1])||at!==i||n<s.l.length)return;$1('.lch').insertAdjacentHTML('beforeend',`<p class="lbb bk">${esc(s.b)}</p>`);$1('.lch').lastChild.scrollIntoView({block:'nearest',behavior:'smooth'});if(await say(s.vb)&&at===i)ready()}
 else if(d.e)say(s.c[d.e][2],b.querySelector('.lln'),s.c[d.e][1])};
// ---- the videos: a line of scenes on one clock, so the bar can go to any point ----
const GAP=.75,CARD=2.4;let SC=[],TT=0,at=0,pos=0,going=false,raf=0,t0=0;
const grams=(u,o=[],few)=>{const L=LSN.U[u.id],T=L.filter(s=>s.k==='T'),W=L.filter(s=>s.k==='W'),pics=[...new Set(L.flatMap(s=>s.k==='T'||s.k==='B'?s.l.map(x=>x[0]):s.p?[s.p]:[]))];let n=0;const next=()=>pics[n++%pics.length];
 for(const s of few?T.slice(0,1):T)for(const x of s.l.slice(0,few?1:3))o.push({p:x[0],t:x[1],v:x[2]});
 for(const s of few?W.slice(0,2):W){const p=next(),N=few?Math.min(s.o.length,3):s.o.length,k=[...Array(s.o.length).keys()].filter(j=>N===s.o.length||[0,Math.min(2,s.o.length-1),s.o.length-1].includes(j)).filter((x,j,a)=>a.indexOf(x)===j);
  if(!few)o.push({p,t:s.t,v:s.v,q:1});for(const j of k)o.push({p,t:s.o[j][1],v:s.o[j][2],g:k.map(m=>s.o[m][0]),on:k.indexOf(j)});o.push({p,t:s.e,v:s.ve,r:1})}return o};
const script=u=>{if(u.rev){const us=inRev(u).filter(x=>LSN.U[x.id]),o=[{p:LSN.U[us[0].id][0].p,h:fullName(u),t:"Let's look at everything again.",v:X.rev}];us.forEach(x=>{o.push({p:LSN.U[x.id][0].p,h:fullName(x),n:x.n,d:CARD});grams(x,o,1)});o.push({p:LSN.U[us.at(-1).id][0].p,t:'Great work! You remember it all.',v:X.done});return o}
 const L=LSN.U[u.id];return[{p:L[0].p,h:fullName(u),t:"Let's look at the grammar.",v:X.gram},...grams(u),{p:L.at(-2).p||L[0].p,t:'Now you know it. Try it in the lesson.',v:X.turn}]};
const build=u=>{SC=script(u);TT=0;SC.forEach(s=>{s.a=TT;s.len=s.d||len(s.v)+GAP+(s.r?.7:0);TT+=s.len})};
const total=u=>script(u).reduce((n,s)=>n+(s.d||len(s.v)+GAP+(s.r?.7:0)),0);
const vline=()=>{const s=SC[at];const m=$1('.lvst'),im=m.querySelector('img');if(im.dataset.p!==s.p){im.dataset.p=s.p;im.src=pic(s.p);im.style.animation='none';im.offsetWidth;im.style.animation=''}
 m.querySelector('.lvt').innerHTML=(s.h?`<h2>${s.n?`<small>Unit ${s.n}</small>`:''}${esc(s.h)}</h2>`:'')+(s.g?`<div class="lpp">${s.g.map((x,j)=>`<span class="${j===s.on?'on':''}">${esc(x)}</span>`).join('')}</div>`:'')+(s.t?`<p class="${s.r?'lrl':s.q||s.h?'lq':'lvn'}">${words(s.t,1)}</p>`:'')};
const bar=()=>{const r=ft.querySelector('input');if(r&&(document.activeElement!==r||going))r.value=pos;r.style.setProperty('--v',pos/TT*100+'%');ft.querySelector('.ltm').textContent=mmss(pos)+' / '+mmss(TT);const b=ft.querySelector('#lpp');if(b.dataset.g!==String(going)){b.dataset.g=going;b.innerHTML=going?PAU:PLY;b.setAttribute('aria-label',going?'Pause':'Play')}box.classList.toggle('lgoing',going)};
const scene=(n,off=0)=>{at=n;const s=SC[n];vline();P.pause();pos=s.a+off;t0=performance.now()-off*1000;s.st=s.t?starts(s.t,len(s.v)):0;s.spoke=false;if(s.v!==undefined){P.src=url(s.v);const go=()=>{try{if(off<len(s.v))P.currentTime=off}catch{}};off?P.addEventListener('loadedmetadata',go,{once:true}):0;if(going&&off<len(s.v))P.play().catch(()=>{});const nx=SC[n+1];if(nx?.v!==undefined)fetch(url(nx.v)).catch(()=>{});if(nx?.p)new Image().src=pic(nx.p)}};
const loop=()=>{cancelAnimationFrame(raf);if(mode!=='vid')return;const s=SC[at],D=s.v===undefined?0:len(s.v);let off=pos-s.a;
 if(going){if(D&&!P.ended&&off<D-.05){off=Math.max(off,P.currentTime);if(P.error)off+=.02;t0=performance.now()-off*1000}else off=(performance.now()-t0)/1000;pos=Math.min(s.a+off,s.a+s.len);
  if(off>=s.len){if(at<SC.length-1)scene(at+1);else{going=false;pos=TT}}}
 if(SC[at].st)light(SC[at].st,$1('.lvt'),pos-SC[at].a+.08);bar();raf=requestAnimationFrame(loop)};
const seek=t=>{t=Math.max(0,Math.min(TT-.1,t));let n=SC.findIndex(s=>t<s.a+s.len);if(n<0)n=SC.length-1;scene(n,t-SC[n].a)};
const toggle=()=>{if(going){going=false;P.pause()}else{going=true;if(pos>=TT-.15)scene(0);else scene(at,pos-SC[at].a)}bar()};
const vclick=(b)=>{if(b.id==='lpp'||b.id==='lvp')toggle();else if(b.id==='lb5')seek(SC[Math.max(0,at-(pos-SC[at].a<1.2?1:0))].a)};
// ---- the full screen both of them use ----
let box;const open=(u,m)=>{U0=u;mode=m;if(!box){box=document.createElement('div');box.className='lsn';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');document.body.append(box);box.addEventListener('click',click);box.addEventListener('input',e=>{if(e.target.type==='range')seek(+e.target.value)})}
 VC.stop();window.speechSynthesis?.cancel();TV.stop?.();box.hidden=false;box.setAttribute('aria-label',fullName(u));document.documentElement.classList.add('lsno');history.pushState({...history.state,ls:1},'');
 box.innerHTML=`<header><b>${esc(fullName(u))}</b><button id="lx" class="lr" aria-label="Close">${XX}</button></header><main></main><footer></footer>`;el=box.querySelector('main');ft=box.querySelector('footer');
 if(m==='les'){S0=LSN.U[u.id];to(0)}else{run++;clearInterval(tick);P.onended=P.onerror=null;build(u);box.dataset.c='calm';el.className='lvm';el.innerHTML='<button class="lvst" id="lvp" aria-label="Play or pause"><span class="lvi"><img alt=""></span><span class="lvt"></span></button>';ft.innerHTML=`<button class="lr" id="lb5" aria-label="Back one sentence">${LFT}</button><button class="lr ldk" id="lpp"></button><input type="range" min="0" max="${TT}" step="0.1" value="0" aria-label="Go to a point in the video"><span class="ltm"></span>`;pos=0;going=true;scene(0);loop()}
 box.querySelector('#lx').focus({preventScroll:true})};
const hide=()=>{if(!box||box.hidden)return;mode='';going=false;run++;i=-1;clearInterval(tick);cancelAnimationFrame(raf);P.pause();P.removeAttribute('src');box.hidden=true;box.innerHTML='';document.documentElement.classList.remove('lsno');render()};
const shut=()=>{if(history.state?.ls)history.back();else hide()};
addEventListener('popstate',hide);addEventListener('keydown',e=>{if(!box||box.hidden)return;if(e.key==='Escape'){e.stopImmediatePropagation();shut()}if(mode==='vid'&&e.key===' '&&!e.target.closest('button')){e.preventDefault();toggle()}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&going)toggle()});
// ---- the tab ----
const tab=u=>{if(u.rev){const us=inRev(u).filter(x=>LSN.U[x.id]);return `<div class="lcs one"><button class="lcd" id="lsv" data-a="lvid"><span class="lci"><img src="${pic(LSN.U[us[0].id][0].p)}" alt="">${BIGP}<em>${mmss(total(u))}</em></span><span class="lct"><b>Everything so far, in one video</b><span>The grammar of units ${us[0].n} to ${us.at(-1).n}, one after another, with photos and sentences.</span></span></button></div><h2 class="lh2">Open a lesson again</h2><div class="lus">${us.map(x=>`<button id="lu${x.n}" data-a="lopen" data-v="${x.id}"><img src="${pic(LSN.U[x.id][0].p)}" alt="" loading="lazy"><span><b>${esc(fullName(x))}</b><small>Unit ${x.n}${S.ld?.[x.id]?', finished':''}</small></span></button>`).join('')}</div>`}
 const L=LSN.U[u.id],g=L.find(s=>s.k==='T'),e=L.at(-1);const T=typeof TCH!=='undefined'&&TCH.has(u);return `<div class="lcs">${T?`<button class="lcd" id="lsv" data-a="tvid"><span class="lci">${TCH.card()}${BIGP}<em>${mmss(TCH.sec(u))}</em></span><span class="lct"><b>Watch the lesson</b><span>The whole unit as a film: real scenes, simple English, from the beginning.</span></span></button>`:''}<button class="lcd" id="lsb" data-a="lopen" data-v="${u.id}"><span class="lci"><img src="${pic(L[0].p)}" alt=""></span><span class="lct"><b>${S.ld?.[u.id]?'Take the lesson again':'Start the lesson'}</b><span>Listen, look, tap and build. About five minutes.</span></span></button>${T?'':`<button class="lcd" id="lsv" data-a="lvid"><span class="lci"><img src="${pic((g||L[1]).l?g.l[1][0]:L[1].p)}" alt="">${BIGP}<em>${mmss(total(u))}</em></span><span class="lct"><b>Grammar video</b><span>Only the grammar of this unit.</span></span></button>`}</div><h2 class="lh2">After this lesson you can</h2><ul class="lcan">${e.c.map(c=>`<li><b>${esc(c[0])}</b><span class="lln">${words(c[1])}</span></li>`).join('')}</ul>`};
A.lopen=v=>{S.unit=v;open(U(),'les')};A.lvid=()=>open(U(),'vid');
return{has,tab,open,script,total}})();
