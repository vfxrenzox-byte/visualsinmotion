// Visuals Renzo — site effects.
// Pages switch without a full reload (fetch + swap) with a whip cut.
(function(){
const H=document.documentElement;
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

/* ---------- live Rotterdam time ---------- */
(function(){
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit'});
  const t=()=>{const now=fmt.format(new Date());
    document.querySelectorAll('.ltime').forEach(e=>e.textContent=`It's ${now} in Rotterdam`);
    document.querySelectorAll('.ltime-s').forEach(e=>e.textContent=now)};
  window.__clock=t;t();setInterval(t,15000);
})();

/* ---------- lightbox (delegated) ---------- */
(function(){
  const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt=""><span class="lbx">Close ✕</span>';document.body.appendChild(lb);
  const im=lb.querySelector('img');const close=()=>lb.classList.remove('open');
  document.addEventListener('click',e=>{const t=e.target.closest('.tooldetail img');if(t){im.src=t.src;lb.classList.add('open')}});
  lb.addEventListener('click',close);addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();

/* ---------- copy-email toast ---------- */
const toast=document.createElement('div');toast.className='toast';toast.textContent='Copied! ✓  vfxrenzox@gmail.com';document.body.appendChild(toast);let toastTm;
document.addEventListener('click',e=>{
  const el=e.target.closest('.fsub, .copydc');if(!el)return;e.preventDefault();
  const dc=el.classList.contains('copydc');const mail=dc?el.dataset.copy:'vfxrenzox@gmail.com';
  toast.textContent=dc?'Copied! ✓  Discord: '+mail:'Copied! ✓  '+mail;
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
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;d.classList.remove('hide')},{passive:true});
  document.addEventListener('mouseleave',()=>d.classList.add('hide'));
  addEventListener('mousedown',()=>s=.8);addEventListener('mouseup',()=>s=1);
  (function loop(){const dx=x-cx;cx+=dx*.28;cy+=(y-cy)*.28;r+=dx*.08+(d.classList.contains('link')?1.2:0);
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
function glowUpd(){const lim=innerHeight*.82;glowWords.forEach(w=>w.classList.toggle('lit',w.getBoundingClientRect().top<lim))}
addEventListener('scroll',glowUpd,{passive:true});addEventListener('resize',glowUpd);

/* =========================================================
   per-page setup (runs on load and after every page swap)
   ========================================================= */
function initPage(){
  // hover video previews
  document.querySelectorAll('.it video').forEach(v=>{
    v.removeAttribute('autoplay');v.pause();const it=v.closest('.it');
    it.addEventListener('mouseenter',()=>{v.play().catch(()=>{})});it.addEventListener('mouseleave',()=>{v.pause()});
  });
  // easter egg: 5 fast clicks on the menu logo
  (function(){
    const lg=document.querySelector('.nav .logo');if(!lg)return;let n=0,tm;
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
      ae:{n:'After Effects',what:'Adobe software for motion graphics and VFX. You build animations in layers on a timeline and add effects, tracking and compositing.',
          how:'I use it for titles, transitions, motion design and VFX shots. Everything that moves on top of a video.',img:'assets/ae-balls.jpg',cap:'Example: 3D balls animation, inside After Effects'},
      td:{n:'TouchDesigner',what:'Node-based software for real-time visuals. You connect boxes (nodes) together, and the image reacts live to music, a camera or sensors.',
          how:'I use it for audio-reactive visuals and interactive installations, like hand tracking and projections.',img:'assets/earth.jpg',cap:'Example: Earth, an interactive space scene'}
    };
    const lis=document.querySelectorAll('.toolrow li[data-tool]');
    function show(li){const d=T[li.dataset.tool];if(!d)return;
      if(li.classList.contains('on')){li.classList.remove('on');box.hidden=true;return}
      lis.forEach(x=>x.classList.toggle('on',x===li));
      box.innerHTML=`<figure><img src="${d.img}" alt=""><figcaption>${d.cap}</figcaption></figure><div><span class="k">What it is</span><h4>${d.n}</h4><p>${d.what}</p><span class="k">How I use it</span><p>${d.how}</p></div>`;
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
      try{localStorage.setItem('vr_theme2',th||'classic')}catch(_){}mark()});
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
  document.querySelectorAll('.fsub').forEach(el=>{el.classList.add('copymail');el.title='Click to copy'});
  window.__clock&&window.__clock();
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
    if(push)history.pushState({url},'',url);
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
