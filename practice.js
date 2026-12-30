// The Practice tab: five short exercises for one student, or for the class together.
const PRAC={say:['Say and compare','Hear a sentence, record yourself, then listen to both.'],dict:['Listen and write','Hear a sentence, type it, and see each mistake at once.'],role:['Role play','Talk to someone in a real situation. Choose or say your reply.'],fin:['Finish the sentence','Bill starts a sentence and you say the rest. He checks your words.'],rev:['5-minute review','The words you missed come back until you know them.']};
const PIC={say:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',dict:'<path d="M4 20l1-4.5L15.5 5 19 8.5 8.5 19z"/><path d="M13 20h7"/>',role:'<path d="M4 5h11v8H9l-3 3v-3H4z"/><path d="M18 9h2.500v7H19v2.500L16.5 16H12"/>',fin:'<path d="M4 5h16v10h-7l-4 4v-4H4z"/><path d="M8 10h3M14 10h.01M17 10h.01"/>',rev:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>'};
const words1=s=>s.replace(/[’']/g,'').toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g)||[];
// Short sentences from the unit's questions first, then from its videos.
const linesOf=u=>{const L=[...new Set([...sentences(u),...vidsOf(u).filter(v=>!v.own).flatMap(v=>v.l.map(l=>l[1])).filter(t=>{const n=wc(t);return n>3&&n<11&&!/["“”]/.test(t)})])];return L};

// ---- missed words, kept on this device: S.rev['unit|word']=[times right, day it comes back] ----
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5), GAPS=[1,3,7,14,30];
const miss=(id,w)=>{(S.rev??={})[id+'|'+w]=[0,today()];save()};
const knew=k=>{const r=S.rev[k];if(!r)return;if(r[0]>=GAPS.length)delete S.rev[k];else S.rev[k]=[r[0]+1,today()+GAPS[r[0]]];save()};
const wordOf=k=>{const i=k.indexOf('|'),u=ALL[k[0]]?.find(x=>x.id===k.slice(0,i)),w=u&&one(u).words.find(x=>x[0]===k.slice(i+1));return w&&{k,u,w:w[0],m:w[1]}};
const dueNow=()=>Object.keys(S.rev||{}).filter(k=>S.rev[k][1]<=today()).map(wordOf).filter(Boolean);
// A wrong answer in any game sends the unit word in that question to the review.
const missIn=t=>{const u=byId(S.unit),us=u.rev?inRev(u):[u],l=String(t).toLowerCase();for(const x of us){const w=one(x).words.find(([w])=>w.toLowerCase()===l||!w.includes(' ')&&!l.includes(' ')&&wordRe(w).test(l));if(w)return miss(x.id,w[0])}};

// ---- voice and recording ----
const PV=(()=>{let tok=0,rec,au,url,stream,tm;const T={on:false,has:false};
 const quiet=()=>{tok++;VC.stop();try{speechSynthesis.cancel()}catch{}au?.pause()};
 T.say=(t,o={})=>{quiet();const k=tok,go=()=>{if(k===tok){tok++;o.then?.()}},c=VC.get(t,o.man==null?'a':o.man?'b':'c');if(c)return VC.play(c,(o.r||.9)/.9,{then:go,fail:()=>k===tok&&dev(t,o,k,go)});dev(t,o,k,go)};
 const dev=(t,o,k,go)=>{voices();if(!window.speechSynthesis){S.novoice=true;return go()}const x=new SpeechSynthesisUtterance(t),[v,p]=o.man==null?[voice,1]:TV.voiceOf(o.man?1:2);if(v)x.voice=v;x.lang=v?.lang||'en-US';x.pitch=p;x.rate=o.r||.9;let st=0;x.onstart=()=>{st=1;S.novoice=false};x.onend=go;x.onerror=go;speechSynthesis.speak(x);setTimeout(()=>{if(k===tok&&!st){if(!S.novoice)toast('This device has no English voice, so sentences cannot be played.');S.novoice=true;go()}},3500)};
 T.hush=quiet;
 T.mine=()=>{if(!url)return;quiet();au=new Audio(url);au.play().catch(()=>{})};
 T.both=t=>T.say(t,{then:()=>setTimeout(T.mine,350)});
 T.clear=()=>{if(url)URL.revokeObjectURL(url);url=null;T.has=false};
 const free=()=>{VC.mic(0);clearTimeout(tm);stream?.getTracks().forEach(t=>t.stop());stream=null;T.on=false};
 T.rec=async()=>{if(T.on)return rec.stop();quiet();
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('This browser cannot record. Open the app in Chrome.');
  const k=tok;VC.mic(1);try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch{VC.mic(0);return toast('The microphone is closed for this page. Allow it in the browser, then try again.')}
  if(k!==tok||S.view!=='prac'){free();return}
  T.clear();const parts=[];rec=new MediaRecorder(stream);rec.ondataavailable=e=>e.data.size&&parts.push(e.data);
  rec.onstop=()=>{const drop=T.drop;free();T.drop=false;if(drop)return;if(parts.length){url=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}));T.has=true}render()};
  rec.start();T.on=true;tm=setTimeout(()=>T.on&&rec.stop(),15000);render()};
 T.stop=()=>{EAR.stop();if(T.on){T.drop=true;rec.stop()}else free();quiet();T.clear()};
 addEventListener('pagehide',()=>T.stop());return T})();

// ---- compare what was typed with the sentence, word by word ----
const marks=(t,x)=>{const W=t.split(/\s+/),a=W.map(w=>words1(w).join('')),b=words1(x).map(w=>w),n=a.length,m=b.length,D=range(n+1).map(()=>Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=a[i]===b[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);const ok=Array(n).fill(false);let i=0,j=0;while(i<n&&j<m)a[i]===b[j]?(ok[i]=true,i++,j++):D[i+1][j]>=D[i][j+1]?i++:j++;return{W,ok,extra:m>ok.filter(Boolean).length}};

// Cut a sentence so that a unit word is in the part the student says.
const cutOf=(t,us)=>{t=t.split(/(?<=[.?!])\s+/).sort((a,b)=>wc(b)-wc(a))[0];const T=t.split(/\s+/),n=T.length,z=n>5?3:2;if(n<5)return null;let k=T.findIndex((w,i)=>i>=z&&i<=n-2&&us.some(u=>wordAt(u,T,i)>=0));if(k<0)k=Math.ceil(n/2);k=Math.max(z,k,n-6);if(/^(a|an|the|to|my|your|our)$/i.test(T[k-1])&&k>2)k--;return[T.slice(0,k).join(' '),T.slice(k).join(' ')]};
const finLines=u=>{const us=u.rev?inRev(u):[u],r=us.flatMap(x=>{const R=REV[x.l+'-'+Math.ceil(x.n/10)*10]||[];let on=0;return R.filter(y=>{if(y[0]==='u')on=y[4]===x.n;return on&&y[0]==='l'}).map(y=>plain(y[4]))}),cut=L=>shuffle(L).map(t=>cutOf(t,us)).filter(Boolean),a=cut(r),b=cut(linesOf(u).filter(t=>wc(t)<13));return[...a.slice(0,5),...b,...a.slice(5)].slice(0,8)};
const START_P={
 fin:u=>({list:finLines(u),right:0,said:0}),
 say:u=>({list:shuffle(linesOf(u)).slice(0,8)}),
 dict:u=>({list:shuffle(linesOf(u)).slice(0,6),right:0,all:0}),
 role:u=>{const ids=u.rev?inRev(u).map(x=>x.id):[u.id],id=ids[Math.random()*ids.length|0];return{id,more:ids.length>1,sc:SCENES[id],log:[],out:[],right:0,mix:shuffle([1,2,3]),own:S.own}},
 rev:()=>({list:shuffle(dueNow()).slice(0,20),n:0,right:0,end:0})};
const revAsk=p=>{const c=p.list[p.at];p.pick=null;if(!c)return;const pool=one(c.u).words.filter(w=>w[0]!==c.w);p.hear=p.n%2===1&&!S.novoice;p.opt=shuffle([[c.w,c.m],...shuffle(pool).slice(0,3)]);if(p.hear)PV.say(c.w)};
// He says the beginning. After the first try the microphone opens by itself.
const finSay=()=>{const p=S.pr,c=p.list[p.at];if(!c)return;EAR.stop();PV.say(c[0],{man:1,then:()=>{if(p.auto&&S.pr===p&&S.view==='prac'&&p.list[p.at]===c&&!p.res)finHear()}})};
const finHear=()=>{const p=S.pr,c=p.list[p.at];if(EAR.on){EAR.stop();render();return}if(!EAR.has)return toast('This browser cannot check your voice. Open Bill in Chrome.');PV.hush();p.auto=1;p.res=null;p.live=null;EAR.hear(c[1],wc(c[1])*900+5000,j=>{p.live=j;const e=$('#fln');if(e)e.innerHTML=finLine(p,c)},(j,err)=>{if(S.pr!==p||S.view!=='prac'||p.list[p.at]!==c)return;if(err){p.auto=0;toast(EAR.why(err));render();return}p.res=j;p.live=null;if(!p.done){p.done=1;p.said++;if(j.all)p.right++}if(!j.none)j.W.forEach((w,k)=>j.ok[k]||missIn(bare(w)));sfx(j.all?'right':'wrong');render();S.foc=null});render()};
const finLine=(p,c)=>{const j=p.res||p.live,T=c[1].split(/\s+/);return T.map((w,k)=>p.res&&!j.none&&!j.ok[k]?`<button class="fw no" id="fw${k}" data-a="finw" data-v="${esc(bare(w))}" aria-label="Hear ${esc(bare(w))}">${esc(w)}</button>`:`<span class="${j&&j.ok[k]?'yes':''}">${p.hide&&!p.res&&!(j&&j.ok[k])?`<u style="width:${Math.max(1.6,w.length*.55)}em"></u>`:esc(w)}</span>`).join(' ')};
const openP=k=>{PV.stop();PV.live=true;const p=S.pr={k,at:0,...START_P[k](U())};if(k==='dict')PV.say(p.list[0]);if(k==='fin')finSay();if(k==='role')PV.say(p.sc[3][0][0],{man:p.sc[1]});if(k==='rev'&&p.list.length){p.end=Date.now()+3e5;revAsk(p)}S.view='prac';S.menu=false;S.g=S.q=null;scrollTo(0,0)};

const pracTab=u=>{const n=dueNow().length;return `<p class="m lead pl">Practice alone or with the class. No teams, no scores.</p><div class="pcs">${Object.keys(PRAC).map(k=>`<button class="pc" id="p-${k}" data-a="prac" data-v="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PIC[k]}</svg><span><b>${PRAC[k][0]}</b><small>${PRAC[k][1]}</small>${k==='rev'?`<em>${n?`${n} ${n===1?'word':'words'} for today`:'No words for today'}</em>`:''}</span></button>`).join('')}</div>`};

const pbtn=(id,a,v,t,c='')=>`<button id="${id}" class="${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const nov=()=>S.novoice?'<p class="m">This device has no English voice, so the sentence cannot be played.</p>':'';
const doneP=(h,t,x='')=>`<div class="pend"><h2>${h}</h2><p>${t}</p><div class="row">${pbtn('pag','prac',S.pr.k,'Practice again','go')}${pbtn('pbk','topr','','Back to Practice')}${x}</div></div>`;
const PV_VIEW={
 say(p){const t=p.list[p.at];if(!t)return doneP('Well done','You said every sentence.');
  return `<p class="m">Sentence ${p.at+1} of ${p.list.length}</p><h2 class="big1">${esc(t)}</h2>${nov()}<div class="row">${pbtn('pl','psay',.9,'Listen',PV.has?'':'go')}${pbtn('ps','psay',.6,'Slowly')}</div><div class="rcb"><button id="pr" class="rc ${PV.on?'on':''}" data-a="prec" aria-pressed="${PV.on}"><i aria-hidden="true"></i>${PV.on?'Stop':PV.has?'Record again':'Record'}</button>${PV.has?pbtn('pc','pboth','','Compare the two','go')+pbtn('pm','pmine','','My voice'):`<p class="m">${PV.on?'Say the sentence now.':'Your recording is not saved. It goes away with the next sentence.'}</p>`}</div><p class="nx">${pbtn('pn','pnext','','Next sentence')}</p>`},
fin(p){const c=p.list[p.at];if(!c)return doneP(p.right===p.said&&p.said?'All clear':'Finished',p.said?`${p.right} of ${p.said} sentences were clear the first time.`:'You heard every sentence.');const r=p.res;
  return `<p class="m">Sentence ${p.at+1} of ${p.list.length}</p>${nov()}<div class="fnp"><span class="pps c1">${person(1)}</span><p class="bb">${esc(c[0])} …</p></div><h2 class="big1 fln" id="fln">${finLine(p,c)}</h2>${r?`<p class="frs ${r.all?'ok':''}" role="status">${r.all?'Correct. Every word was clear.':r.none?'I did not hear you. Try again, closer to the microphone.':r.pass?'Almost. Tap a marked word to hear it.':'Not yet. Tap a marked word to hear it, then try again.'}</p>${r.none||r.all?'':`<p class="m">Heard: ${esc(r.heard.trim())}</p>`}`:''}<div class="rcb"><button id="fr" class="rc ${EAR.on?'on':''} ${r?.all?'':'go'}" data-a="finr" aria-pressed="${EAR.on}"><i aria-hidden="true"></i>${EAR.on?'Listening':r?'Say it again':'Say the rest'}</button>${pbtn('fb','finb','','Hear the start')}${pbtn('ff','finf','','Hear it all')}</div><div class="row fnr">${pbtn('fh','finh','',p.hide?'Show the words':'Hide the words')}${pbtn('pn','pnext','',p.at+1<p.list.length?'Next sentence':'See the result',r?.all?'go':'')}</div><p class="m fnn">${EAR.has?'Chrome sends your voice to Google to turn it into text. Bill saves nothing. In a noisy room it can miss a word that you said well.':'This browser cannot check your voice. Open Bill in Chrome.'}</p>`},
 dict(p){const t=p.list[p.at];if(!t)return doneP(p.right===p.all?'All correct':'Finished',`You wrote ${p.right} of ${p.all} words correctly.`);const r=p.res;
  return `<p class="m">Sentence ${p.at+1} of ${p.list.length}</p>${nov()}<div class="row">${pbtn('pl','psay',.9,'Listen',r?'':'go')}${pbtn('ps','psay',.55,'Slowly')}</div>${r?`<h2 class="big1 dk">${r.W.map((w,i)=>`<span class="${r.ok[i]?'':'no'}">${esc(w)}</span>`).join(' ')}</h2><p>${r.good?'Correct!':`You wrote: ${esc(p.typed)||'nothing yet'}`}</p>${r.good?'':`<p class="m">${r.ok.includes(false)?'The marked words are the ones to fix.':'You added a word that is not in the sentence.'}</p>`}<p class="nx">${pbtn('pn','pnext','',p.at+1<p.list.length?'Next sentence':'See the result','go')}</p>`:`<form class="dcf" data-f="pdict"><label for="pdi">Write what you hear</label><textarea id="pdi" rows="2" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><button class="go" id="pck">Check</button></form>`}`},
 role(p){const[pic,man,set,T]=p.sc,t=T[p.at],who=man?[1,3]:[0,2],h=[...set].reduce((s,c)=>s+c.charCodeAt(0),0)&1;
  const chat=p.log.map(([a,b])=>`<p class="bb">${esc(a)}</p><p class="bb me">${esc(b)}</p>`).join('');
  return `<div class="tvg rol"><div><div class="rp"><img src="img/tv/${pic}.webp" alt=""><span class="pps c1">${person(who[h])}</span></div><p class="set">${esc(set)}</p><div class="row sw2" role="group" aria-label="How to reply">${pbtn('po0','pown','','Choose',p.own?'':'sel')}${pbtn('po1','pown',1,'Say it',p.own?'sel':'')}</div></div><div class="chat" aria-live="polite">${chat}${t?`<p class="bb" id="now"><span>${esc(t[0])}</span><button class="hr" id="pl" data-a="psay" data-v="0.9" aria-label="Listen again"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500Z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/></svg></button></p>${p.own?(p.show?`<p class="bb me">${esc(t[1])}</p><p class="m">That is one good reply. Was yours close?</p><div class="row">${pbtn('py','pself',1,'Yes','go')}${pbtn('pno','pself','','Not yet')}</div>`:`<p class="m">Say your reply out loud, then look at a good one.</p><div class="row">${pbtn('psh','pshow','','Show a reply','go')}</div>`):`<div class="rop">${p.mix.map(i=>`<button id="r${i}" data-a="preply" data-v="${i}" ${p.out.includes(i)?'disabled class="bad"':''}>${esc(t[i])}</button>`).join('')}</div>${p.out.length?'<p class="m">Not that one. Try again.</p>':''}`}`:doneP('The end',`${p.right} of ${T.length} replies were right the first time.`)}</div></div>`},
 rev(p){const c=p.list[p.at],tot=Object.keys(S.rev||{}).length,u=byId(S.unit);
  if(!c){if(p.n)return doneP('Review finished',`You knew ${p.right} of ${p.n}. The words you missed come back today, and the others in a few days.`);
   const nx=Object.values(S.rev||{}).map(r=>r[1]).sort((a,b)=>a-b)[0];return `<div class="pend"><h2>No words for today</h2><p>${tot?`Your next words come back ${nx-today()===1?'tomorrow':`in ${nx-today()} days`}.`:'When you miss a word in a game or in Listen and write, it comes here. You can also start with the words of this unit.'}</p><div class="row">${pbtn('pad','padd','',u.rev?'Review the words of these units':'Review the words of this unit','go')}${pbtn('pbk','topr','','Back to Practice')}</div></div>`}
  return `<div class="rvh"><p class="m">${p.right} known, ${p.list.length-p.at} to go</p><p class="m" id="pcd">${mmss(Math.max(0,Math.ceil((p.end-Date.now())/1000)))}</p></div>${p.hear?`<h2 class="big1">Which meaning do you hear?</h2><div class="row">${pbtn('pl','psay',.9,'Listen again')}${pbtn('ps','psay',.6,'Slowly')}</div>`:`<h2 class="big1">${esc(c.m[0].toUpperCase()+c.m.slice(1))}</h2><p class="m">Which word is it?</p>`}<div class="rop">${p.opt.map((o,i)=>`<button id="r${i}" data-a="ppick" data-v="${i}" ${p.pick!=null?'disabled':''} class="${p.pick==null?'':o[0]===c.w?'yes':i===p.pick?'bad':''}">${esc(p.hear?o[1]:o[0])}</button>`).join('')}</div>${p.pick!=null?`<div class="fbk"><p><b>${esc(c.w)}</b>: ${esc(c.m)}</p>${pbtn('pn','pnext','','Next word','go')}</div>`:''}`}};
const pracv=()=>{const p=S.pr;return `<main class="wrap page wp prv">${crumb('topr','Practice')}<h1>${PRAC[p.k][0]}</h1><p class="m">${p.k==='rev'?'Words from every unit you played':fullName(p.id?byId(p.id):U())}</p><div class="pbx">${PV_VIEW[p.k](p)}</div></main>`};

Object.assign(A,{
 prac(k){openP(k)},topr(){PV.stop();S.tab='prac';S.view='unit';S.g=S.q=null;scrollTo(0,0)},
 finr(){finHear();return 1},finb(){const p=S.pr;p.res=null;finSay()},finf(){EAR.stop();PV.say(S.pr.list[S.pr.at].join(' '),{man:1})},finw(w){PV.say(w,{r:.7});return 1},finh(){S.pr.hide=!S.pr.hide},
 psay(r){const p=S.pr,c=p.list?.[p.at];if(p.k==='role')PV.say(p.sc[3][p.at][0],{man:p.sc[1],r:+r});else PV.say(c.w||c,{r:+r});return 1},
 prec(){PV.rec();return 1},pmine(){PV.mine();return 1},pboth(){PV.both(S.pr.list[S.pr.at]);return 1},
 pnext(){const p=S.pr;PV.stop();
  if(p.k==='rev'){p.at++;if(Date.now()>p.end)p.at=p.list.length;revAsk(p);S.foc='.pbx .big1';return}
  p.at++;p.res=p.live=null;p.done=0;if(p.k==='fin'){if(p.list[p.at])finSay();else sfx('end');return}if(p.k==='dict'){if(p.list[p.at]){PV.say(p.list[p.at]);S.foc='#pdi'}else sfx('end')}},
 pdict(){const p=S.pr,x=$('#pdi').value.trim();if(!x)return toast('Write the sentence first.'),1;const t=p.list[p.at],r=marks(t,x);r.good=!r.extra&&r.ok.every(Boolean);p.typed=x;p.res=r;p.all+=r.W.length;p.right+=r.ok.filter(Boolean).length;r.W.forEach((w,i)=>r.ok[i]||missIn(bare(w)));sfx(r.good?'right':'wrong');S.foc='#pn'},
 pown(v){const p=S.pr;S.own=p.own=v?1:0;p.show=false},pshow(){S.pr.show=true},
 pself(v){const p=S.pr,t=p.sc[3][p.at];if(v)p.right++;p.show=false;rolOn(p,t)},
 preply(v){const p=S.pr,t=p.sc[3][p.at];if(+v!==1){p.out.push(+v);sfx('wrong');return}if(!p.out.length)p.right++;sfx('right');rolOn(p,t)},
 ppick(v){const p=S.pr,c=p.list[p.at];p.pick=+v;p.n++;if(p.opt[v][0]===c.w){p.right++;knew(c.k);sfx('right')}else{miss(c.u.id,c.w);if(!p.list.slice(p.at+1).some(x=>x.k===c.k))p.list.push(c);sfx('wrong')}S.foc='#pn'},
 padd(){const u=byId(S.unit),us=u.rev?inRev(u):[u];for(const x of us)for(const[w]of one(x).words)if(!S.rev?.[x.id+'|'+w])miss(x.id,w);openP('rev');if(!S.pr.list.length)toast('You reviewed these words already. They come back soon.')}});
const rolOn=(p,t)=>{p.log.push([t[0],t[1]]);p.at++;p.out=[];p.mix=shuffle([1,2,3]);const n=p.sc[3][p.at];if(n)PV.say(t[1],{then:()=>setTimeout(()=>S.pr===p&&S.view==='prac'&&PV.say(n[0],{man:p.sc[1]}),250)});else sfx('end');setTimeout(()=>$('#now')?.scrollIntoView({block:'center',behavior:'smooth'}),60)};
setInterval(()=>{const c=$('#pcd'),p=S.pr;if(c&&p){const s=Math.max(0,Math.ceil((p.end-Date.now())/1000));c.textContent=s?mmss(s):'Time is up. This is the last word.'}},250);

const h=window.claude?.hot;const boot=d=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(!o.tb5&&o.tab==='games')o.tab='lesson';Object.assign(S,o)}catch{}if(d?.view)Object.assign(S,d);if(S.g?.up?.length>1){S.g.up=[];nextTurn()}render()};
h?.snapshot?.(()=>S);h?.ready?h.ready(boot):boot(h?.data);
