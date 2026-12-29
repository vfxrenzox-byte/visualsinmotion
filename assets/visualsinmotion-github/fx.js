// Visuals Renzo — site effects.
// Pages switch without a full reload (fetch + swap) with a whip cut.
(function(){
const H=document.documentElement;
/* ---------- NL / EN ---------- */
let LANG='en';try{LANG=localStorage.getItem('vr_lang')||'en'}catch(_){}
const NL=LANG==='nl';const tr=(en,nl)=>NL?nl:en;H.lang=NL?'nl':'en';
const DICT={
 'Services':'Diensten','Slide':'Slide','Grid':'Grid','drag to explore':'sleep om te bekijken','Loading 2027':'Laden 2027','Editing and VFX for artists, brands and creators.':'Editing en VFX voor artiesten, merken en makers.','From raw footage to a finished edit. I cut on rhythm, shape the sound and grade the colour, so people keep watching until the end.':'Van ruw materiaal tot een afgewerkte edit. Ik knip op ritme, werk het geluid uit en geef het kleur, zodat mensen blijven kijken tot het eind.','Short-form edits for social':'Korte edits voor social','Longer edits and recaps':'Langere edits en recaps','Colour grading':'Kleurcorrectie','Sound design and music sync':'Sound design en muziek op beeld','Filming on location':'Filmen op locatie','Effects that make a shot hit harder. Clean compositing and motion graphics, or real-time visuals that react to sound.':'Effecten die een shot sterker maken. Strakke compositing en motion graphics, of realtime visuals die reageren op geluid.','Compositing and clean-up':'Compositing en clean-up','Motion graphics and titles':'Motion graphics en titels','Audio-reactive visuals':'Visuals die reageren op geluid','Real-time visuals for screens and events':'Realtime visuals voor schermen en events','Video editing':'Video editing','& filming':'& filmen','What I do.':'Wat ik doe.','From raw footage to a finished edit. Pacing, sound design and colour that keep people watching.':'Van ruw materiaal tot een afgewerkte edit. Tempo, sound design en kleur die mensen laten blijven kijken.','Compositing, motion graphics and effects that make a shot hit harder. After Effects for clean work, TouchDesigner for real-time visuals.':'Compositing, motion graphics en effecten die een shot sterker maken. After Effects voor strak werk, TouchDesigner voor realtime visuals.','Immersive art':'Immersive art','Interactive installations and projections that react to people, movement and sound.':'Interactieve installaties en projecties die reageren op mensen, beweging en geluid.','Filming · Editing · Colour · Sound':'Filmen · Editen · Kleur · Geluid','TouchDesigner · Projection · Interaction · Installations':'TouchDesigner · Projectie · Interactie · Installaties','Have a project in mind?':'Een project in gedachten?',"Let's talk →":'Laten we praten →','Start a project →':'Start een project →','Visual stories':'Visuele verhalen','that move.':'die raken.','Hey, I\'m Renzo, a VFX artist and video editor from Rotterdam. I turn raw footage and wild ideas into visuals that stick, from the first idea to the final frame.':'Hey, ik ben Renzo, VFX-artiest en video editor uit Rotterdam. Ik maak van ruw materiaal en wilde ideeën visuals die blijven hangen, van het eerste idee tot het laatste frame.','Work':'Werk','[Work]':'[Werk]','selected work':'geselecteerd werk','Worked with':'Gewerkt met','All work →':'Al het werk →','Tap again to open':'Tik nog een keer om te openen','2026 — 2027':'2026 — 2027','[ View all work ]':'[ Bekijk al het werk ]','side projects':'zijprojecten','Loading 2027':'Laden 2027',
 'Audio-reactive visual':'Visual op geluid','Public space visual':'Visual voor publieke ruimte','Interactive scene':'Interactieve scène','Project':'Project','Role':'Rol','Year':'Jaar','Concept, visuals':'Concept, visuals','🎨 Colours':'🎨 Kleuren','Watch showreel 2026':'Bekijk showreel 2026',
 "Hey, I'm Renzo.":'Hey, ik ben Renzo.','Video editor and VFX artist from Rotterdam.':'Video editor en VFX-artiest uit Rotterdam.',
 'My cuts are sharper than a kitchen knife.':'Mijn cuts zijn scherper dan een koksmes.','Powered by playlists and one more render.':'Draait op playlists en nog één render.',
 '[ Read More ]':'[ Lees meer ]','Probably rendering something right now':'Waarschijnlijk ben ik nu iets aan het renderen',
 'Close':'Sluiten','Loading':'Laden','New work':'Nieuw werk','Trusted by':'Vertrouwd door',
 "I'm Renzo — video editor and":'Ik ben Renzo — video editor en','VFX artist':'VFX-artiest',
 "from Rotterdam. Cutting on the beat since day one. I make edits, motion and live visuals. Studying Immersive Experience at Grafisch Lyceum Rotterdam. If it moves to music, I'm interested.":
   'uit Rotterdam. Ik knip al op de beat sinds dag één. Ik maak edits, motion en live visuals. Ik studeer Immersive Experience aan het Grafisch Lyceum Rotterdam. Als het beweegt op muziek, heb je mijn aandacht.',
 '[Services]':'[Diensten]','Available for work':'Beschikbaar voor werk',
 "Two things I'm good at. Three if you count pasta.":'Twee dingen waar ik goed in ben. Drie als je pasta meetelt.',
 '/ Filming':'/ Filmen',
 'I film it, I cut it, I make it move with the music. Same as in the kitchen: prep right and the rest goes fast.':'Ik film het, ik knip het, ik laat het bewegen op de muziek. Net als in de keuken: goed voorbereiden en de rest gaat vanzelf.',
 'Filming · Editing · Colour · Reels':'Filmen · Editen · Kleur · Reels',
 'The stuff that makes people rewind. After Effects for the clean work, TouchDesigner when it needs to react to sound.':'Het spul waardoor mensen terugspoelen. After Effects voor het strakke werk, TouchDesigner als het moet reageren op geluid.',
 'Got something in mind?':'Iets in gedachten?','Send it.':'Stuur het.','I reply faster than my renders.':'Ik reageer sneller dan mijn renders.',
 'Render failed.':'Render mislukt.',"This page doesn't exist. Maybe it's still rendering.":'Deze pagina bestaat niet. Misschien is hij nog aan het renderen.',
 'Back to the site':'Terug naar de site'
};
function i18n(root){if(!NL||!root)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const todo=[];
  while(n=w.nextNode())todo.push(n);
  todo.forEach(n=>{const s=n.nodeValue,k=s.trim();if(!k)return;const v=DICT[k];if(v)n.nodeValue=s.replace(k,v)});
  if(document.title.startsWith('Services'))document.title=document.title.replace('Services','Diensten')}
function langBtns(){const mk=()=>{const b=document.createElement('button');b.type='button';b.className='lng';b.textContent=NL?'EN':'NL';
    b.title=NL?'Switch to English':'Naar Nederlands';b.addEventListener('click',e=>{e.stopPropagation();try{localStorage.setItem('vr_lang',NL?'en':'nl')}catch(_){}location.reload()});return b};
  const thm=document.querySelector('.nav .thm');if(thm&&!thm.parentNode.querySelector('.lng'))thm.before(mk());
  const row=document.querySelector('.mm-row');if(row&&!row.querySelector('.lng'))row.appendChild(mk())}

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isHome=p=>/(^|\/)(index\.html)?$/.test(p||location.pathname);

/* ---------- logo intro (first visit only) ---------- */
(function(){
  const tr=document.getElementById('tr');
  try{sessionStorage.setItem('vr_intro','1')}catch(e){}
  const next=f=>requestAnimationFrame(()=>requestAnimationFrame(f));
  if(H.classList.contains('vr-in')&&tr){
    next(()=>H.classList.add('logo-in'));
    setTimeout(()=>H.classList.add('reveal'),950);
    setTimeout(()=>{H.classList.remove('vr-in','logo-in','reveal');tr.remove()},2300);
  }else if(tr){tr.remove()}
  setTimeout(()=>H.classList.remove('flare'),700);
})();

/* ---------- timeline scrollbar (outside the swapped area) ---------- */
(function(){
  const tl=document.getElementById('tl');if(!tl)return;const ph=tl.querySelector('.tlp'),tc=tl.querySelector('.tc');
  const pad=n=>String(n).padStart(2,'0');
  function upd(){const max=Math.max(1,H.scrollHeight-innerHeight),f=Math.min(1,scrollY/max);
    ph.style.transform=`translateX(${f*(tl.clientWidth-2)}px)`;ph.classList.toggle('flip',f>.88);
    const fr=Math.round(scrollY/8),s=Math.floor(fr/25);tc.textContent=`00:${pad(Math.floor(s/60))}:${pad(s%60)}:${pad(fr%25)}`}
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  window.__tlUpd=upd;
  tl.addEventListener('click',e=>{const f=e.clientX/tl.clientWidth;scrollTo({top:f*(H.scrollHeight-innerHeight),behavior:'smooth'})});
})();

/* ---------- tab title when you leave ---------- */
(function(){let keep=document.title,tm=0;const msgs=NL?['Kom terug, nog aan het renderen…','Kom terug, nog aan het renderen…']:['Come back, still rendering…','Come back, still rendering…'];
  document.addEventListener('visibilitychange',()=>{clearInterval(tm);
    if(document.hidden){keep=document.title;let i=0;document.title=msgs[0];tm=setInterval(()=>{i^=1;document.title=msgs[i]},2500)}
    else document.title=keep})})();

/* ---------- back to top (spinning logo) ---------- */
(function(){const b=document.createElement('button');b.className='totop';b.type='button';b.setAttribute('aria-label','Back to top');
  b.innerHTML='<img src="assets/logo-lime.png" alt="">';document.body.appendChild(b);let footVis=false,io=null;
  const upd=()=>b.classList.toggle('show',scrollY>innerHeight*.7&&scrollY+innerHeight<H.scrollHeight-170);
  const watch=()=>upd();
  addEventListener('scroll',upd,{passive:true});window.__topWatch=watch;watch();
  b.addEventListener('click',()=>{b.classList.add('spin');scrollTo({top:0,behavior:'smooth'});setTimeout(()=>b.classList.remove('spin'),900)})})();


/* ---------- favicon follows the colour theme ---------- */
(function(){const img=new Image();img.src='assets/favicon.png';
  const hex=c=>{c=c.trim();if(c[0]==='#'){if(c.length===4)c='#'+[...c.slice(1)].map(x=>x+x).join('');return[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))}
    const m=c.match(/\d+/g);return m?m.slice(0,3).map(Number):[185,236,74]};
  function paint(){if(!img.complete||!img.naturalWidth)return;const th=H.dataset.theme||'';
    let link=document.querySelector('link[rel="icon"]');if(!link){link=document.createElement('link');link.rel='icon';document.head.appendChild(link)}
    if(!th||th==='dark'){link.href='assets/favicon.png';return}
    const cs=getComputedStyle(H),A=hex(cs.getPropertyValue('--c1')),B=hex(cs.getPropertyValue('--c2'));
    const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(img,0,0,64,64);
    const d=x.getImageData(0,0,64,64),p=d.data;
    for(let i=0;i<p.length;i+=4){const r=p[i],g=p[i+1],b=p[i+2],mx=Math.max(r,g,b);if(mx<40)continue;const k=mx/255;
      const col=(g>=r&&g>=b)?A:(r>g&&b>g)?B:null;if(!col)continue;p[i]=col[0]*k;p[i+1]=col[1]*k;p[i+2]=col[2]*k}
    x.putImageData(d,0,0);link.href=c.toDataURL('image/png')}
  img.onload=paint;H.addEventListener('vr-theme',()=>requestAnimationFrame(paint))})();

/* ---------- live Rotterdam time ---------- */
(function(){
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit'});
  const t=()=>{const now=fmt.format(new Date());
    document.querySelectorAll('.ltime').forEach(e=>e.textContent=(NL?`Het is ${now} in Rotterdam`:`It's ${now} in Rotterdam`));
    document.querySelectorAll('.ltime-s').forEach(e=>e.textContent=now);
    const h=+now.slice(0,2),g=h<5?tr('Late night editing?','Nachtje editen?'):h<12?tr('Good morning','Goedemorgen'):h<18?tr('Good afternoon','Goedemiddag'):h<23?tr('Good evening','Goedenavond'):tr("Kitchen's closed",'Keuken is dicht');
    document.querySelectorAll('.greet').forEach(e=>e.textContent='')};
  window.__clock=t;t();setInterval(t,15000);
})();

/* ---------- lightbox (delegated) ---------- */
(function(){
  const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt=""><span class="lbx">'+tr('Close ✕','Sluiten ✕')+'</span>';document.body.appendChild(lb);
  const im=lb.querySelector('img');const close=()=>lb.classList.remove('open');
  document.addEventListener('click',e=>{const t=e.target.closest('.tooldetail img');if(t){im.src=t.src;lb.classList.add('open')}});
  lb.addEventListener('click',close);addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();

/* ---------- copy-email toast ---------- */
const toast=document.createElement('div');toast.className='toast';toast.textContent=tr('Copied! ✓','Gekopieerd! ✓')+'  vfxrenzox@gmail.com';document.body.appendChild(toast);let toastTm;
document.addEventListener('click',e=>{
  const el=e.target.closest('.fsub, .copydc, .fcta');if(!el)return;if(!el.classList.contains('fcta'))e.preventDefault();
  const dc=el.classList.contains('copydc');const mail=dc?el.dataset.copy:'vfxrenzox@gmail.com';
  toast.textContent=tr('Copied! ✓','Gekopieerd! ✓')+(dc?'  Discord: ':'  ')+mail;
  const done=()=>{toast.classList.add('show');clearTimeout(toastTm);toastTm=setTimeout(()=>toast.classList.remove('show'),1800)};
  (navigator.clipboard?navigator.clipboard.writeText(mail):Promise.reject()).then(done).catch(()=>{const ta=document.createElement('textarea');ta.value=mail;document.body.append(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove();done()});
});

/* ---------- showreel dialog (delegated) ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-play]');if(!b)return;e.preventDefault();
  const d=document.getElementById('reel'),v=document.getElementById('reelVid');if(!d)return;
  d.showModal();v&&v.play().catch(()=>{});
});
document.addEventListener('click',e=>{if(e.target.id==='reelX'){const d=document.getElementById('reel');d&&d.close()}});
document.addEventListener('close',e=>{if(e.target.id==='reel'){const v=document.getElementById('reelVid');v&&v.pause()}},true);

/* ---------- custom cursor: tiny lime ---------- */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const d=document.createElement('div');d.className='cur-dot';d.innerHTML='<span>▶</span>';document.body.appendChild(d);
  H.classList.add('cur');
  let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y,s=1,r=0;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;d.classList.remove('hide')},{passive:true});
  document.addEventListener('mouseleave',()=>d.classList.add('hide'));
  addEventListener('mousedown',()=>s=.8);addEventListener('mouseup',()=>s=1);
  (function loop(){const dx=x-cx;cx=x;cy=y;r+=dx*.03+(d.classList.contains('link')?1.2:0);
    d.style.transform=`translate(${cx}px,${cy}px) scale(${s}) rotate(${d.classList.contains('play')?0:r}deg)`;requestAnimationFrame(loop)})();
  document.addEventListener('mouseover',e=>{const t=e.target;
    const play=t.closest('[data-play], .it, .cb-btn');const link=t.closest('a, button, [role="button"], #tl, .tooldetail img');
    d.classList.toggle('play',!!play);d.classList.toggle('link',!play&&!!link)});
})();

/* ---------- global closers ---------- */
document.addEventListener('click',()=>{const pk=document.querySelector('.thpick');if(pk)pk.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape'){const pk=document.querySelector('.thpick');if(pk)pk.hidden=true;H.classList.remove('mm-open')}});

/* ---------- scroll glow text (one global listener) ---------- */
let glowWords=[];
let glowIO=null;
function glowUpd(){if(glowIO)glowIO.disconnect();
  glowIO=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('lit',e.isIntersecting||e.boundingClientRect.top<0)}),{rootMargin:'0px 0px -18% 0px'});
  glowWords.forEach(w=>glowIO.observe(w))}

/* =========================================================
   per-page setup (runs on load and after every page swap)
   ========================================================= */

/* ---------- footer particles that follow the mouse ---------- */
function footFx(){
  const f=document.querySelector('#pg footer');if(!f||f.querySelector('.fx-cv'))return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const cv=document.createElement('canvas');cv.className='fx-cv';f.prepend(cv);
  const ctx=cv.getContext('2d');let W=0,Hh=0,dpr=Math.min(devicePixelRatio||1,1.5),on=false,raf=0,ps=[],mx=-999,my=-999,lx=null,ly=null,t=0;
  const cols=()=>{const cs=getComputedStyle(H);return[cs.getPropertyValue('--c1').trim()||'#b9ec4a',cs.getPropertyValue('--c2').trim()||'#7a1a5c']};
  let C=cols();
  function size(){const r=f.getBoundingClientRect();W=r.width;Hh=r.height;cv.width=W*dpr;cv.height=Hh*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  function spawn(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=.3+Math.random()*1.4;
    ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.2,l:1,d:.008+Math.random()*.012,r:1.4+Math.random()*2.8,c:Math.random()<.6?0:1})}
    if(ps.length>260)ps.splice(0,ps.length-260)}
  function frame(){t++;ctx.clearRect(0,0,W,Hh);
    if(t%3===0&&mx<-500){spawn(Math.random()*W,Hh*(.3+Math.random()*.6),1)}
    for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.vy*=.985;
      if(mx>-500){const dx=mx-p.x,dy=my-p.y,dd=dx*dx+dy*dy;if(dd<40000){p.vx+=dx*.0006;p.vy+=dy*.0006}}
      p.l-=p.d;if(p.l<=0){ps.splice(i,1);continue}}
    ctx.lineWidth=1;
    for(let i=0;i<ps.length;i++){const a=ps[i];for(let j=i+1;j<ps.length;j+=2){const b=ps[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
      if(d<6400){ctx.globalAlpha=(1-d/6400)*Math.min(a.l,b.l)*.7;ctx.strokeStyle=C[a.c];ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}}
    for(const p of ps){ctx.globalAlpha=p.l;ctx.fillStyle=C[p.c];ctx.beginPath();ctx.arc(p.x,p.y,p.r*p.l+.4,0,6.283);ctx.fill()}
    ctx.globalAlpha=1;if(on&&f.isConnected)raf=requestAnimationFrame(frame)}
  f.addEventListener('pointermove',e=>{const r=f.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;
    const d=lx===null?0:Math.hypot(mx-lx,my-ly);spawn(mx,my,Math.min(8,2+d/10|0));lx=mx;ly=my},{passive:true});
  f.addEventListener('pointerleave',()=>{mx=my=-999;lx=ly=null});
  new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!on){on=true;C=cols();size();raf=requestAnimationFrame(frame)}else if(!v){on=false;cancelAnimationFrame(raf)}}).observe(f);
  addEventListener('resize',()=>{if(f.isConnected)size()});
  H.addEventListener('vr-theme',()=>{C=cols()});
}

/* ---------- text scramble on nav links ---------- */
const SCR='!<>-_\\/[]{}=+*^?#01';
function scramble(a){if(a.dataset.scr==='1')return;const txt=a.dataset.txt||(a.dataset.txt=a.textContent);
  a.dataset.scr='1';if(!a.style.minWidth){a.style.display='inline-block';a.style.minWidth=a.offsetWidth+'px'}const len=txt.length,st=performance.now(),dur=380;
  (function f(n){const k=Math.min(1,(n-st)/dur);let o='';
    for(let i=0;i<len;i++){const ch=txt[i];o+=(ch===' '||i<k*len)?ch:SCR[Math.random()*SCR.length|0]}
    a.textContent=o;if(k<1)requestAnimationFrame(f);else{a.textContent=txt;a.dataset.scr=''}})(st)}
function navScr(){document.querySelectorAll('.nav .l a, .nav .r a, .mm-links a').forEach(a=>{
  if(a.dataset.scrb)return;a.dataset.scrb='1';a.addEventListener('mouseenter',()=>scramble(a))})}

/* ---------- work list: floating preview + click to enlarge ---------- */
const wpeek=(()=>{const d=document.createElement('div');d.className='wpeek';d.innerHTML='<img alt="">';document.body.appendChild(d);
  let x=0,y=0,px=0,py=0,run=false;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY},{passive:true});
  const loop=()=>{px+=(x-px)*.18;py+=(y-py)*.18;d.style.left=px+'px';d.style.top=py+'px';if(run)requestAnimationFrame(loop)};
  return{show(src){d.querySelector('img').src=src;if(!run){run=true;px=x;py=y;loop()}d.classList.add('on')},hide(){d.classList.remove('on');run=false}}})();
function homeFeat(){const f=document.querySelector('.wfeat');if(!f)return;const v=f.querySelector('video');
  document.querySelectorAll('.hrow[data-clip]').forEach(r=>{if(r.dataset.hb)return;r.dataset.hb='1';
    const set=()=>{document.querySelectorAll('.hrow').forEach(x=>x.classList.toggle('on',x===r));f.href=r.getAttribute('href');
      if(!v.src.endsWith(r.dataset.clip)){v.style.opacity=0;setTimeout(()=>{v.poster=r.dataset.poster;v.src=r.dataset.clip;v.style.objectFit=r.dataset.fit;v.play().catch(()=>{});v.style.opacity=1},180)}};
    r.addEventListener('mouseenter',set);r.addEventListener('focus',set);
    let was=false;r.addEventListener('pointerdown',e=>{was=r.classList.contains('on')||e.pointerType==='mouse'});
    r.addEventListener('click',e=>{if(!was){e.preventDefault();set()}})});
  const first=document.querySelector('.hrow[data-clip]');first&&first.classList.add('on')}
function workRows(){homeFeat();document.querySelectorAll('.wrow:not(.hrow)').forEach(r=>{if(r.dataset.wb)return;r.dataset.wb='1';
  r.addEventListener('mouseenter',()=>wpeek.show(r.dataset.img));r.addEventListener('mouseleave',()=>wpeek.hide());
  r.addEventListener('click',e=>{wpeek.hide();if(r.getAttribute('href')!=='#')return;e.preventDefault();const lb=document.querySelector('.lb');if(lb){lb.querySelector('img').src=r.dataset.img;lb.classList.add('open')}})})}

/* ---------- side project videos: only load/play when visible ---------- */
function sideVids(){document.querySelectorAll('.sv video').forEach(v=>{if(v.dataset.ob)return;v.dataset.ob='1';
  new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()})},{rootMargin:'100px'}).observe(v)})}

/* ---------- sound on/off on clips (one at a time) ---------- */
function sndBtns(){document.querySelectorAll('.wfeat, .side .sv, .pj-hero').forEach(box=>{
  if(box.querySelector('.snd'))return;const v=box.querySelector('video');if(!v)return;
  const b=document.createElement('button');b.type='button';b.className='snd';
  const lab=()=>{b.textContent=v.muted?tr('Sound on','Geluid aan'):tr('Sound off','Geluid uit');b.classList.toggle('live',!v.muted)};lab();
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();
    const on=v.muted;document.querySelectorAll('video').forEach(o=>{if(o!==v){o.muted=true}});
    document.querySelectorAll('.snd').forEach(x=>{if(x!==b){x.textContent=tr('Sound on','Geluid aan');x.classList.remove('live')}});
    if(on&&!v.src&&v.dataset.src)v.src=v.dataset.src;v.muted=!on;if(on)v.play().catch(()=>{});lab()});
  v.addEventListener('volumechange',lab);box.appendChild(b)})}

/* ---------- go back arrow ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('.goback');if(!a)return;
  if(a.classList.contains('mm-back')){e.preventDefault();e.stopPropagation();H.classList.remove('mm-open');const mm=document.querySelector('.mmenu');mm&&mm.setAttribute('aria-hidden','true');return}
  if(history.length>1&&document.referrer.startsWith(location.origin)||sessionStorage.getItem('vr_nav_hist')==='1'){e.preventDefault();e.stopPropagation();history.back()}},true);

/* ---------- curved work slider ---------- */
function workSlider(){const st=document.querySelector('.wslide');if(!st||st.dataset.on)return;st.dataset.on='1';
  const cards=[...st.querySelectorAll('.wcard')];let off=0,vel=0,drag=false,lx=0,moved=0,hover=false,raf=0;
  const view=document.querySelector('.wview'),grid=document.querySelector('.pgrid2');
  const setV=v=>{view.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));st.style.display=v==='slide'?'':'none';grid.style.display=v==='grid'?'':'none';try{localStorage.setItem('vr_wview',v)}catch(_){}};
  view.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setV(b.dataset.v)});
  let v0='slide';try{v0=localStorage.getItem('vr_wview')||'slide'}catch(_){}setV(v0);
  function frame(){if(!st.isConnected)return;const W=st.clientWidth,cw=cards[0].offsetWidth,gap=Math.max(14,W*.012),step=cw+gap,total=step*cards.length,R=W*(W<700?.9:.55);
    if(!drag){off+=vel;vel*=.94;if(!hover&&Math.abs(vel)<.2)off+=.35}
    cards.forEach((c,i)=>{let x=((i*step-off)%total+total)%total;if(x>total/2)x-=total;const a=x/R;
      if(Math.abs(a)>1.35){c.style.visibility='hidden';return}c.style.visibility='';
      const tx=R*Math.sin(a),tz=R*(1-Math.cos(a))*.85;c.style.transform=`translate(-50%,-50%) translate3d(${tx}px,0,${tz}px) rotateY(${-a}rad)`;c.style.zIndex=String(1000-Math.round(Math.abs(x)))});
    raf=requestAnimationFrame(frame)}
  st.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;moved=0;vel=0;st.setPointerCapture(e.pointerId);st.classList.add('grab')});
  st.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx;lx=e.clientX;moved+=Math.abs(dx);off-=dx;vel=-dx});
  const up=()=>{drag=false;st.classList.remove('grab')};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  st.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation()}},true);
  st.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();off+=e.deltaX}},{passive:false});
  st.addEventListener('mouseenter',()=>hover=true);st.addEventListener('mouseleave',()=>hover=false);
  frame()}

function initPage(){
  document.querySelectorAll('.yr').forEach(e=>e.textContent='©2027');
  i18n(document.getElementById('pg'));langBtns();workRows();sideVids();sndBtns();workSlider();wpeek.hide();
  // hover video previews
  document.querySelectorAll('.it video').forEach(v=>{
    v.removeAttribute('autoplay');v.pause();const it=v.closest('.it');
    it.addEventListener('mouseenter',()=>{v.play().catch(()=>{})});it.addEventListener('mouseleave',()=>{v.pause()});
  });
  // easter egg: 5 fast clicks on the menu logo
  (function(){
    return;const lg=null;let n=0,tm;
    lg.addEventListener('click',e=>{
      if(!isHome())return; e.preventDefault();n++;clearTimeout(tm);tm=setTimeout(()=>n=0,1500);
      if(n>=5){n=0;rain()}
    });
    function rain(){
      if(reduce)return;
      for(let i=0;i<40;i++){const im=document.createElement('img');im.src='assets/logo-lime.png';im.className='egg';
        const s=30+Math.random()*60;im.style.width=s+'px';im.style.left=(Math.random()*100)+'vw';document.body.appendChild(im);
        const dur=1800+Math.random()*1800,del=Math.random()*900,rot=(Math.random()-.5)*720;
        im.animate([{transform:'translateY(0) rotate(0)'},{transform:`translateY(${innerHeight+160}px) rotate(${rot}deg)`}],{duration:dur,delay:del,easing:'cubic-bezier(.4,.1,.7,1)',fill:'forwards'}).onfinish=()=>im.remove()}
    }
  })();
  // tools cards
  (function(){
    const box=document.querySelector('.tooldetail');if(!box)return;
    const T={
      ae:{n:'After Effects',what:tr('Adobe software for motion graphics and VFX. You build animations in layers on a timeline and add effects, tracking and compositing.','Software van Adobe voor motion graphics en VFX. Je bouwt animaties in lagen op een tijdlijn en voegt effecten, tracking en compositing toe.'),
          how:tr('I use it for titles, transitions, motion design and VFX shots. Everything that moves on top of a video.','Ik gebruik het voor titels, overgangen, motion design en VFX-shots. Alles wat bovenop een video beweegt.'),img:'assets/ae-balls.jpg',cap:tr('Example: 3D balls animation, inside After Effects','Voorbeeld: animatie met 3D-ballen, in After Effects')},
      td:{n:'TouchDesigner',what:tr('Node-based software for real-time visuals. You connect boxes (nodes) together, and the image reacts live to music, a camera or sensors.','Software met nodes voor realtime visuals. Je verbindt blokjes (nodes) met elkaar, en het beeld reageert live op muziek, een camera of sensoren.'),
          how:tr('I use it for audio-reactive visuals and interactive installations, like hand tracking and projections.','Ik gebruik het voor visuals die reageren op geluid en interactieve installaties, zoals hand tracking en projecties.'),img:'assets/earth.jpg',cap:tr('Example: Earth, an interactive space scene','Voorbeeld: Earth, een interactieve ruimtescène')}
    };
    const lis=document.querySelectorAll('.toolrow li[data-tool]');
    function show(li){const d=T[li.dataset.tool];if(!d)return;
      if(li.classList.contains('on')){li.classList.remove('on');box.hidden=true;return}
      lis.forEach(x=>x.classList.toggle('on',x===li));
      box.innerHTML=`<figure><img src="${d.img}" alt=""><figcaption>${d.cap}</figcaption></figure><div><span class="k">${tr('What it is','Wat het is')}</span><h4>${d.n}</h4><p>${d.what}</p><span class="k">${tr('How I use it','Hoe ik het gebruik')}</span><p>${d.how}</p></div>`;
      box.hidden=false;box.style.animation='none';box.offsetHeight;box.style.animation='';}
    lis.forEach(li=>{li.addEventListener('click',()=>show(li));li.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(li)}})});
  })();
  // colour picker
  (function(){
    const pk=document.querySelector('.thpick'),btn=document.querySelector('.thm');if(!pk)return;
    const mark=()=>pk.querySelectorAll('button[data-th]').forEach(b=>b.classList.toggle('on',(b.dataset.th||'')===(H.dataset.theme||'')));mark();
    if(btn)btn.addEventListener('click',e=>{e.stopPropagation();pk.hidden=!pk.hidden});
    pk.addEventListener('click',e=>{const b=e.target.closest('button[data-th]');if(!b)return;e.stopPropagation();
      const th=b.dataset.th;if(th)H.dataset.theme=th;else delete H.dataset.theme;
      try{localStorage.setItem('vr_theme3',th||'classic')}catch(_){}mark();H.dispatchEvent(new Event('vr-theme'))});
  })();
  // mobile menu
  (function(){
    const bt=document.querySelector('.burger'),mm=document.querySelector('.mmenu');if(!bt||!mm)return;
    const set=o=>{H.classList.toggle('mm-open',o);mm.setAttribute('aria-hidden',!o)};
    bt.addEventListener('click',e=>{e.stopPropagation();set(!H.classList.contains('mm-open'))});
    const col=mm.querySelector('.mm-col');if(col)col.addEventListener('click',e=>{e.stopPropagation();const pk=document.querySelector('.thpick');if(pk)pk.hidden=!pk.hidden});
  })();
  // scroll glow text
  (function(){
    glowWords=[];const p=document.querySelector('.bigtxt');if(!p)return;
    const walk=n=>{[...n.childNodes].forEach(c=>{
      if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const s=document.createElement('span');s.className='w';s.textContent=t;f.append(s)});c.replaceWith(f)}
      else if(c.nodeType===1&&!c.classList.contains('more'))walk(c)})};
    walk(p);glowWords=[...p.querySelectorAll('.w')];glowUpd();
  })();
  // copy-mail look
  document.querySelectorAll('.fsub').forEach(el=>{el.classList.add('copymail');el.title=tr('Click to copy','Klik om te kopiëren')});
  window.__clock&&window.__clock();window.__topWatch&&window.__topWatch();
}
initPage();

/* =========================================================
   page switching without reload: whip cut + swoosh
   ========================================================= */
const cache=new Map();
const fetchPage=url=>{if(!cache.has(url))cache.set(url,fetch(url).then(r=>{if(!r.ok)throw 0;return r.text()}));return cache.get(url)};
// warm up the cache on hover so the swap is instant
document.addEventListener('mouseover',e=>{const a=e.target.closest('a[href$=".html"]');if(a&&!a.target)fetchPage(a.getAttribute('href')).catch(()=>{})});

function samePage(url){const here=location.pathname.split('/').pop()||'index.html';return here===url}
async function go(url,push=true){
  let html;try{html=await fetchPage(url)}catch(_){location.href=url;return}
  const doc=new DOMParser().parseFromString(html,'text/html');
  const nPg=doc.getElementById('pg'),oPg=document.getElementById('pg');
  if(!nPg||!oPg){location.href=url;return}
  const swap=()=>{
    oPg.replaceWith(document.adoptNode(nPg));
    document.title=doc.title;
    if(push){history.pushState({url},'',url);try{sessionStorage.setItem('vr_nav_hist','1')}catch(_){}}
    H.classList.remove('mm-open','whip-out');
    scrollTo(0,0);initPage();window.__tlUpd&&window.__tlUpd();
  };
  if(document.startViewTransition&&!reduce){document.startViewTransition(swap)}
  else swap();
  H.classList.remove('flare');void H.offsetWidth;H.classList.add('flare');setTimeout(()=>H.classList.remove('flare'),700);
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href$=".html"]');if(!a)return;
  if(e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||e.defaultPrevented)return;
  const url=a.getAttribute('href');
  if(samePage(url)){e.preventDefault();return}
  e.preventDefault();
  if(!reduce)H.classList.add('whip-out');
  setTimeout(()=>go(url),reduce?0:170);
});
addEventListener('popstate',()=>{const url=location.pathname.split('/').pop()||'index.html';go(url,false)});
history.replaceState({url:location.pathname.split('/').pop()||'index.html'},'');
addEventListener('pageshow',e=>{if(e.persisted)H.classList.remove('whip-out')});
})();
