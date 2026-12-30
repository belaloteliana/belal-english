// The voice of Bill: every word and sentence is recorded, so it sounds the same on a phone and on a computer.
// Text that has no recording, such as a sentence somebody adds, is read by the device.
// Voices: a and c are women, b and d are men. They follow the four people in tv.js.
const VC=(()=>{
const key=t=>String(t).replace(/[’‘]/g,"'").replace(/["“”*]/g,'').replace(/\s+/g,' ').trim().replace(/\.$/,'').toLowerCase();
const hash=t=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36).slice(-7).padStart(7,'0')};
let M;const map=()=>{if(M)return M;M=new Map;const s=typeof VOD==='undefined'?'':VOD;for(let i=0;i<s.length;i+=10){const h=s.substr(i,7),o=M.get(h)||{};o[s[i+7]]=parseInt(s.substr(i+8,2),36)/20;M.set(h,o)}return M};
const LIKE={a:'acbd',b:'bdac',c:'cabd',d:'dbac'};
const one=(t,v)=>{const h=hash(key(t)),o=map().get(h);if(!o)return null;const w=[...LIKE[v]].find(x=>o[x]);return{u:`voice/s/${h}${w}.mp3`,d:o[w]}};
// A card says the word and then its sentence: two recordings, one after the other.
const get=(t,v='a')=>{t=String(t);let c=one(t,v);if(c)return{l:[c],d:c.d};for(const m of t.matchAll(/[.?!]\s+/g)){const a=one(t.slice(0,m.index+1),v),b=a&&one(t.slice(m.index+m[0].length),v);if(b)return{l:[a,b],d:a.d+b.d+.25}}return null};
// An iPhone on silent mutes page sounds unless the page says that it plays media. While the microphone is open, the phone decides.
let open=0;const loud=()=>{const a=navigator.audioSession;try{if(a&&!open&&a.type!=='playback')a.type='playback'}catch{}},mic=on=>{open=on?1:0;try{if(navigator.audioSession&&on)navigator.audioSession.type='auto'}catch{}};
{const R=window.SpeechRecognition||window.webkitSpeechRecognition,s=R?.prototype.start;if(s)R.prototype.start=function(){mic(1);this.addEventListener('end',()=>mic(0),{once:true});try{return s.call(this)}catch(e){mic(0);throw e}}}
const au=new Audio();au.preload='auto';let tok=0,tm;
// A phone lets a sound start by itself only after the first touch has played something, so the first touch plays silence.
const ALL_=[au],warm=a=>{ALL_.push(a);return a},SIL='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
document.addEventListener('click',()=>{for(const a of ALL_)if(a.paused&&!a.getAttribute('src')){a.src=SIL;a.play().catch(()=>{})}},{capture:true,once:true});
const stop=()=>{tok++;clearTimeout(tm);au.onended=au.onerror=au.onplaying=null;if(!au.paused)au.pause()};
const play=(c,r=1,o={})=>{stop();loud();const k=tok;let n=0,on=0,dead=0;const fail=e=>{if(k!==tok||dead)return;dead=1;stop();e?.name==='NotAllowedError'&&o.block?o.block():o.fail?.()};
 const go=()=>{au.src=c.l[n].u;au.defaultPlaybackRate=au.playbackRate=r;au.play().catch(e=>e.name!=='AbortError'&&fail(e))};
 au.onplaying=()=>{if(k===tok&&!on){on=1;S.novoice=false;o.start?.()}};au.onerror=()=>fail();
 au.onended=()=>{if(k!==tok)return;if(++n<c.l.length)tm=setTimeout(()=>k===tok&&go(),250);else{stop();o.then?.()}};go()};
return{key,hash,get,play,stop,loud,mic,warm}})();
