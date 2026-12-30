// Every sound is made in the browser, so nothing has to load. sfx(name) plays one.
let ac,out,heard=0;
const sfx=(()=>{
 const note=(f,at=0,d=.25,v=.2,type='sine',to)=>{const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)};
 const bell=(f,at=0,d=.5,v=.2)=>{note(f,at,d,v);note(f*2,at,d*.6,v*.35);note(f*3.01,at,d*.3,v*.12)};
 let hiss;const click=(at=0,d=.04,v=.3,f=1800,to)=>{if(!hiss){hiss=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const a=hiss.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=hiss;b.type='bandpass';b.Q.value=1.2;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(out);s.start(t);s.stop(t+d+.02)};
 const P={
  tap(){note(520,0,.07,.1,'sine',700)},
  pop(){const f=360+Math.random()*180;note(f,0,.075,.26,'sine',f*2.7);click(0,.018,.22,3000)},
  open(){note(440,0,.12,.09);note(660,.06,.16,.09)},
  back(){note(560,0,.1,.08);note(420,.06,.14,.08)},
  flip(){click(0,.12,.35,900,3200)},
  good(){bell(784,0,.35,.16)},
  right(){[659,784,1047].forEach((f,i)=>bell(f,i*.09,.55,.2))},
  wrong(){note(233,0,.24,.2,'triangle',207);note(175,.18,.38,.2,'triangle',147)},
  tick(){click(0,.03,.35,2400);note(1100,0,.05,.05)},
  time(){[0,.2,.4].forEach(t=>bell(587,t,.3,.18))},
  dice(){for(let i=0,t=0;i<7;i++){click(t,.035,.5,1300+Math.random()*1400);t+=.05+Math.random()*.07}note(196,.62,.14,.16,'triangle')},
  wheel(s=2.6){for(let i=0;i<34;i++)click((1-Math.sqrt(1-(i/34)**1.15))*s,.025,.4,2300)},
  gift(){[784,988,1175,1568,1976].forEach((f,i)=>bell(f,i*.07,.5,.13))},
  up(){[392,494,587,784,988].forEach((f,i)=>note(f,i*.08,.2,.16,'triangle'))},
  down(){note(620,0,.75,.18,'triangle',130)},
  end(){bell(523,0,.6,.18);bell(659,.16,.8,.18)},
  lose(){[392,349,311,233].forEach((f,i)=>note(f,i*.18,.34,.2,'triangle'))},
  win(){[523,523,523,698].forEach((f,i)=>bell(f,[0,.12,.24,.36][i],.3,.17));[698,880,1047].forEach(f=>bell(f,.56,1.3,.13));[1397,1760,2093].forEach((f,i)=>bell(f,.8+i*.1,.7,.06))}};
 return(n,x)=>{if(!S.sound)return;heard=1;try{VC.loud();if(!ac){ac=new(window.AudioContext||webkitAudioContext)();out=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=.9;out.connect(g).connect(ac.destination)}if(ac.state!=='running')ac.resume();P[n](x)}catch{}}})();
