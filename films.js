// Longer things to watch: one video of every word in a level, film scenes with several words, and Play all.
// Nothing is copied. YouTube's own player shows each scene between two times.
// A scene is {f:film, c:channel, id:YouTube id, a:start, b:end, w:[[word, second, unit number],...]}
const FSC={
1:[
{"f":"Marley & Me","c":"Movieclips","id":"w9sO9o8LNvQ","a":8,"b":128,"w":[["write",12,14],["watch",19,14],["park",19,23],["swim",19,37],["shirt",28,29],["beach",39,39],["hotel",41,23],["shop",44,27],["mall",45,13],["dinner",54,9],["read",56,14],["price",67,28],["hair",74,6],["invite",80,38],["money",85,28],["listen",90,14],["family",106,5],["buy",109,13],["furniture",111,13],["girl",113,7]]},
{"f":"Five Easy Pieces","c":"Movieclips","id":"hdIXrF34Bz0","a":1,"b":78,"w":[["cup",5,8],["instead",5,35],["coffee",6,8],["menu",14,11],["number",15,3],["minute",23,15],["order",30,11],["sorry",31,1],["bread",47,9],["salad",58,9],["chicken",58,9]]},
{"f":"Mrs. Doubtfire","c":"Movieclips","id":"6wC2DqFJ7UE","a":8,"b":83,"w":[["evening",12,15],["chicken",18,9],["always",19,19],["job",20,17],["office",22,3],["appointment",25,22],["boss",53,5],["moment",57,32],["money",58,28],["hot",78,36],["Mr.",79,2],["dog",79,5]]},
{"f":"Encanto","c":"Disney","id":"Yp5nPGWWMh4","a":0,"b":105,"w":[["morning",1,15],["gift",7,27],["tonight",14,19],["leave",30,3],["drawer",32,12],["door",33,12],["family",45,5],["perfect",46,21],["relax",83,39],["weather",93,36],["temperature",96,36]]},
{"f":"Elf","c":"Movieclips","id":"WeYA5OKAFPQ","a":61,"b":163,"w":[["all day",65,21],["exactly",74,15],["called",76,34],["phone",80,3],["cell phone",80,3],["usually",126,19],["name",128,2],["son",130,5],["too",149,37],["later",156,35]]},
{"f":"Little","c":"Movieclips","id":"Z0sFhnkRCsQ","a":22,"b":97,"w":[["Mr.",25,2],["teacher",28,14],["student",32,14],["girl",37,7],["hair",47,6],["cancel",49,32],["young",51,7],["ticket",59,26],["bike",76,25],["read",85,14],["boy",86,7],["meet",87,1],["always",89,19]]},
{"f":"Peppa Pig","c":"Peppa's Best Bites","id":"y7gwGO3wzYQ","a":143,"b":203,"w":[["finished",165,35],["tomorrow",166,19],["Mr.",168,2],["exciting",179,17],["eyes",183,6],["sleep",185,16],["morning",187,15],["almost",199,15]]},
{"f":"Stuart Little","c":"Movieclips","id":"sPHeq8OM-dU","a":58,"b":133,"w":[["cat",64,5],["cup",66,8],["listen",100,14],["run",109,37],["city",116,1],["goodbye",130,3],["son",131,5]]},
{"f":"Shrek 2","c":"Movieclips","id":"rmpFmJfEZXs","a":32,"b":92,"w":[["better",33,31],["always",35,19],["thanks",38,35],["waiter",61,11],["boy",63,7],["sorry",70,1],["Mr.",71,2],["Mrs.",71,2],["soup",71,9]]},
{"f":"Nanny McPhee","c":"Universal Pictures","id":"RUKc3NxdW3w","a":140,"b":200,"w":[["children",143,5],["get up",165,16],["exactly",168,15],["get dressed",169,16],["dress",169,29],["question",173,14],["Mr.",190,2]]},
{"f":"Cheaper by the Dozen 2","c":"Movieclips","id":"FccBG82Ocds","a":23,"b":83,"w":[["started",27,35],["until",36,24],["eyes",40,6],["car",63,25],["wife",65,5],["tea",71,8],["tennis",76,37]]},
{"f":"Catch Me If You Can","c":"Movieclips","id":"Zb8exHKOaK0","a":12,"b":102,"w":[["wanted",15,34],["always",23,19],["family",26,5],["wear",31,29],["leave",49,3],["weekend",52,16],["hotel",63,23],["door",64,12],["sorry",70,1],["listen",74,14],["wallet",92,28]]},
{"f":"Kramer vs. Kramer","c":"Movieclips","id":"Cw1YwZlfijg","a":0,"b":120,"w":[["breakfast",2,9],["coffee",10,8],["egg",12,9],["milk",16,8],["watch",27,14],["hair",55,6],["too",60,37],["hot",67,36],["bread",81,9],["always",90,19],["restaurant",114,11]]}],
2:[
{"f":"Marley & Me","c":"Movieclips","id":"w9sO9o8LNvQ","a":8,"b":128,"w":[["wrote",12,9],["bought",21,5],["hope",24,22],["got",27,8],["teenager",44,38],["kitchen",53,32],["invite",80,26],["visit",81,1],["drove",89,9],["airport",90,1],["bathroom",95,14],["dark",97,33],["table",123,17]]},
{"f":"Diary of a Wimpy Kid","c":"Movieclips","id":"wW0L86VZScs","a":0,"b":75,"w":[["responsibility",6,8],["build",11,34],["weights",13,28],["equipment",16,31],["train",17,7],["shape",22,29],["gain",48,29],["join",50,31],["class",51,31],["all right",61,18]]},
{"f":"Kramer vs. Kramer","c":"Movieclips","id":"Cw1YwZlfijg","a":29,"b":134,"w":[["best",32,16],["got",35,8],["often",36,2],["all right",40,18],["bring",57,11],["cook",60,19],["pan",64,19],["fast",75,18],["forget",96,11],["important",97,29],["fun",101,13],["kitchen",104,32],["taste",106,21],["world",115,6],["remember",130,11]]},
{"f":"Home Alone","c":"Movieclips","id":"_qu4ZBCU6Fc","a":0,"b":60,"w":[["glad",3,35],["news",4,26],["happy",19,16],["song",26,25],["enjoy",41,16],["toothbrush",47,12],["find",47,23],["shape",55,29]]},
{"f":"Shrek","c":"Movieclips","id":"em9lziI07M4","a":0,"b":75,"w":[["world",3,6],["finger",12,22],["fun",24,13],["game",41,27],["paid",46,9],["break",53,23],["bored",72,25]]},
{"f":"Encanto","c":"Disney","id":"Yp5nPGWWMh4","a":12,"b":117,"w":[["tonight",14,1],["find",16,23],["myself",22,34],["floor",33,33],["got",39,8],["generation",40,39],["welcome",64,35],["remember",81,11],["all right",82,18],["future",102,39],["recipe",114,21]]},
{"f":"Madagascar","c":"Movieclips","id":"ApuFuuCJc3s","a":50,"b":125,"w":[["world",53,6],["place",71,33],["chips",84,21],["happen",88,23],["run",93,2],["hungry",107,19],["hate",111,25],["got",122,8]]},
{"f":"Mr. Bean","c":"Mr Bean","id":"BTlLoWdcvg8","a":459,"b":564,"w":[["all right",463,18],["doctor",463,22],["seat",471,3],["beautiful",500,27],["event",525,38],["join",528,31],["request",540,31],["arrive",555,2],["staff",558,15],["member",558,31]]},
{"f":"Zootopia","c":"Disney","id":"Vsjghjdt7GY","a":10,"b":70,"w":[["life",13,39],["tomorrow",27,1],["worst",32,16],["remember",38,11],["happen",39,23],["just in case",47,13],["safe",54,13]]},
{"f":"Catch Me If You Can","c":"Movieclips","id":"Zb8exHKOaK0","a":0,"b":60,"w":[["happen",17,23],["early",28,4],["wedding",32,38],["maybe",34,13],["all right",41,18]]},
{"f":"Cars","c":"Disney Jr.","id":"fdGWRq1dVBA","a":592,"b":652,"w":[["idea",598,29],["better",629,22],["bought",637,5],["offer",642,31],["train",644,7],["lose",647,23],["got",648,8],["hope",648,22]]},
{"f":"Encanto","c":"Disney","id":"tQwVKr8rCYw","a":47,"b":137,"w":[["break",52,23],["carry",95,15],["hurt",103,22],["weight",124,29],["simple",135,39]]}],
3:[
{"f":"Shrek 2","c":"Movieclips","id":"vaJ2yQC_ktY","a":181,"b":241,"w":[["appointment",213,23],["club",232,38],["join",232,38],["until",235,4],["save",235,35],["sorry",237,3],["position",238,4]]},
{"f":"Marley & Me","c":"Movieclips","id":"w9sO9o8LNvQ","a":8,"b":128,"w":[["park",19,8],["introduce",41,1],["clean",48,23],["overcooked",54,14],["visit",81,6],["volunteer",99,36],["flat",114,27],["celebrate",120,6]]},
{"f":"Cars","c":"Disney Jr.","id":"Z99mQ5jnjsk","a":12,"b":87,"w":[["engine",17,27],["month",30,2],["tow",30,27],["proud",56,3],["welcome",66,6],["congratulations",71,3],["somewhere",77,12],["tire",83,27]]},
{"f":"Peppa Pig","c":"Peppa Pig's Pretend Play","id":"83r-mGoogxY","a":243,"b":299,"w":[["tent",244,11],["gone",246,2],["safe",266,11],["expert",269,39],["camping",273,11]]},
{"f":"Encanto","c":"Disney","id":"Yp5nPGWWMh4","a":0,"b":120,"w":[["amazing",24,28],["design",43,9],["welcome",64,6],["relax",83,11],["weather",93,37]]},
{"f":"Mr. Bean","c":"Mr Bean","id":"BTlLoWdcvg8","a":521,"b":581,"w":[["event",525,5],["join",528,38],["generous",553,15],["member",558,38],["available",566,32],["stage",569,32]]},
{"f":"Nanny McPhee","c":"Family Movie Picks","id":"VxGT1nIbhX4","a":0,"b":60,"w":[["satisfied",1,14],["month",5,2],["choose",27,16],["prepare",32,6],["view",36,12],["decide",49,7]]},
{"f":"Cloudy with a Chance of Meatballs","c":"Movieclips","id":"uuWIaDATbnE","a":0,"b":60,"w":[["news",34,3],["weather",34,37],["taken",36,1],["island",51,8],["cruise",52,8],["everywhere",53,12]]},
{"f":"Cheaper by the Dozen","c":"Rotten Tomatoes","id":"2LwjwECAGhw","a":32,"b":107,"w":[["aisle",43,16],["clean",43,23],["seen",49,1],["sorry",51,3],["report",66,36],["salary",98,2]]}]};
const unitOf=(l,n)=>byId(l+'-'+n), meanOf=(u,w)=>one(u).words.find(x=>x[0]===w)?.[1]||'';
const sceneBy=k=>{const m=/^s(\d):(\d+)$/.exec(k||''),c=m&&FSC[m[1]]?.[m[2]];return c?{...c,k,l:+m[1]}:null};
const scenesIn=l=>FSC[l].map((_,i)=>sceneBy(`s${l}:${i}`));
// ---- Play all: the clips of a unit (u1-5) or of a level (l1), one after another ----
// Film practice in a review unit: three clips from each of its units. After each clip the film stops, and the student says the sentence.
const filmPick=u=>inRev(u).flatMap(x=>{const L=clipsIn(x),o=[];for(const f of[0,.4,.8]){const c=L.slice(Math.floor(L.length*f)).find(c=>!o.includes(c)&&!o.some(y=>y.f===c.f))||L.find(c=>!o.includes(c));if(c)o.push(c)}return o});
const talkSec=c=>c.b-c.a+2.5,filmSec=u=>filmPick(u).reduce((n,c)=>n+c.b-c.a+talkSec(c)+1.6,0);
const filmCard=u=>{if(!u.rev||u.l!==3&&u.id[0]!=='3')return'';const L=filmPick(u);return `<button class="rvc" id="flc" data-a="scene" data-v="p${u.id}"><span class="th cl"><img src="https://i.ytimg.com/vi/${L[0].id}/mqdefault.jpg" alt=""><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#fff"/><path d="M19 14.5V33.5L35 24Z" fill="var(--n)"/></svg><em>${Math.round(filmSec(u)/60)} min</em></span><span><b>Film practice: watch and say</b><small>${L.length} short clips from real films, with words from units ${u.n-9} to ${u.n-1}. The film stops after each clip, and you say it.</small></span></button>`};
let turnT=0;const turnOff=()=>{clearInterval(turnT);turnT=0;if(EAR.on)EAR.stop();const e=$('#ftn');if(e){e.className='ftn';e.innerHTML='<span>Listen to the clip.</span>'}};
const turnNow=()=>{YTP.hold();clearInterval(turnT);const k=S.sc.k,i=S.sc.i,c=listOf(k)[i],ms=talkSec(c)*1000,t0=Date.now();let msg='Say what you heard.',ear=!!S.fmic&&EAR.has,extra=0;
 const show=()=>{const e=$('#ftn');if(!e)return;const h=`<b>Your turn</b><span>${esc(msg)}</span><i><u></u></i>`;if(e.dataset.h!==h||!e.classList.contains('on')){e.dataset.h=h;e.className='ftn on';e.innerHTML=h}e.querySelector('u').style.width=Math.max(0,100-(Date.now()-t0)/(ms+extra)*100)+'%'};
 if(ear)EAR.hear(c.w,ms-300,null,(j,err)=>{ear=false;if(S.sc?.i!==i||!turnT)return;extra=1500;msg=err?EAR.why(err):j.all?`Good. I heard “${c.w}”.`:`I did not hear “${c.w}”. Say it with me next time.`});
 show();fullWord('Your turn');turnT=setInterval(()=>{if(S.view!=='scene'||S.sc.k!==k||S.sc.i!==i)return turnOff();show();if(Date.now()-t0>ms+extra&&!ear){turnOff();fstep(1)}},80)};
const afterClip=()=>S.sc.k[0]==='p'?turnNow():fstep(1);
const listOf=k=>k[0]==='p'?filmPick(byId(k.slice(1))):k[0]==='u'?clipsOf(byId(k.slice(1))):ALL[k[1]].filter(u=>!u.rev).flatMap(clipsIn);
const openSc=(k,back)=>{const s=sceneBy(k),L=s?null:/^([up]\d-\d+|l\d)$/.test(k||'')&&listOf(k);if(!s&&!L?.length)return false;
 const l=s?s.l:+k[1];setLv(l);TV.stop();S.view='scene';S.ycap=S.ysl=false;S.nv=null;S.sc={k,i:0,from:back?S.sc?.from||'tv':S.view0||'tv'};
 if(!s){S.sc.i=k[0]==='u'?0:Math.min(S.pall?.[k[0]==='l'?l:k]||0,L.length-1)}
 YTP.open(s||L[S.sc.i],s?null:afterClip);return true};
const fstep=(d,to)=>{if(S.view!=='scene')return;turnOff();const L=listOf(S.sc.k),i=to??S.sc.i+d;if(i<0)return;if(i>=L.length){S.sc.i=0;keepAt();YTP.open(L[0],afterClip);toast(S.sc.k[0]==='p'?'Great work! That was the last clip.':'That was the last clip.');render();return}S.sc.i=i;keepAt();YTP.next(L[i]);render();fullSync()};
const keepAt=()=>{const k=S.sc.k;if(k[0]!=='u'&&k[0]!=='s'){(S.pall??={})[k[0]==='l'?k[1]:k]=S.sc.i;save()}};
const ppb=()=>`<button class="go" id="ypz" data-a="yflip">${YTP.on?'Pause':'Play'}</button>`;
YTP.onplay=v=>document.querySelectorAll('#ypz,.ybar .bpz').forEach(b=>b.textContent=v?'Pause':'Play');
const scenev=()=>{const k=S.sc.k,s=sceneBy(k),tail=`<button id="ysl" data-a="yslow" aria-pressed="${!!S.ysl}">Slowly</button><button id="yc" data-a="ycap" aria-pressed="${!!S.ycap}">Captions</button>${fullBtn()}`;
 const back=k[0]==='p'?crumb('unit',fullName(byId(k.slice(1))),k.slice(1)):S.sc.from==='unit'?crumb('totv','Bill TV'):crumb('shelf','Bill TV');
 if(s)return `<main class="wrap page wp">${back}<div class="tvg"><div><div id="ytslot"></div><p class="wcp"></p>${skBar()}<div class="row btns">${ppb()}${tail}</div></div><div><h1>${esc(s.f)}</h1><p class="m">Listen for these words. Tap a word to go to that moment.</p><ul class="sw3">${s.w.map(([w,t,n],i)=>`<li><button id="sw${i}" data-a="yat" data-v="${t}"><b>${esc(w)}</b><small>${esc(meanOf(unitOf(s.l,n),w))}</small></button></li>`).join('')}</ul><p class="m">Played by YouTube from the ${esc(s.c)} channel.</p></div></div></main>`;
 const L=listOf(k),c=L[S.sc.i];
 return `<main class="wrap page wp">${back}<div class="tvg"><div><div id="ytslot"></div>${k[0]==='p'?'<div id="ftn" class="ftn" role="status"><span>Listen to the clip.</span></div>':''}<p class="wcp"></p>${skBar()}<div class="row btns">${ppb()}<button id="yb" data-a="ystep" data-v="-1" ${S.sc.i?'':'disabled'}>Back</button><button id="yn" data-a="ystep" data-v="1">Next</button>${tail}</div></div><div><p class="m">Clip ${S.sc.i+1} of ${L.length}</p><h1>${esc(c.w)}</h1><p>${esc(meanOf(c.u,c.w))}</p><p class="m">${esc(c.f)}. Played by YouTube from the ${esc(c.c)} channel.</p>${k[0]==='p'&&EAR.has?`<button id="fmc" data-a="fmic" aria-pressed="${!!S.fmic}">${S.fmic?'My voice is checked':'Check my voice'}</button>`:''}${k[0]==='l'?`<label class="jmp" for="yu">Start from<select id="yu">${ALL[k[1]].filter(u=>!u.rev&&clipsIn(u).length).map(u=>`<option value="${u.id}" ${u.id===c.u.id?'selected':''}>${fullName(u)}</option>`).join('')}</select></label>`:''}</div></div></main>`};
// The word being said lights up in the list.
// Under the film: the lesson word lights up, with its meaning, while it is being said.
const wcap=(w,m)=>document.querySelectorAll('.wcp').forEach(e=>{const k=w||'';if(e.dataset.w===k&&e.firstChild)return;e.dataset.w=k;e.innerHTML=k?`<mark>${esc(k)}</mark><span>${esc(m||'')}</span>`:'<span>The new word lights up here.</span>'});
setInterval(()=>{if(S.view==='clip'){const c=clipBy(S.w);if(c)wcap(YTP.on?c.w:'',meanOf(c.u,c.w))}else if(S.view==='scene'&&!sceneBy(S.sc.k)){const c=listOf(S.sc.k)[S.sc.i];if(c)wcap(YTP.on?c.w:'',meanOf(c.u,c.w))}},200);
setInterval(()=>{const s=S.view==='scene'&&sceneBy(S.sc.k);if(!s)return;const t=YTP.now();if(t<0){if(!$('.wcp')?.dataset.w)wcap();return}let on=-1;s.w.forEach(([,x],i)=>{if(t>=x-.6&&t<x+3.4)on=i});fullWord(s.w[on]?.[0]||'');wcap(s.w[on]?.[0],on<0?'':meanOf(unitOf(s.l,s.w[on][2]),s.w[on][0]));document.querySelectorAll('.sw3 button').forEach((b,i)=>{b.classList.toggle('on',i===on);if(t>=s.w[i][1]-.6)b.classList.add('ok')})},300);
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

// ---- full screen: the player on top, a thin bar with the word and the buttons under it ----
const fullBtn=()=>`<button id="yfs" data-a="yfull">Full screen</button>`;
const fullWord=t=>{const b=$('.ybar b');if(b&&b.textContent!==t)b.textContent=t};
const isFull=()=>{const h=$('.yth');return !!h&&(document.fullscreenElement===h||h.classList.contains('big'))};
const fullOff=()=>{$('.yth')?.classList.remove('big');document.documentElement.classList.remove('nosc');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});try{screen.orientation?.unlock?.()}catch{}YTP.place()};
const fullOn=()=>{const h=$('.yth');if(!h)return toast('The clip is still loading.');const list=S.view==='scene'&&!sceneBy(S.sc.k);h.querySelector('.bnx').hidden=!list;fullSync();
 const css=()=>{h.classList.add('big');document.documentElement.classList.add('nosc')},f=h.requestFullscreen||h.webkitRequestFullscreen;
 if(!f)return css();Promise.resolve(f.call(h)).then(()=>screen.orientation?.lock?.('landscape')?.catch?.(()=>{}),css)};
const fullSync=()=>{if(S.view==='clip')fullWord(clipBy(S.w)?.w||'');else if(S.view==='scene'&&!sceneBy(S.sc.k))fullWord(listOf(S.sc.k)[S.sc.i]?.w||'')};
const fullBar=()=>{const d=document.createElement('div');d.className='ybar';d.innerHTML=skBar()+'<b></b><button class="bpz">Pause</button><button class="bnx" hidden>Next</button><button class="bex">Exit</button>';d.querySelector('.bpz').onclick=()=>YTP.flip();d.querySelector('.bnx').onclick=()=>fstep(1);d.querySelector('.bex').onclick=fullOff;return d};
addEventListener('keydown',e=>{if(e.key==='Escape'&&isFull())fullOff()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&$('.yth'))fullOff()});

Object.assign(A,{
 yfull(){fullOn();return 1},
 scene(k){S.view0=S.view==='unit'?'unit':'tv';if(!openSc(k))return 1;scrollTo(0,0)},
 yflip(){YTP.flip();return 1},yslow(){S.ysl=YTP.slow()},yat(t){YTP.at(+t-1.5);return 1},ystep(d){fstep(+d);return 1},
 allw(){openWv();wvLoad(wvNow(),1);scrollTo(0,0)},wvgo(id){wvLoad(byId(id),1);if(innerWidth<861)scrollTo({top:0,behavior:'smooth'})},
 wq(v){S.wq=+v;const on=TV.on;wvLoad(wvNow(),on)},allsc(){S.allsc=1}});
