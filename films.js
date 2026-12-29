// Longer things to watch: one video of every word in a level, film scenes with several words, and Play all.
// Nothing is copied. YouTube's own player shows each scene between two times.
// A scene is {f:film, c:channel, id:YouTube id, a:start, b:end, w:[[word, second, unit number],...]}
const FSC={1:[],2:[],3:[]};
const unitOf=(l,n)=>byId(l+'-'+n), meanOf=(u,w)=>one(u).words.find(x=>x[0]===w)?.[1]||'';
const sceneBy=k=>{const m=/^s(\d):(\d+)$/.exec(k||''),c=m&&FSC[m[1]]?.[m[2]];return c?{...c,k,l:+m[1]}:null};
const scenesIn=l=>FSC[l].map((_,i)=>sceneBy(`s${l}:${i}`));
// ---- Play all: the clips of a unit (u1-5) or of a level (l1), one after another ----
const listOf=k=>k[0]==='u'?clipsOf(byId(k.slice(1))):ALL[k[1]].filter(u=>!u.rev).flatMap(clipsIn);
const openSc=(k,back)=>{const s=sceneBy(k),L=s?null:/^(u\d-\d+|l\d)$/.test(k||'')&&listOf(k);if(!s&&!L?.length)return false;
 const l=s?s.l:+k[1];setLv(l);TV.stop();S.view='scene';S.ycap=S.ysl=false;S.nv=null;S.sc={k,i:0,from:back?S.sc?.from||'tv':S.view0||'tv'};
 if(!s){S.sc.i=k[0]==='l'?Math.min(S.pall?.[l]||0,L.length-1):0}
 YTP.open(s||L[S.sc.i],s?null:()=>fstep(1));return true};
const fstep=(d,to)=>{if(S.view!=='scene')return;const L=listOf(S.sc.k),i=to??S.sc.i+d;if(i<0)return;if(i>=L.length){S.sc.i=0;keepAt();YTP.open(L[0],()=>fstep(1));toast('That was the last clip.');render();return}S.sc.i=i;keepAt();YTP.next(L[i]);render()};
const keepAt=()=>{if(S.sc.k[0]==='l'){(S.pall??={})[S.sc.k[1]]=S.sc.i;save()}};
const ppb=()=>`<button class="go" id="ypz" data-a="yflip">${YTP.on?'Pause':'Play'}</button>`;
YTP.onplay=v=>{const b=$('#ypz');if(b)b.textContent=v?'Pause':'Play'};
const scenev=()=>{const k=S.sc.k,s=sceneBy(k),tail=`<button id="ysl" data-a="yslow" aria-pressed="${!!S.ysl}">Slowly</button><button id="yc" data-a="ycap" aria-pressed="${!!S.ycap}">Captions</button>`;
 const back=S.sc.from==='unit'?crumb('totv','Bill TV'):crumb('shelf','Bill TV');
 if(s)return `<main class="wrap page wp">${back}<div class="tvg"><div><div id="ytslot"></div><div class="row btns">${ppb()}${tail}</div></div><div><h1>${esc(s.f)}</h1><p class="m">Listen for these words. Tap a word to go to that moment.</p><ul class="sw3">${s.w.map(([w,t,n],i)=>`<li><button id="sw${i}" data-a="yat" data-v="${t}"><b>${esc(w)}</b><small>${esc(meanOf(unitOf(s.l,n),w))}</small></button></li>`).join('')}</ul><p class="m">Played by YouTube from the ${esc(s.c)} channel.</p></div></div></main>`;
 const L=listOf(k),c=L[S.sc.i];
 return `<main class="wrap page wp">${back}<div class="tvg"><div><div id="ytslot"></div><div class="row btns">${ppb()}<button id="yb" data-a="ystep" data-v="-1" ${S.sc.i?'':'disabled'}>Back</button><button id="yn" data-a="ystep" data-v="1">Next</button>${tail}</div></div><div><p class="m">Clip ${S.sc.i+1} of ${L.length}</p><h1>${esc(c.w)}</h1><p>${esc(meanOf(c.u,c.w))}</p><p class="m">${esc(c.f)}. Played by YouTube from the ${esc(c.c)} channel.</p>${k[0]==='l'?`<label class="jmp" for="yu">Start from<select id="yu">${ALL[k[1]].filter(u=>!u.rev&&clipsIn(u).length).map(u=>`<option value="${u.id}" ${u.id===c.u.id?'selected':''}>${fullName(u)}</option>`).join('')}</select></label>`:''}</div></div></main>`};
// The word being said lights up in the list.
setInterval(()=>{const s=S.view==='scene'&&sceneBy(S.sc.k);if(!s)return;const t=YTP.now();if(t<0)return;let on=-1;s.w.forEach(([,x],i)=>{if(t>=x-.6&&t<x+3.4)on=i});document.querySelectorAll('.sw3 button').forEach((b,i)=>{b.classList.toggle('on',i===on);if(t>=s.w[i][1]-.6)b.classList.add('ok')})},300);
app.addEventListener('change',e=>{if(e.target.id==='yu')fstep(0,listOf(S.sc.k).findIndex(c=>c.u.id===e.target.value))});

// ---- every word in the level: a new video of the app's own, one part for each unit ----
// Each word gets a moving picture card. The pictures are in wart.js, which loads when the video opens.
let wartP;const wart=()=>wartP??=new Promise(ok=>{const s=document.createElement('script');s.src='wart.js'+($('script[src^="films.js"]')?.getAttribute('src').match(/\?.*/)?.[0]||'');s.onload=ok;s.onerror=()=>{wartP=null;ok()};document.head.append(s)});
const wordCard=(el,T,reset)=>{const v=T.v,i=Math.max(0,T.i),l=v.l[i],c=el.querySelector('.cap'),a=el.querySelector('.ar'),n=typeof WPIC==='undefined'?-1:WPIC[v.u.id]?.[i]??-1,g=i/3|0,k=v.id+i+n;
 el.dataset.pal=(v.u.n+g)%5;el.classList.toggle('flip',!!(g&1));el.classList.toggle('nopic',n<0);el.classList.toggle('nocap',!T.cap&&!S.novoice||!l[4]);el.style.setProperty('--x',[0,-5,6][i%3]+'%');
 if(!reset&&T.i<0)return;if(reset||el.dataset.k!==k){el.dataset.k=reset?'':k;a.innerHTML=reset||n<0?'':`<svg viewBox="0 0 32 32" aria-hidden="true">${WART[n]}</svg>`;let j=0;c.innerHTML=reset?'':`<b aria-label="${esc(l[3])}" style="--n:${Math.max(...l[3].split(' ').map(w=>w.length))}">${l[3].split(' ').map(w=>`<q aria-hidden="true">${[...w].map(x=>`<u style="--i:${j++}">${esc(x)}</u>`).join('')}</q>`).join(' ')}</b><span>${esc(l[4]||'')}</span>`}};
const wvUnits=()=>ALL[S.lvl].filter(u=>!u.rev);
const lineOf=([w,m],q)=>{const x=m.replace(/\s*\.\.\.\s*/g,` ${w} `).replace(/\s+([?.,!])/g,'$1').trim();return[0,q?`${w}.`:`${w.replace(/\.$/,'')}. ${x[0].toUpperCase()+x.slice(1)}.`,,w,q?'':x]};
const wvOf=u=>({t:`Unit ${u.n}: ${u.name}`,l:one(u).words.map(w=>lineOf(w,S.wq)),id:'w:'+u.id,u,wv:1});
const wvLoad=(u,go)=>{(S.wp??={})[S.lvl]=u.id;save();TV.load(wvOf(u),{mode:'watch',spd:S.spd||'normal',cap:S.cc!==false,fin(){if(S.view!=='allw')return;const L=wvUnits(),n=L[L.findIndex(x=>x.id===u.id)+1];if(!n)return;wvLoad(n,1);render()}});if(go)wart().then(()=>{if(S.view==='allw'&&TV.v.id==='w:'+u.id)TV.play()})};
const wvNow=()=>{const u=S.wp?.[S.lvl]&&byId(S.wp[S.lvl]);return u?.l===S.lvl||u?.id?.[0]==S.lvl?u:wvUnits()[0]};
const openWv=()=>{S.view='allw';S.nv=null;wart();wvLoad(wvNow())};
const wvSec=()=>wvUnits().reduce((s,u)=>s+vidSec(wvOf(u)),0), wvN=()=>wvUnits().reduce((s,u)=>s+one(u).words.length,0);
const allwv=()=>{const now=wvNow();return `<main class="wrap page wp">${crumb('shelf','Bill TV')}<div class="wg2"><div><div id="tvslot"></div><h1>Every word in Level ${S.lvl}</h1><p class="m">${wvN()} words from ${wvUnits().length} units. The next unit starts by itself.</p><div class="row wa"><div class="seg" role="group" aria-label="What to hear"><button id="wq0" data-a="wq" data-v="0" class="${S.wq?'':'on'}" aria-pressed="${!S.wq}">Words and meanings</button><button id="wq1" data-a="wq" data-v="1" class="${S.wq?'on':''}" aria-pressed="${!!S.wq}">Words only</button></div></div></div><aside><h3>Units in this video</h3><ol class="wvl">${wvUnits().map(u=>`<li><button id="wv${u.n}" data-a="wvgo" data-v="${u.id}" ${u.id===now.id?'aria-current="true"':''}><i>${u.n}</i>${esc(u.name)}</button></li>`).join('')}</ol></aside></div></main>`};

// ---- cards ----
const pic=(id,s,x='')=>`<span class="th cl"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy">${x}<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#fff"/><path d="M19 14.5V33.5L35 24Z" fill="var(--n)"/></svg><em>${s}</em></span>`;
const scard=s=>`<button class="vc" id="sc-${s.k.replace(':','_')}" data-a="scene" data-v="${s.k}">${pic(s.id,mmss(s.b-s.a))}<b>${esc(s.f)}</b><small>${s.w.length} words: ${esc(s.w.slice(0,4).map(x=>x[0]).join(', '))}${s.w.length>4?' and more':''}</small></button>`;
const unitScenes=u=>{const ns=new Set((u.rev?inRev(u):[u]).map(x=>x.n)),L=scenesIn(u.l).map(s=>[s.w.filter(x=>ns.has(x[2])).length,s]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]);
 return `<section class="tvs"><div class="fh"><h2>Longer film scenes</h2><button id="tolv" data-a="shelf">All of Level ${u.l}</button></div>${L.length?`<p class="m">One or two minutes of a film, with words from ${u.rev?'these units':'this unit'} and from the rest of the level.</p><div class="vg">${L.map(scard).join('')}</div>`:`<p class="m">Open Level ${u.l} to see its scenes and the video of every word.</p>`}</section>`};
const shelfTop=()=>{const l=S.lvl,L=scenesIn(l),M=listOf('l'+l),n=S.allsc?L.length:6;return `<button class="wvc" id="wvc" data-a="allw"><span class="th"><img src="img/tv/wv${l}.svg" alt=""><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#fff"/><path d="M19 14.5V33.5L35 24Z" fill="var(--n)"/></svg><em>${Math.round(wvSec()/60)} min</em></span><span><b>Every word in Level ${l}</b><small>${wvN()} words with their meanings in one video. Choose any unit to start from.</small></span></button>
${L.length?`<section class="tvs"><h2>Film scenes</h2><p class="m">One or two minutes from a real film, with several words of Level ${l}.</p><div class="vg">${L.slice(0,n).map(scard).join('')}</div>${L.length>n?`<button id="mosc" class="more" data-a="allsc">Show all ${L.length} scenes</button>`:''}</section>`:''}
<section class="tvs"><div class="fh"><h2>Film moments</h2><button class="go" id="pall" data-a="scene" data-v="l${l}">Play all</button></div><p class="m">${M.length} short clips, one word in each. They play one after another, and you can start from any unit.</p></section>`};

Object.assign(A,{
 scene(k){S.view0=S.view==='unit'?'unit':'tv';if(!openSc(k))return 1;scrollTo(0,0)},
 yflip(){YTP.flip();return 1},yslow(){S.ysl=YTP.slow()},yat(t){YTP.at(+t-1.5);return 1},ystep(d){fstep(+d);return 1},
 allw(){openWv();wvLoad(wvNow(),1);scrollTo(0,0)},wvgo(id){wvLoad(byId(id),1);if(innerWidth<861)scrollTo({top:0,behavior:'smooth'})},
 wq(v){S.wq=+v;const on=TV.on;wvLoad(wvNow(),on)},allsc(){S.allsc=1}});
