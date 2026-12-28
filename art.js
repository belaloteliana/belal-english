// Sylvia's drawings. Colours come from style.css, so one change there recolours everything.
const NAVY='var(--n)',RED='var(--r)',STONE='var(--s)',RULE='var(--h)';
const TEAMC=i=>['var(--t1)','var(--t2)','var(--t3)','var(--t4)','var(--t5)','var(--t6)'][i%6];
const chev=(c='currentColor',back)=>`<svg viewBox="0 0 24 24" class="chev" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${back?'<path d="M20 12H4M11 5L4 12L11 19"/>':'<path d="M4 12H20M13 5L20 12L13 19"/>'}</svg>`;
const down='<svg viewBox="0 0 24 24" class="down" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9L12 16L19 9"/></svg>';
const mark=()=>`<div class="mk" aria-hidden="true">“</div>`;
const people=c=>`<svg viewBox="0 0 48 34" aria-hidden="true" fill="${c}"><circle cx="24" cy="8" r="7"/><path d="M11 34C11 22 16 17 24 17S37 22 37 34Z"/><circle cx="8" cy="13" r="5"/><path d="M0 34C0 25 3 20 9 20Q8 26 8 34ZM48 34C48 25 45 20 39 20Q40 26 40 34Z"/><circle cx="40" cy="13" r="5"/></svg>`;
// ---- one small drawing per game, 160 by 104 ----
const ICON=(()=>{const P='var(--n)',C='var(--r)',W='#fff',M='var(--m2)';
const n=k=>[...Array(k).keys()],m=(k,f)=>n(k).map(f).join('');
const r=(x,y,w,h,f=W,q=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const t=(x,y,s,z,f=P,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" fill="${f}" style="font-family:var(--d);font-weight:600">${s}</text>`;
const c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const p=(d,s=P,w=4,f='none')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const man=(x,y,f)=>c(x,y,7,f)+`<path d="M${x-12} ${y+27}C${x-12} ${y+14} ${x-7} ${y+10} ${x} ${y+10}S${x+12} ${y+14} ${x+12} ${y+27}Z" fill="${f}"/>`;
return{
live:r(34,20,92,20,P)+[W,W,C,W].map((f,i)=>r(34+i%2*48,46+(i>>1)*20,44,16,f)).join(''),
tf:r(30,28,46,48,P,6)+r(84,28,46,48,W,6)+p('M42 53L50 61L64 44',W,5)+p('M97 43L117 62M117 43L97 62',C,5),
cloud:t(72,60,'go',46)+t(118,40,'see',22,C)+t(116,74,'fly',26,W)+t(44,84,'eat',20,C),
type:r(28,34,104,36,W,5)+t(38,60,'wor',24,P,'start')+r(82,41,4,22,C,1),
tug:p('M24 52H136',P,5)+r(78,30,4,44,W,1)+`<path d="M92 40L110 52L92 64Z" fill="${C}"/>`+c(34,52,9,P)+c(126,52,9,W),
vote:[70,42,90].map((w,i)=>r(34,24+i*21,w,15,[P,W,C][i])).join(''),
pairs:r(34,24,42,56,P,5)+r(84,24,42,56,W,5)+t(55,61,'A',26,W)+t(105,60,'a',26,C),
bingo:m(9,i=>r(44+i%3*25,17+(i/3|0)*25,21,21,i%4==0?C:i==2?P:W)),
cross:m(5,i=>r(34+i*19,42,17,17,i==2?C:W))+[4,23,61,80].map(y=>r(72,y,17,17,P)).join(''),
search:m(20,i=>t(44+i%5*18,28+(i/5|0)*20,'SGROAWEKDTLPLANESOIT'[i],14,P)).replace(/^/,r(35,54+0,90,18,C,9)),
guess:[0,1,2,3].map(i=>`<path d="M${46+i*23} 24q7 9 0 14q-7-5 0-14Z" fill="${i<3?C:'none'}"/>`+r(40+i*23,44,12,36,i<3?P:W,2)).join(''),
odd:c(48,38,14,P)+c(84,38,14,P)+c(48,72,14,P)+r(71,59,27,27,C,4)+c(120,38,14,P)+c(120,72,14,P),
board:m(12,i=>r(26+i%4*28,22+(i/4|0)*22,24,18,i==6?C:i<4?P:W)),
snakes:p('M44 84L58 22M64 84L78 22M48 68H68M52 52H71M55 36H75')+p('M122 26C92 26 92 48 110 52S126 78 98 82',C,8)+c(122,26,7,C),
climb:m(5,i=>r(26+i*22,72-i*12,20,14+i*12,i==3?C:i<3?P:W)),
lucky:[W,P,W,W,C,W].map((f,i)=>c(50+i%3*30,38+(i/3|0)*31,13,f)+t(50+i%3*30,43+(i/3|0)*31,i+1,14,f==P?W:P)).join(''),
tower:m(4,i=>r(42,72-i*17,32,14,P,2))+m(2,i=>r(86,72-i*17,32,14,C,2))+m(2,i=>r(86,38-i*17,32,14,W,2)),
map:[[56,34,P],[86,34,W],[41,60,P],[71,60,C],[101,60,W],[116,34,W]].map(([x,y,f])=>`<path d="M${x} ${y-16}l14 8v16l-14 8l-14-8v-16Z" fill="${f}"/>`).join(''),
order:r(22,26,34,20,P)+r(60,26,46,20,P)+r(110,26,28,20,C)+p('M22 58H138',P,2.5)+r(40,66,38,20,W)+r(82,66,30,20,W),
gap:p('M28 36H132M28 58H60M108 58H132M28 80H96',P,5)+r(68,49,32,17,C),
mistake:p('M28 42H62M100 42H132M28 66H110',P,5)+p('M70 40q4-6 8 0t8 0t8 0',C,4)+p('M70 28L92 28',C,0.1),
story:m(3,i=>c(38,28+i*24,9,i==1?C:P)+t(38,33+i*24,i+1,13,i==1?P:W)+r(56,22+i*24,[70,54,64][i],12,W)),
chat:r(26,20,72,26,W,10)+r(62,56,72,28,P,10)+c(84,70,3.5,C)+c(98,70,3.5,C)+c(112,70,3.5,C),
sort:r(28,60,44,26,P,4)+r(88,60,44,26,W,4)+r(42,24,24,16,C)+p('M54 46V52',P,3)+r(98,36,24,14,P),
taboo:r(50,14,60,76,W,6)+r(58,22,44,16,P)+m(3,i=>p(`M64 ${52+i*13}H96`,C,4)),
hidden:m(12,i=>i==5||i==6?'':r(36+i%4*22,20+(i/4|0)*22,20,20,P,2))+r(58,42,42,20,W,2)+c(79,52,7,C),
truths:[P,P,C].map((f,i)=>r(28+i*36,30,32,44,f,5)+t(44+i*36,60,i+1,22,f==P?W:P)).join(''),
roll:`<rect x="38" y="30" width="44" height="44" rx="8" fill="${P}"/>`+c(50,42,4,W)+c(70,62,4,W)+c(60,52,4,C)+p('M98 40q8 12 0 24M110 32q14 20 0 40',P,4),
who:c(80,46,28,P)+t(80,59,'?',38,C)+p('M66 86H94',P,5),
listen:p('M60 42H46V62H60L78 76V28Z',P,3,P)+p('M92 40q8 12 0 24',C,5)+p('M106 30q16 22 0 44',C,5),
flee:m(5,i=>`<path d="M${24+i*23} 82V40a9.5 9.5 0 0 1 19 0V82Z" fill="${i<2?P:i==4?C:W}"/>`),
code:r(36,24,88,56,P,6)+[0,1,2,3].map(i=>r(44+i*19,38,15,28,i<2?W:M,2)+(i<2?t(51.5+i*19,58,[7,2][i],17):'')).join(''),
clues:c(72,46,24,W)+p('M72 22a24 24 0 1 0 .1 0M90 64L112 84',P,6)+t(72,56,'a',30,C),
sprint:c(80,56,30,W)+p('M80 26a30 30 0 1 0 .1 0M72 14H88M80 14V24',P,5)+p('M80 56L94 42',C,5),
wheel:m(8,i=>{const a=i*Math.PI/4,b=a+Math.PI/4,q=x=>(80+36*Math.sin(x)).toFixed(1)+' '+(54-36*Math.cos(x)).toFixed(1);return `<path d="M80 54L${q(a)}A36 36 0 0 1 ${q(b)}Z" fill="${[P,W,C,W][i%4]}"/>`})+c(80,54,8,W),
bet:c(58,60,20,P)+c(58,54,20,W)+c(100,60,20,P)+c(100,54,20,C)+c(100,42,20,P)+c(100,36,20,C)+t(100,43,'?',20,P)}})();
const icon=k=>`<span class="ic"><svg viewBox="0 0 160 104" aria-hidden="true">${ICON[k]}</svg></span>`;
