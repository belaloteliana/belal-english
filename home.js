// The opening screen. It has two moving designs and shows the other one each time it opens:
// words with weight that can be thrown, and a word that acts out its meaning.
const HM=(()=>{
const el=document.createElement('main');el.className='hm';
const R=(a,b)=>a+Math.random()*(b-a),Q=(s,e=el)=>e.querySelector(s),QA=(s,e=el)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)');
const cta=()=>`<div class="hcta"><button class="ent" id="enter" data-a="levels">Choose a level ${chev()}</button>${canInst()?'<button class="ins" id="ins" data-a="inst">Install Bill on this device</button>':''}</div>`;
const sub='<p class="hsub">English games for your class, unit by unit</p>';
let on=0,cur=null;

// 1. Words with weight.
const S1=(()=>{const W=['abroad','stranger','promotion','deadline','souvenir','luggage','delicious','neighbor','ticket','recycle','polite','journey','budget','applause','hello','grammar','question','answer','listen','repeat','brave','kitchen'],C=['#ff8f66','#fffaf3','#9fd8c6','#ffd166','#ff8f66','#bcd5d4'];let eng,P=[],st=[],raf,tm,drag,late=[];
 const small=()=>innerWidth<640;
 const fit=()=>{if(!eng)return;const M=Matter,B=M.Bodies,o={isStatic:true,friction:.4},r=el.getBoundingClientRect();M.Composite.remove(eng.world,st);st=[B.rectangle(r.width/2,r.height+60,r.width*3,120,o),B.rectangle(-60,r.height/2-800,120,r.height+3000,o),B.rectangle(r.width+60,r.height/2-800,120,r.height+3000,o)];
  const box=(b,t,h,w,c)=>st.push(B.rectangle(b.left-r.left+b.width/2,t-r.top+h/2,w,h,{...o,chamfer:{radius:c}}));
  if(!small()){QA('h1 span').forEach((s,i)=>{const w=s.offsetWidth,h=s.offsetHeight,x=Q('h1').getBoundingClientRect().left+s.offsetLeft,y=Q('h1').getBoundingClientRect().top+s.offsetTop,a=i===1?.2:.17;box({left:x,width:w},y+h*a,h*(.83-a),w*(i?.62:.84),8)});QA('.ent').forEach(s=>{const b=s.getBoundingClientRect();box(b,b.top,b.height,b.width,14)})}
  M.Composite.add(eng.world,st);for(const{b}of P)if(b.position.x>r.width||b.position.y>r.height)M.Body.setPosition(b,{x:R(60,r.width-60),y:-80})};
 const add=(w,i)=>{const f=small()||innerHeight<480?R(15,21):R(20,34),d=document.createElement('div');d.className='pill';d.textContent=w;d.setAttribute('aria-hidden','true');d.style.cssText=`font-size:${f}px;padding:${f*.42}px ${f*.85}px;background:${C[i%C.length]}`;el.append(d);const bw=d.offsetWidth,bh=d.offsetHeight,b=Matter.Bodies.rectangle(R(bw,innerWidth-bw),R(-900,-60),bw,bh,{chamfer:{radius:bh/2-1},restitution:.45,friction:.25,density:.002,angle:R(-.5,.5)});Matter.Composite.add(eng.world,b);const p={d,b,bw,bh};P.push(p);d.onpointerdown=e=>{drag={p,x:e.clientX,y:e.clientY};d.setPointerCapture(e.pointerId)}};
 addEventListener('pointermove',e=>{if(!drag)return;const{b}=drag.p,r=el.getBoundingClientRect(),k=v=>Math.max(-26,Math.min(26,v)),v={x:k(e.clientX-drag.x),y:k(e.clientY-drag.y)};drag.x=e.clientX;drag.y=e.clientY;Matter.Body.setPosition(b,{x:Math.min(r.width-20,Math.max(20,e.clientX)),y:Math.min(r.height-20,e.clientY-r.top)});Matter.Body.setVelocity(b,v);drag.m=1;if(calm.matches)draw()});
 for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{if(drag&&!drag.m&&eng&&!calm.matches){Matter.Body.setVelocity(drag.p.b,{x:R(-6,6),y:-17});const w=drag.p.d.textContent;if(S.sound)say(w)}drag=null});
 const draw=()=>{for(const{d,b,bw,bh}of P)d.style.transform=`translate(${b.position.x-bw/2}px,${b.position.y-bh/2}px) rotate(${b.angle}rad)`};
 let last=0;const loop=t=>{raf=requestAnimationFrame(loop);const n=Math.min(3,Math.max(1,Math.round((t-last)/16.7)));if(t-last<12)return;last=t;for(let i=0;i<n;i++)Matter.Engine.update(eng,1000/60);draw()};
 return{start(){el.className='hm h1';el.innerHTML=`${sub}<h1 aria-label="Bill">${[...'Bill'].map(x=>`<span aria-hidden="true">${x}</span>`).join('')}</h1>${cta()}`;eng=Matter.Engine.create();eng.gravity.y=.9;P=[];st=[];fit();
   const w=W.sort(()=>Math.random()-.5).slice(0,innerHeight<480?12:small()?15:22);if(calm.matches){w.forEach(add);for(let i=0;i<500;i++)Matter.Engine.update(eng,1000/60);draw();return}
   w.forEach((x,i)=>late.push(setTimeout(()=>add(x,i),500+i*130)));late.push(setTimeout(()=>QA('h1 span').forEach(s=>s.style.animation='none'),1500));last=0;raf=requestAnimationFrame(loop);
   tm=setInterval(()=>{if(!P.length||drag||document.hidden)return;const p=P[Math.random()*P.length|0];Matter.Body.setVelocity(p.b,{x:R(-7,7),y:R(-19,-13)});Matter.Body.setAngularVelocity(p.b,R(-.12,.12))},1500)},
  stop(){cancelAnimationFrame(raf);clearInterval(tm);late.forEach(clearTimeout);late=[];P=[];eng=drag=null},fit}})();

// 2. A word that acts out its meaning.
const S2=(()=>{let b,wp;const E='cubic-bezier(.3,1.5,.5,1)',io={duration:900,iterations:Infinity,direction:'alternate',easing:'ease-in-out'};let k=0,tm;
 const A=[['jump','#ff8f66','#10272b',s=>s.map((x,i)=>x.animate([{transform:'translateY(0) scale(1.12,.82)',easing:'cubic-bezier(.2,.8,.4,1)'},{transform:'translateY(-26%) scale(.94,1.08)',offset:.45,easing:'cubic-bezier(.6,0,.8,.3)'},{transform:'translateY(0) scale(1.12,.82)'}],{duration:760,delay:i*110,iterations:Infinity}))],
  ['grow','#2b7a5f','#fff',s=>s.map((x,i)=>{x.style.transformOrigin='50% 82%';return x.animate([{transform:'scale(.12)'},{transform:'scale(.45)',offset:.3},{transform:'scale(.8)',offset:.55},{transform:'scale(1.12)'}],{duration:1900,delay:i*170,fill:'both',easing:E})})],
  ['slip','#ffd166','#10272b',s=>[...s.map((x,i)=>x.animate([{transform:'none'},{transform:'none',offset:.25},{transform:`translate(${20+i*8}%,30%) rotate(${28+i*17}deg)`,offset:.6,easing:'cubic-bezier(.3,1.7,.5,1)'},{transform:`translate(${26+i*9}%,30%) rotate(${76+i*6}deg)`}],{duration:1500,delay:300+(3-i)*90,fill:'both',easing:'ease-in'}))]],
  ['fly','#8fd0dc','#0f3f46',s=>s.map((x,i)=>x.animate([{transform:'translate(-120vw,40%) rotate(-20deg)'},{transform:'translate(0,-6%) rotate(-7deg)',offset:.32},{transform:'translate(2%,8%) rotate(5deg)',offset:.5},{transform:'translate(0,-6%) rotate(-7deg)',offset:.68},{transform:'translate(120vw,-70%) rotate(-24deg)'}],{duration:3900,delay:(2-i)*120,fill:'both',easing:'ease-in-out'}))],
  ['shake','#8e4a86','#fff',s=>s.map((x,i)=>x.animate([{transform:'translate(-4%,2%) rotate(-5deg)'},{transform:'translate(4%,-3%) rotate(5deg)'}],{...io,duration:80+i*13}))],
  ['stretch','#0f3f46','#ff8f66',()=>[b.animate([{transform:'scale(.45,1.05)'},{transform:'scale(1.02,.62)'}],{...io,easing:'cubic-bezier(.6,-.3,.4,1.4)'})]],
  ['hide','#ffb79a','#10272b',s=>s.map((x,i)=>{x.style.clipPath='inset(-10% -10% 8% -10%)';return x.animate([{transform:'translateY(100%)',clipPath:'inset(-10% -10% 96% -10%)'},{transform:'translateY(62%)',clipPath:'inset(-10% -10% 62% -10%)',offset:.4},{transform:'translateY(62%)',clipPath:'inset(-10% -10% 62% -10%)',offset:.6},{transform:'none',clipPath:'inset(-10% -10% -10% -10%)'}],{duration:2300,delay:i*160,fill:'both',easing:E})})]];
 const paint=c=>{el.style.background=document.body.style.background=c};
 const next=(x,y)=>{clearTimeout(tm);const[w,c,i,f]=A[k++%A.length],r=el.getBoundingClientRect();document.body.style.setProperty('--hi',i);if(calm.matches){paint(c);el.style.color=i;b.innerHTML=[...w].map(q=>`<span>${q}</span>`).join('');b.style.fontSize=`min(${Math.min(33,150/w.length)}vw,${innerHeight<480?28:40}vh)`;return}x??=r.width*R(.2,.8);y??=r.height*.35;const d=Math.hypot(r.width,r.height)*2.1;wp.getAnimations().forEach(a=>a.cancel());Object.assign(wp.style,{left:x+'px',top:y+'px',width:d+'px',height:d+'px',background:c});wp.animate([{transform:'translate(-50%,-50%) scale(0)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:750,easing:'cubic-bezier(.6,0,.2,1)',fill:'both'}).onfinish=()=>cur===S2&&on&&paint(c);
  b.getAnimations().forEach(a=>a.cancel());el.style.color=i;b.innerHTML=[...w].map(q=>`<span>${q}</span>`).join('');b.style.fontSize=`min(${Math.min(33,150/w.length)}vw,${innerHeight<480?28:40}vh)`;f([...b.children]);tm=setTimeout(next,3900)};
 return{start(){el.className='hm h2';el.innerHTML=`<div class="wipe"></div><div class="word" aria-hidden="true"><b></b></div><div class="htx"><div><h1>Bill</h1>${sub}</div>${cta()}</div>`;b=Q('.word b');wp=Q('.wipe');next();el.onclick=e=>{if(!e.target.closest('button'))next(e.clientX,e.clientY)}},stop(){clearTimeout(tm);el.onclick=null;el.style.background=el.style.color=document.body.style.background='';document.body.style.removeProperty('--hi')}}})();

addEventListener('resize',()=>on&&cur.fit?.());
// render() rewrites the page, so the moving part is put back in its place instead of starting again.
return{place(){const s=$('#hmslot');if(!s){if(on){on=0;cur.stop();el.remove()}return}
  if(!on){on=1;let k=0;try{k=+localStorage.billHome||0;localStorage.billHome=k?0:1}catch{}cur=k||!window.Matter?S2:S1;s.replaceWith(el);cur.start();document.fonts?.ready.then(()=>on&&cur.fit?.())}else s.replaceWith(el)}}})();
