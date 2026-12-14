// All animations and interactions of the invite (book, petals, scroll, countdown, carousel).
// Runs once in the browser after the page mounts.
export function initInvite() {

/* emblem: gold medallion with Bismillah */
const emb=(m,bg='#fbf3ef')=>`<svg width="${m}" height="${m}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#c9a45c" stroke-width="2"/><circle cx="50" cy="50" r="40" fill="none" stroke="#c9a45c" stroke-width=".8" stroke-dasharray="2 3"/><text x="46" y="60" text-anchor="middle" font-family="Great Vibes,cursive" font-size="29" fill="#c9a45c" stroke="#c9a45c" stroke-width="0.7">HM</text></svg>`;
document.querySelectorAll('.emb').forEach(e=>{e.innerHTML=emb(+e.dataset.m,e.dataset.bg);e.style.display='inline-block'});

/* realistic roses, petals, marigolds: drawn once as images */
const svgURL=s=>'data:image/svg+xml;utf8,'+encodeURIComponent(s);
let _u=0;const uid=()=>'g'+(_u++)+Math.random().toString(36).slice(2,5);
const rnd=(a,b)=>a+Math.random()*(b-a);
/* realistic rose: cupped petals, base-to-rim shading, rolled rims, spiral bud */
const rose=(lt,md,dk)=>{const id=uid();let P='';
 const petal=(a,h,w,cup,op)=>{const hh=h*rnd(.94,1.06),ww=w*rnd(.92,1.08),c=cup;
  const d=`M0 6C${-ww*.9} ${-hh*.15} ${-ww*1.08} ${-hh*.7} ${-ww*.62} ${-hh*.95}C${-ww*.3} ${-hh*1.08} ${-ww*.08} ${-hh*.98} 0 ${-hh*1.0}C${ww*.12} ${-hh*.97} ${ww*.32} ${-hh*1.1} ${ww*.64} ${-hh*.94}C${ww*1.08} ${-hh*.68} ${ww*.9} ${-hh*.14} 0 6Z`;
  const lip=`M${-ww*.62} ${-hh*.95}C${-ww*.3} ${-hh*(1.08-c)} ${ww*.32} ${-hh*(1.1-c)} ${ww*.64} ${-hh*.94}C${ww*.34} ${-hh*(0.98-c*1.6)} ${-ww*.3} ${-hh*(0.97-c*1.6)} ${-ww*.62} ${-hh*.95}Z`;
  return `<g transform="translate(100 100) rotate(${a.toFixed(1)})" opacity="${op}"><path d="${d}" fill="url(#${id}p)" filter="url(#${id}s)"/><path d="${lip}" fill="url(#${id}r)"/><path d="M0 2V${(-hh*.6).toFixed(1)}" stroke="${dk}" stroke-opacity=".18" stroke-width="1"/></g>`};
 [[6,88,42,.10],[6,76,36,.12],[5,62,30,.14],[5,48,24,.16],[4,36,18,.18]].forEach(([n,h,w,c],li)=>{const off=rnd(0,360);for(let i=0;i<n;i++)P+=petal(off+i*360/n+rnd(-8,8),h,w,c,1)});
 let C='';for(let i=0;i<6;i++){const r=20-i*3,a=i*62+rnd(-10,10);C+=`<path transform="translate(100 100) rotate(${a.toFixed(0)})" d="M${-r} 3C${-r} ${-r*1.1} ${r*.2} ${-r*1.25} ${r} ${-r*.2}C${r*.5} ${-r*.75} ${-r*.4} ${-r*.75} ${-r*.6} 3Z" fill="${i%2?lt:md}" stroke="${dk}" stroke-opacity=".5" stroke-width=".8"/>`}
 const leaf=(a,s)=>`<g transform="translate(100 100) rotate(${a}) scale(${s})"><path d="M0 -58C-30 -76 -34 -116 0 -146C34 -116 30 -76 0 -58Z" fill="url(#${id}l)"/><path d="M0 -60C-2 -90 -1 -118 0 -142" stroke="#dff0c6" stroke-opacity=".55" stroke-width="1.6" fill="none"/>${[0,1,2,3].map(k=>`<path d="M0 ${-74-k*16}Q-10 ${-80-k*16} -18 ${-90-k*15}M0 ${-74-k*16}Q10 ${-80-k*16} 18 ${-90-k*15}" stroke="#dff0c6" stroke-opacity=".4" stroke-width="1" fill="none"/>`).join('')}</g>`;
 return svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs>
<linearGradient id="${id}p" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${dk}"/><stop offset=".3" stop-color="${dk}" stop-opacity=".9"/><stop offset=".55" stop-color="${md}"/><stop offset="1" stop-color="${lt}"/></linearGradient>
<linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="${lt}" stop-opacity=".35"/></linearGradient>
<linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9cc276"/><stop offset=".6" stop-color="#4e7d3c"/><stop offset="1" stop-color="#2f5a2a"/></linearGradient>
<filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="${dk}" flood-opacity=".45"/></filter></defs>
${leaf(128,.95)}${leaf(212,.82)}${leaf(52,.72)}${P}<circle cx="100" cy="100" r="16" fill="${dk}" opacity=".3"/>${C}</svg>`)};
/* falling rose petal: cupped, shaded, curled lip */
const petalImg=(lt,dk)=>{const id=uid();return svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 50"><defs><radialGradient id="${id}" cx="50%" cy="92%" r="95%"><stop offset="0" stop-color="${dk}"/><stop offset=".55" stop-color="${lt}"/><stop offset="1" stop-color="#fff5f7"/></radialGradient></defs>
<path d="M22 48C9 42 2 30 4 17C5 9 10 3 16 3C19 3 21 5 22 7C23 5 25 3 28 3C34 3 39 9 40 17C42 30 35 42 22 48Z" fill="url(#${id})"/>
<path d="M6 13C10 8 16 7 22 9C28 7 34 8 38 13C33 11 27 11 22 13C17 11 11 11 6 13Z" fill="#fff" opacity=".45"/>
<path d="M22 46C20 36 20 24 22 12M22 30C17 27 13 22 11 17M22 30C27 27 31 22 33 17" stroke="${dk}" stroke-opacity=".22" stroke-width=".8" fill="none"/></svg>`)};
/* marigold: ruffled layered petals */
const mari=(c1,c2,c3)=>{const id=uid();let s='';
 [[18,25,9,c1],[15,19,8,c2],[12,13,7,c1],[9,8,5.5,c2]].forEach(([n,r,w,c],k)=>{const off=rnd(0,1);for(let i=0;i<n;i++){const a=(i+off)/n*Math.PI*2,x=30+r*Math.cos(a)*.62,y=30+r*Math.sin(a)*.62,deg=a*57.3+90;
  s+=`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(0)})" d="M${-w/2} 0C${-w/2} ${-w*.9} ${-w*.3} ${-w*1.05} ${-w*.18} ${-w*.85}L0 ${-w*1.1}L${w*.18} ${-w*.85}C${w*.3} ${-w*1.05} ${w/2} ${-w*.9} ${w/2} 0Z" fill="url(#${id}${k%2})" stroke="${c3}" stroke-opacity=".35" stroke-width=".5"/>`}});
 return svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><defs><linearGradient id="${id}0" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c3}"/><stop offset="1" stop-color="${c1}"/></linearGradient><linearGradient id="${id}1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c3}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="${id}c"><stop offset="0" stop-color="${c3}"/><stop offset="1" stop-color="${c3}" stop-opacity="0"/></radialGradient></defs>${s}<circle cx="30" cy="30" r="9" fill="url(#${id}c)"/></svg>`)};
/* jasmine (motia) bud cluster for garlands */
const jasmine=()=>svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${[0,72,144,216,288].map(a=>`<ellipse cx="20" cy="11" rx="5.2" ry="9" transform="rotate(${a} 20 20)" fill="#fffdf6" stroke="#e8dcc0" stroke-width=".8"/>`).join('')}<circle cx="20" cy="20" r="4" fill="#f4e6b0"/><circle cx="20" cy="20" r="2" fill="#e2c36b"/></svg>`);
let R1=rose('#f6c3cf','#e07792','#8e2440'),R2=rose('#fbdde3','#eea2b3','#b4485f'),R3=rose('#fff1ee','#f3c0c4','#c26b7a');
let PET=[petalImg('#f9cbd5','#d9607d'),petalImg('#fde3e8','#e98aa1'),petalImg('#f6b2c1','#b8395a'),petalImg('#fff0f2','#f0aab9')];
let MO=mari('#ffb63a','#ffd166','#c2410c'),MY=mari('#ffd23f','#ffe98a','#d97706'),MR=mari('#f2622e','#ff9a3c','#9a1b0b'),JS=jasmine();
/* turn every vector drawing into a plain bitmap once, so the phone never redraws it while animating */
const toPNG=(u,w,h)=>new Promise(res=>{try{const raw=decodeURIComponent(u.split(',')[1]).replace('<svg ',`<svg width="${w}" height="${h}" `);const im=new Image();
 im.onload=()=>{try{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);res(c.toDataURL('image/png'))}catch(e){res(u)}};im.onerror=()=>res(u);im.src=svgURL(raw)}catch(e){res(u)}});
const prep=Promise.all([toPNG(R1,360,360),toPNG(R2,360,360),toPNG(R3,360,360),...PET.map(x=>toPNG(x,66,75)),toPNG(MO,72,72),toPNG(MY,72,72),toPNG(MR,72,72),toPNG(JS,48,48)])
 .then(a=>{[R1,R2,R3]=a;PET=a.slice(3,7);[MO,MY,MR,JS]=a.slice(7);build()});

const box=document.getElementById('petals');const cols=['#c9a45c','#f6dfa4','#e8a3b2','#e2b75e'];
const pool={p:[],c:[]};let els=[];
function build(){
 const spots=[{l:-52,t:-40,s:140,i:R1,k:.03},{r:-48,t:96,s:96,i:R2,k:-.02},{l:-46,b:40,s:104,i:R3,k:.02},{r:-54,b:-46,s:150,i:R1,k:-.03}];
 const dec=document.getElementById('decor');
 els=spots.map(s=>{const w=document.createElement('div');w.style.cssText=`position:absolute;width:${s.s}px;${s.l!=null?'left:'+s.l+'px;':''}${s.r!=null?'right:'+s.r+'px;':''}${s.t!=null?'top:'+s.t+'px;':''}${s.b!=null?'bottom:'+s.b+'px;':''}will-change:transform`;
  w.innerHTML=`<img src="${s.i}" alt="" style="position:static;width:100%;display:block;animation:sway ${4+Math.random()*2}s ease-in-out infinite">`;dec.appendChild(w);return [w,s.k]});
 const mg=len=>{let s='';for(let i=0;i<len;i++){const j=i%2==1,im=j?JS:[MO,MY,MR][(i/2|0)%3];s+=`<img src="${im}" alt="" style="display:block;width:${j?13:(i==len-1?26:22)}px;margin:${j?'-3px':'-5px'} auto 0;rotate:${(i*53)%360}deg">`}return `<div style="position:relative;width:26px;display:flex;flex-direction:column;align-items:center;transform-origin:top center;will-change:transform;animation:swing 3.4s ease-in-out infinite;animation-delay:-${(Math.random()*3).toFixed(2)}s"><i style="position:absolute;top:0;bottom:8px;width:1px;background:#8c6a2a"></i>${s}<i style="width:3px;height:14px;background:#c9a45c;border-radius:2px;margin-top:-2px"></i></div>`};
 document.getElementById('garland').innerHTML=[9,5,11,5,9].map(mg).join('');
 for(let i=0;i<34;i++){const im=new Image();im.src=PET[i%4];im.alt='';im.style.width=(14+Math.random()*14)+'px';box.appendChild(im);pool.p.push(im)}
 for(let i=0;i<26;i++){const sp=document.createElement('span');sp.style.cssText=`background:${cols[i%4]};width:${6+i%4*2}px;height:${3+i%3}px;border-radius:1px`;box.appendChild(sp);pool.c.push(sp)}
 document.getElementById('pg').insertAdjacentHTML('beforeend',`<img class="rz" src="${R2}" alt="" style="left:-22px"><img class="rz" src="${R1}" alt="" style="right:-22px">`);
 document.querySelectorAll('.grand').forEach(g=>g.insertAdjacentHTML('beforeend',[...Array(14)].map(()=>`<i class="spk" style="left:${Math.random()*95}%;top:${Math.random()*95}%;animation-delay:${Math.random()*2}s"></i>`).join('')+`<img class="bl" src="${R1}" alt="" style="left:-30px;top:-30px;transform-origin:0 0"><img class="bl" src="${R2}" alt="" style="right:-30px;bottom:-30px;transform-origin:100% 100%">`));
 
 }

/* scroll parallax, once per frame */
let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const y=scrollY;els.forEach(([w,k])=>w.style.transform=`translate3d(0,${(y*k).toFixed(1)}px,0)`);tk=false})},{passive:true});

/* petals (3D tumbling) & confetti from a fixed pool */
function petal(x,y,burst){const conf=burst&&Math.random()<.45,list=conf?pool.c:pool.p,p=list.find(e=>!e._b);if(!p)return;p._b=1;
 const W=innerWidth,H=innerHeight,x0=x??Math.random()*W,y0=y??-30;p.style.display='block';
 const dx=(Math.random()-.5)*(burst?360:220),up=burst?-120-Math.random()*160:0,dur=burst?2400+Math.random()*1200:9000+Math.random()*5000,ax=`${Math.random().toFixed(2)},${Math.random().toFixed(2)},${(Math.random()*.5).toFixed(2)}`,sp=burst?3:2+Math.random()*2;
 const T=(tx,ty,r)=>`translate3d(${(x0+tx).toFixed(1)}px,${(y0+ty).toFixed(1)}px,0) rotate3d(${ax},${r.toFixed(0)}deg)`;
 const fr=burst?[{transform:T(0,0,0)},{transform:T(dx*.6,up,200*sp),offset:.3},{transform:T(dx,H*.6,540*sp),opacity:0}]
  :[0,.25,.5,.75,1].map(t=>({transform:T(dx*t+Math.sin(t*Math.PI*3)*40,(H+60)*t,t*360*sp)}));
 p.animate(fr,{duration:dur,easing:burst?'cubic-bezier(.2,.6,.4,1)':'linear'}).onfinish=()=>{p._b=0;p.style.display='none'}}

/* reveal + typing */
function type(el){el.classList.add('on')}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add('in');io.unobserve(x.target)}),{threshold:.2});
const started=()=>{document.querySelectorAll('.blurin,.grand').forEach(e=>io.observe(e));
 const ns=document.querySelectorAll('[data-type]');type(ns[0]);setTimeout(()=>ns[1]&&type(ns[1]),1100)};

/* loader then book */
const gate=document.getElementById('gate'),book=document.getElementById('book');
Promise.all([Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3500))]),prep]).then(()=>setTimeout(()=>document.getElementById('loader').classList.add('ready'),500));
book.addEventListener('click',()=>{
 book.classList.add('open');gate.classList.add('gone');
 try{const a=new (window.AudioContext||window.webkitAudioContext)();[523,659,784,1047].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.2;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.04);g.gain.exponentialRampToValueAtTime(.001,t+1.6);o.connect(g).connect(a.destination);o.start(t);o.stop(t+1.7)})}catch(e){}
 for(let i=0;i<28;i++)setTimeout(()=>petal(),900+i*70);
 setTimeout(()=>{document.body.classList.remove('locked');started();setInterval(()=>{if(!document.hidden)petal()},1100)},2500);
},{once:true});

/* pull to reveal */
const sc=document.getElementById('scroll'),tas=document.getElementById('tassel');
let sy=null,done=false;
function reveal(){if(done)return;done=true;sc.classList.add('unrolled');const r=tas.getBoundingClientRect();setTimeout(()=>{for(let i=0;i<40;i++)petal(r.left+r.width/2,r.top-160,true)},900)}
tas.addEventListener('pointerdown',e=>{sy=e.clientY;tas.setPointerCapture(e.pointerId)});
tas.addEventListener('pointermove',e=>{if(sy==null)return;const d=Math.max(0,Math.min(50,e.clientY-sy));tas.style.transform=`translateY(${d}px)`;if(d>=40)reveal()});
tas.addEventListener('pointerup',()=>{sy=null;tas.style.transform='';reveal()});

/* countdown */
const T=new Date('2026-12-24T19:00:00+05:00').getTime(),pad=n=>String(n).padStart(2,'0');
function tick(){const r=Math.max(0,T-Date.now())/1000;document.getElementById('cd').innerHTML=
 `<span>${Math.floor(r/86400)}<small>days</small></span><span>${pad(Math.floor(r%86400/3600))}<small>hrs</small></span><span>${pad(Math.floor(r%3600/60))}<small>min</small></span><span>${pad(Math.floor(r%60))}<small>sec</small></span>`}
tick();setInterval(tick,1000);

/* festivities */
/* card artwork */
const rng=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
const mstr=(x,n,c)=>`<g class="sw2" style="transform-origin:${x}px 0px">`+`<line x1="${x}" y1="0" x2="${x}" y2="${n*11}" stroke="#7a5a1f" stroke-width="1"/>`+rng(n,i=>`<circle cx="${x}" cy="${8+i*11}" r="5.5" fill="${i%3==2?'#e2453a':c}"/><circle cx="${x}" cy="${8+i*11}" r="2.4" fill="#ffd45a"/>`)+`</g>`;
const diya=(x,y)=>`<g><ellipse cx="${x}" cy="${y-14}" rx="10" ry="14" fill="#ffd86b" opacity=".25"/><path class="fl" d="M${x} ${y-24}c-5 7-5 12 0 14 5-2 5-7 0-14z" fill="#ffb21f"/><path class="fl" d="M${x} ${y-18}c-2 4-2 6 0 7 2-1 2-3 0-7z" fill="#fff3c0"/><path d="M${x-16} ${y-8}h32c-2 9-8 13-16 13s-14-4-16-13z" fill="#b5542a"/><path d="M${x-16} ${y-8}h32" stroke="#ffcf6b" stroke-width="2"/>${rng(5,i=>`<circle cx="${x-10+i*5}" cy="${y-2}" r="1.2" fill="#ffcf6b"/>`)}</g>`;
const H='#8a3b12';
const SC={
m:`<svg viewBox="0 0 280 170" preserveAspectRatio="xMidYMid slice">
<circle cx="140" cy="100" r="74" fill="#ffffff14"/>${rng(16,i=>{const a=i*Math.PI/8;return `<ellipse cx="${140+64*Math.cos(a)}" cy="${100+64*Math.sin(a)}" rx="9" ry="4" transform="rotate(${a*57.3} ${140+64*Math.cos(a)} ${100+64*Math.sin(a)})" fill="#fff3" />`})}
${mstr(18,6,'#f7941d')}${mstr(44,4,'#ffc928')}${mstr(236,4,'#ffc928')}${mstr(262,6,'#f7941d')}
<g class="hov">
<g fill="#f6d0ae" stroke="#c98d62" stroke-width="1">
<rect x="-6.5" y="-46" width="13" height="48" rx="6.5" transform="translate(119 128) rotate(-40)"/>
<rect x="116" y="46" width="12" height="62" rx="6"/><rect x="129.5" y="34" width="12.5" height="72" rx="6.2"/><rect x="143.5" y="40" width="12" height="66" rx="6"/><rect x="157" y="56" width="10.5" height="52" rx="5.2"/>
<rect x="113" y="88" width="56" height="62" rx="20"/><rect x="123" y="138" width="36" height="40" rx="6"/></g>
<g fill="${H}">${[[116,46,12],[129.5,34,12.5],[143.5,40,12],[157,56,10.5]].map(([x,y,w])=>`<path d="M${x} ${y+12}v-6a${w/2} ${w/2} 0 0 1 ${w} 0v6z"/>`).join('')}
<path d="M-6.5 -34v-5.5a6.5 6.5 0 0 1 13 0v5.5z" transform="translate(119 128) rotate(-40)"/></g>
<g fill="none" stroke="${H}" stroke-width="1.1" stroke-linecap="round">
${[[122,62,100],[135.7,50,98],[149.5,56,98],[162.2,72,100]].map(([x,a,b])=>`<path d="M${x} ${a}v${b-a}"/>${rng(Math.floor((b-a)/9),i=>`<path d="M${x-3} ${a+5+i*9}q3 3 6 0"/>`)}`).join('')}
<circle cx="141" cy="116" r="15"/><circle cx="141" cy="116" r="9"/><circle cx="141" cy="116" r="3.5" fill="${H}"/>
${rng(10,i=>{const a=i*Math.PI/5;return `<path d="M${141+15*Math.cos(a)} ${116+15*Math.sin(a)}Q${141+22*Math.cos(a+.3)} ${116+22*Math.sin(a+.3)} ${141+15*Math.cos(a+.6)} ${116+15*Math.sin(a+.6)}"/>`})}
${rng(12,i=>{const a=i*Math.PI/6;return `<circle cx="${141+25*Math.cos(a)}" cy="${116+25*Math.sin(a)}" r="1.3" fill="${H}" stroke="none"/>`})}
<path d="M124 146h34M124 151h34"/>${rng(7,i=>`<path d="M${126+i*5} 151q2.5 4 5 0"/>`)}
<path d="M106 102q-4 -6 2 -10M100 96l3 -4" transform="rotate(-10 104 98)"/>
</g></g>
<g transform="translate(214 84) rotate(32)"><path d="M0 0l10 0l-5 46z" fill="#2f6b2b"/><path d="M0 0h10" stroke="#f2c84b" stroke-width="3"/>${rng(4,i=>`<path d="M${1+i*.5} ${10+i*9}h${8-i*1.6}" stroke="#f2c84b" stroke-width="1.4"/>`)}</g>
${diya(52,160)}${diya(228,160)}
${rng(8,i=>`<circle class="tw" style="animation-delay:${(i*.27).toFixed(2)}s" cx="${[80,200,96,186,70,214,110,172][i]}" cy="${[40,48,24,22,92,96,140,138][i]}" r="2" fill="#fff6c8"/>`)}
</svg>`,
s:`<svg viewBox="0 0 280 170" preserveAspectRatio="xMidYMid slice">
<circle cx="140" cy="62" r="64" fill="#ffffff2e"/><circle cx="140" cy="62" r="46" fill="#ffffff26"/>
${rng(10,i=>`<path class="tw" style="animation-delay:${(i*.3).toFixed(1)}s" transform="translate(${[30,250,60,224,22,258,84,198,40,238][i]} ${[30,34,70,74,120,118,18,16,150,152][i]})" d="M0 -6L1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z" fill="#fff"/>`)}
<g class="sw2" style="transform-origin:140px 84px">${rng(13,i=>{const x=92+i*8,len=56+((i%2)?-6:0)+Math.round(8*Math.sin(i/12*Math.PI));return `<line x1="${x}" y1="86" x2="${x}" y2="${86+len}" stroke="#fffaf0" stroke-width=".8"/>`+rng(Math.floor(len/7),k=>`<circle cx="${x}" cy="${92+k*7}" r="${k%3==1?2.4:1.8}" fill="${k%3==1?'#fff':'#f7e7c0'}"/>`)+`<circle cx="${x}" cy="${88+len}" r="3.4" fill="${i%2?'#c23a4a':'#fff'}"/><circle cx="${x}" cy="${88+len}" r="1.3" fill="#f2c84b"/>`})}</g>
<path d="M86 84C86 46 112 22 140 22S194 46 194 84Z" fill="#fff4dc" stroke="#b8862f" stroke-width="1.5"/>
<g fill="none" stroke="#d9b56a" stroke-width="2.2" stroke-linecap="round"><path d="M92 70Q130 52 186 40"/><path d="M90 58Q128 44 176 30"/><path d="M98 46Q128 34 160 25"/><path d="M190 72Q150 58 104 42"/></g>
<rect x="84" y="78" width="112" height="11" rx="3" fill="#a81f36"/>${rng(13,i=>`<circle cx="${92+i*8}" cy="83.5" r="1.8" fill="#f6dfa4"/>`)}
<g class="hov"><path d="M140 52C134 34 144 14 160 4C156 18 158 30 150 44C147 49 143 52 140 52Z" fill="#fffaf2" stroke="#d9b56a"/><path d="M142 48C146 36 150 22 158 8" stroke="#d9b56a" fill="none"/>
<circle cx="140" cy="58" r="9" fill="#c9a45c" stroke="#fff4c9" stroke-width="2"/><circle cx="140" cy="58" r="4.5" fill="#a3122a"/>${rng(8,i=>{const a=i*Math.PI/4;return `<circle cx="${140+12*Math.cos(a)}" cy="${58+12*Math.sin(a)}" r="1.8" fill="#fff"/>`})}<path d="M137 67l3 9 3-9" fill="#c9a45c"/></g>
</svg>`,
b:`<svg viewBox="0 0 280 170" preserveAspectRatio="xMidYMid slice">
${[[60,44,'#f6dfa4'],[220,38,'#f2a7bd'],[140,26,'#fff']].map(([x,y,c],k)=>`<g class="fw" style="animation-delay:${k*.8}s">${rng(14,i=>{const a=i*Math.PI/7;return `<path d="M${x+8*Math.cos(a)} ${y+8*Math.sin(a)}L${x+26*Math.cos(a)} ${y+26*Math.sin(a)}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/><circle cx="${x+30*Math.cos(a)}" cy="${y+30*Math.sin(a)}" r="1.6" fill="${c}"/>`})}</g>`).join('')}
${[[-10,0,290,10,36],[-10,18,290,28,30]].map(([x1,y1,x2,y2,s],k)=>{let p=`<path d="M${x1} ${y1}Q140 ${y1+s*2} ${x2} ${y2}" stroke="#2a0a12" stroke-width="1" fill="none"/>`;for(let i=1;i<14;i++){const t=i/14,x=(1-t)**2*x1+2*(1-t)*t*140+t*t*x2,y=(1-t)**2*y1+2*(1-t)*t*(y1+s*2)+t*t*y2;p+=`<circle class="tw" style="animation-delay:${((i+k)%4*.4).toFixed(1)}s" cx="${x.toFixed(1)}" cy="${(y+3).toFixed(1)}" r="2.6" fill="${['#ffd86b','#ff9db3','#fff3c0','#ffb347'][(i+k)%4]}"/>`}return p}).join('')}
<ellipse cx="140" cy="150" rx="80" ry="10" fill="#00000030"/>
<g class="hov"><rect x="86" y="96" width="108" height="50" fill="#d4a24c"/><path d="M86 96h108M86 146h108" stroke="#8e2a40" stroke-width="6"/>
<path d="M86 96Q140 86 194 96V146Q140 156 86 146Z" fill="#d9a94f"/><path d="M86 104Q140 94 194 104M86 138Q140 148 194 138" stroke="#a3122a" stroke-width="5" fill="none"/>

${rng(8,i=>`<path d="M${94+i*13} 109L${100.5+i*13} 134L${107+i*13} 109" fill="none" stroke="#fff4d6" stroke-width="1.2"/>`)}
<ellipse cx="86" cy="121" rx="10" ry="27" fill="#f7e3c4" stroke="#8e2a40" stroke-width="3"/><ellipse cx="194" cy="121" rx="10" ry="27" fill="#f7e3c4" stroke="#8e2a40" stroke-width="3"/>
<path d="M200 72L230 112" stroke="#f6dfa4" stroke-width="3" stroke-linecap="round"/><path d="M78 78Q60 92 74 108" stroke="#f6dfa4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
${rng(14,i=>`<rect class="tw" style="animation-delay:${(i*.21).toFixed(2)}s" x="${(i*41)%270}" y="${60+(i*29)%100}" width="4" height="2" fill="${['#f6dfa4','#f2a7bd','#fff'][i%3]}" transform="rotate(${i*25} ${(i*41)%270} ${60+(i*29)%100})"/>`)}
</svg>`,
w:`<svg viewBox="0 0 280 170" preserveAspectRatio="xMidYMid slice">
<path d="M54 170V92Q54 20 140 20T226 92V170" fill="#ffffff22" stroke="#fff4e8" stroke-width="2"/>
${rng(22,i=>{const t=i/21,a=Math.PI*(1-t),x=140+86*Math.cos(a),y=92-72*Math.sin(a);return i%2?`<circle cx="${x}" cy="${y}" r="7" fill="#f4b7c4"/><circle cx="${x}" cy="${y}" r="3.5" fill="#d9607d"/>`:`<circle cx="${x}" cy="${y}" r="6" fill="#fff6f2"/><path d="M${x-9} ${y+4}q4 -6 9 -2" fill="#6f8f5f"/>`})}
${rng(6,i=>`<circle cx="54" cy="${102+i*12}" r="5" fill="${i%2?'#f4b7c4':'#fff6f2'}"/><circle cx="226" cy="${102+i*12}" r="5" fill="${i%2?'#fff6f2':'#f4b7c4'}"/>`)}
<g><path d="M140 0v24" stroke="#f6dfa4" stroke-width="1.5"/><path d="M118 30h44l-6 10h-32z" fill="#f6dfa4"/><path d="M114 42q26 16 52 0" stroke="#f6dfa4" stroke-width="2" fill="none"/>
${rng(7,i=>{const x=116+i*8,l=8+Math.abs(3-i)*-2+8;return `<path d="M${x} 41v${l}" stroke="#fff" stroke-width=".8" stroke-dasharray="1 2"/><path class="tw" style="animation-delay:${(i*.25).toFixed(2)}s" d="M${x} ${43+l}l2.5 4-2.5 4-2.5-4z" fill="#fff"/>`})}</g>
<g><path d="M96 150V114Q96 96 116 96Q128 82 140 82Q152 82 164 96Q184 96 184 114V150Z" fill="#7a1a30" stroke="#f6dfa4" stroke-width="2.5"/><path d="M104 146V118Q104 106 118 106Q130 94 140 94Q150 94 162 106Q176 106 176 118V146Z" fill="#9b2a43"/>
<rect x="90" y="132" width="100" height="18" rx="6" fill="#f6dfa4"/><rect x="96" y="128" width="40" height="10" rx="5" fill="#fff4f2"/><rect x="144" y="128" width="40" height="10" rx="5" fill="#fff4f2"/>
<path d="M92 150l-3 12M188 150l3 12" stroke="#f6dfa4" stroke-width="3" stroke-linecap="round"/><circle cx="140" cy="88" r="3" fill="#f6dfa4"/></g>
${[30,250].map(x=>`<g><path d="M${x} 166V122" stroke="#f6dfa4" stroke-width="2.5"/><path d="M${x-10} 166h20" stroke="#f6dfa4" stroke-width="3"/><rect x="${x-4}" y="104" width="8" height="18" rx="2" fill="#fff6ef"/><ellipse cx="${x}" cy="96" rx="8" ry="11" fill="#ffd86b" opacity=".3"/><path class="fl" d="M${x} 92c-4 5-4 9 0 11 4-2 4-6 0-11z" fill="#ffb21f"/></g>`).join('')}
${rng(10,i=>`<ellipse cx="${60+i*17}" cy="${158+(i%3)*4}" rx="4" ry="2.4" fill="${i%2?'#f4b7c4':'#fff'}" transform="rotate(${i*36} ${60+i*17} ${158+(i%3)*4})"/>`)}
</svg>`};

const F=[
 {t:'Mehndi',d:'Thursday · 24 Dec 2026',tm:'7:00 PM',bg:'linear-gradient(160deg,#3f7d3a,#8bb84a 55%,#f2c84b)',
  sc:SC.m,
  ic:'<svg viewBox="0 0 30 30" width="30"><path d="M15 3c-4 7-8 11-8 17a8 8 0 0016 0c0-6-4-10-8-17z" fill="#4f8a3c"/><circle cx="15" cy="20" r="3" fill="#f2c84b"/></svg>'},
 {t:'Sehra Bandi',d:'Friday · 25 Dec 2026',tm:'10:00 AM',bg:'linear-gradient(160deg,#b8862f,#f0cf7a 55%,#fff1c9)',
  sc:SC.s,
  ic:'<svg viewBox="0 0 30 30" width="30"><path d="M5 10q10-8 20 0" stroke="#b8862f" stroke-width="3" fill="none"/>'+[8,12,16,20,24].map(x=>`<line x1="${x}" y1="9" x2="${x}" y2="25" stroke="#c23a4a" stroke-dasharray="1 2.5"/>`).join('')+'</svg>'},
 {t:'Barat',d:'Friday · 25 Dec 2026',tm:'1:00 – 3:00 PM',bg:'linear-gradient(160deg,#4a1220,#8e2a40 55%,#d4566b)',
  sc:SC.b,
  ic:'<svg viewBox="0 0 30 30" width="30"><circle cx="12" cy="17" r="7" fill="none" stroke="#c9a45c" stroke-width="2.2"/><circle cx="19" cy="17" r="7" fill="none" stroke="#6e1f2f" stroke-width="2.2"/><path d="M19 4l3 4h-6z" fill="#c9a45c"/></svg>'}, {t:'Walima',d:'Saturday · 26 Dec 2026',tm:'2:00 – 4:00 PM',bg:'linear-gradient(160deg,#8f4a5c,#d99aab 55%,#fbe3e7)',
  sc:SC.w,
  ic:'<svg viewBox="0 0 30 30" width="30"><mask id="wm"><rect width="30" height="30" fill="#fff"/><circle cx="17" cy="13" r="7" fill="#000"/></mask><circle cx="13" cy="15" r="9" fill="#c9a45c" mask="url(#wm)"/><path d="M21 9l1 3 3 .1-2.4 1.9.9 3-2.5-1.8-2.5 1.8.9-3-2.4-1.9 3-.1z" fill="#6e1f2f"/></svg>'}];
const car=document.getElementById('car');
car.innerHTML=F.map(f=>`<div class="slot"><article class="fc"><div class="scene" style="background:${f.bg}">${f.sc}<div class="ico">${f.ic}</div></div><div class="body"><p class="kick">${f.d}</p><h3>${f.t}</h3><p style="font-weight:600;color:var(--wine)">${f.tm}</p><p class="pl">Royal Palace, Tandliawala</p></div></article></div>`).join('');
document.getElementById('dots').innerHTML=F.map(()=>'<b></b>').join('');
const slots=[...car.children],dots=[...document.getElementById('dots').children];let cur=0;
function fx(){const c=car.scrollLeft+car.clientWidth/2;let best=0,bd=1e9;
 slots.forEach((s,i)=>{const m=s.offsetLeft+s.offsetWidth/2,d=(m-c)/s.offsetWidth,ad=Math.abs(d);if(ad<bd){bd=ad;best=i}
  s.firstChild.style.transform=`rotateY(${-d*28}deg) scale(${1-Math.min(ad,1)*.14})`;s.firstChild.style.opacity=1-Math.min(ad,1)*.35});
 cur=best;dots.forEach((d,i)=>d.classList.toggle('on',i==best))}
car.addEventListener('scroll',()=>requestAnimationFrame(fx),{passive:true});new ResizeObserver(fx).observe(car);
const go=i=>{i=(i+F.length)%F.length;slots[i].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})};
document.getElementById('prev').onclick=()=>go(cur-1);document.getElementById('next').onclick=()=>go(cur+1);
car.tabIndex=0;car.addEventListener('keydown',e=>{if(e.key=='ArrowRight')go(cur+1);if(e.key=='ArrowLeft')go(cur-1)});


/* copy address */
document.getElementById('copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('Royal Palace, Tandliawala');b.textContent='Copied ✓'}catch(_){b.textContent='Copy failed'}setTimeout(()=>b.textContent='Copy address',1800)};

}
