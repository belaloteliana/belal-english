// The Words tab: every word of the unit, its meaning, and a picture that explains it.
const PICI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18L10.5 13L14 16L17 13.5L21 17"/></svg>';
// Finds the unit and place a word came from, so review units use the same pictures.
const wsrc=(u,i)=>{const w=u.words[i];for(const x of u.rev?inRev(u):[u]){const n=x.words.indexOf(w);if(n>=0)return[x.id,n,w]}return[u.id,-1,w]};
const wpic=(u,i)=>{const[k,n]=wsrc(u,i),s=typeof WPH==='undefined'?null:WPH[k]?.[n],d=typeof WPIC==='undefined'?-1:WPIC[k]?.[n]??-1;return s?{img:s[1]?`img/w/${k}-${n}.webp`:'',s:s[0],d}:d>=0?{d}:null};
const wordsTab=u=>{if(typeof WPIC==='undefined'&&u.words.some((_,i)=>!wpic(u,i)?.img))wart().then(()=>typeof WPIC!=='undefined'&&S.view==='unit'&&S.tab==='words'&&!S.menu&&render());return `<dl class="wl wp1">${u.words.map(([w,m],i)=>`<div><dt><button id="w-${i}" data-a="hear" data-v="${i}" aria-label="Hear ${esc(w)}">${esc(w)}</button></dt><dd>${esc(m)}</dd>${wpic(u,i)?`<button class="wpb" id="wp-${i}" data-a="wpic" data-v="${i}" aria-label="Picture for ${esc(w)}">${PICI}</button>`:''}</div>`).join('')}</dl>`};
const WD=(()=>{const d=document.createElement('dialog');d.id='wpd';d.setAttribute('aria-labelledby','wpt');let u,i;
 const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 5L19 19M19 5L5 19"/></svg>',A='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5L16 12L9 19"/></svg>';
 const list=()=>u.words.map((_,k)=>k).filter(k=>wpic(u,k));
 // Marks the word in its sentence, also when it has an ending: "store" in "stored".
 const mark=(s,w)=>{const e=esc(s),t=esc(w).replace(/^to /,''),p=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),r=t.length>4?p(t.replace(/(e|y)$/,''))+'[a-z]*':p(t)+'(?:s|es|ed|ing)?';return e.replace(new RegExp('\\b('+r+')(?![a-z])','i'),'<mark>$1</mark>')};
 const draw=()=>{const[w,m]=u.words[i],p=wpic(u,i),L=list();d.innerHTML=`<button class="wx" data-k="x" aria-label="Close">${X}</button><div class="wim">${p.d>=0?`<svg viewBox="0 0 32 32" aria-hidden="true">${WART[p.d]}</svg>`:''}${p.img?`<img src="${p.img}" alt="${esc(p.s)}" onerror="this.remove()">`:''}</div><div class="wbd"><h2 id="wpt">${esc(w)}</h2><p>${esc(m)}</p>${p.s?`<p class="eg">${mark(p.s,w)}</p>`:''}<div class="wnv"><button data-k="h">Listen</button><em>${L.indexOf(i)+1} of ${L.length}</em><button class="pv" data-k="-1" aria-label="Word before">${A}</button><button data-k="1" aria-label="Next word">${A}</button></div></div>`;d.scrollTop=0;if(p.img)d.querySelector('.wim svg')?.setAttribute('hidden','')};
 const talk=()=>say(u.words[i][0]+(wpic(u,i).s?'. '+wpic(u,i).s:''));
 const go=k=>{const L=list();i=L[(L.indexOf(i)+k+L.length)%L.length];draw();d.querySelector(`[data-k="${k}"]`).focus()};
 d.addEventListener('click',e=>{if(e.target===d)return d.close();const k=e.target.closest('[data-k]')?.dataset.k;if(k==='x')d.close();else if(k==='h')talk();else if(k)go(+k)});
 d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
 d.addEventListener('close',()=>{window.speechSynthesis?.cancel();$('#wp-'+i)?.focus()});addEventListener('popstate',()=>d.open&&d.close());
 return{open(n){u=U();i=+n;if(!d.isConnected)document.body.append(d);draw();d.showModal();talk()}}})();
Object.assign(A,{wpic(v){WD.open(v);return 1}});
