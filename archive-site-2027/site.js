const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* page transitions */
(function(){const pt=document.querySelector('.pt');if(!pt||reduce)return;
  addEventListener('pageshow',e=>{if(e.persisted){pt.classList.remove('in','go');}});
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');if(!a)return;
    const href=a.getAttribute('href');
    if(!href||href.startsWith('#')||href.startsWith('mailto:')||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;
    const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;
    if(u.pathname===location.pathname&&u.hash)return;
    e.preventDefault();pt.style.opacity='0';pt.classList.add('in');requestAnimationFrame(()=>{pt.style.opacity='';});
    setTimeout(()=>{location.href=a.href;},520);
  });
  document.querySelectorAll('a.totop').forEach(t=>t.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'});}));
})();

/* mobile menu */
(function(){const b=document.querySelector('.menu-btn'),n=document.querySelector('nav');
  if(b)b.addEventListener('click',()=>{n.classList.toggle('open');b.textContent=n.classList.contains('open')?'Close':'Menu';});})();

/* clock */
(function(){const c=document.getElementById('clock');if(!c)return;
  const t=()=>{c.textContent='Rotterdam '+new Date().toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Amsterdam'});};
  t();setInterval(t,20000);})();

/* reveal on scroll */
(function(){const els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return;}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
  els.forEach(e=>io.observe(e));})();

/* video modal */
(function(){const dl=document.getElementById('dlg');if(!dl)return;const v=dl.querySelector('video');
  document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>{dl.showModal();v.play().catch(()=>{});}));
  dl.querySelector('.x').onclick=()=>dl.close();
  dl.addEventListener('click',e=>{if(e.target===dl)dl.close();});
  dl.addEventListener('close',()=>v.pause());})();

/* spiral gallery */
(function(){
  const st=document.getElementById('stage');if(!st)return;
  const sec=st.parentElement,N=innerWidth<700?20:30,cards=[];let vis=false,rot=0,vel=0,lastY=scrollY;
  for(let i=0;i<N;i++){const el=document.createElement('div');el.className='card';el.style.backgroundImage=`url(assets/card${(i%14)+1}.jpg)`;
    el.addEventListener('click',()=>document.querySelector('[data-play]').click());st.appendChild(el);cards.push(el);}
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;}).observe(sec);
  function f(){
    if(vis){
      const W=innerWidth,H=sec.clientHeight,mob=W<700;
      const R=mob?W*.36:Math.min(W*.24,370), step=2*Math.PI/(mob?11:13), dy=mob?18:20, span=N*dy;
      if(!reduce)rot+=.0028+vel; vel*=.9;
      for(let i=0;i<N;i++){
        const ang=i*step+rot;
        let y=((i*dy - rot/step*dy) % span + span) % span - span/2;
        const front=Math.cos(ang);
        const fade=Math.min(1,(span/2-Math.abs(y))/(dy*4));
        cards[i].style.opacity=(Math.max(0,fade)*(.35+.65*(front*.5+.5))).toFixed(3);
        cards[i].style.zIndex=Math.round(front*100)+100;
        cards[i].style.transform=`translateY(${y}px) rotateY(${ang}rad) translateZ(${R}px)`;
      }
      st.style.transform=`translateY(${mob?150:50}px) rotateX(-10deg)`;
    }
    requestAnimationFrame(f);}
  requestAnimationFrame(f);
})();

/* 3D photo (info) — moves with scroll */
(function(){
  const box=document.getElementById('p3d');if(!box)return;
  const cv=box.querySelector('canvas'),img=box.querySelector('img'),gl=cv.getContext('webgl',{premultipliedAlpha:false});
  if(!gl)return;
  const vs='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}';
  const fs=`precision mediump float;varying vec2 v;uniform sampler2D I,D;uniform vec2 o;uniform float z;
    void main(){vec2 uv=(v-.5)/z+.5;float d=texture2D(D,uv).r;vec2 q=uv+o*(d-.35);
      gl_FragColor=texture2D(I,clamp(q,0.,1.));}`;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x;};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  function tex(unit,im){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);}
  const dep=new Image();let ready=0;
  const go=()=>{if(++ready<2)return;tex(0,img);tex(1,dep);gl.uniform1i(gl.getUniformLocation(pr,'I'),0);gl.uniform1i(gl.getUniformLocation(pr,'D'),1);box.classList.add('gl');loop();};
  if(img.complete&&img.naturalWidth)go();else img.addEventListener('load',go);
  dep.onload=go;dep.src='assets/renzo-depth.jpg';
  const uo=gl.getUniformLocation(pr,'o'),uz=gl.getUniformLocation(pr,'z');let t=0,sp=0;
  function loop(){
    const r=box.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
    if(r.bottom>0&&r.top<innerHeight){
      const w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h);}
      const p=Math.max(-1,Math.min(1,((r.top+r.height/2)-innerHeight/2)/(innerHeight*.6)));
      sp+=(p-sp)*.08;if(!reduce)t+=.01;
      const sx=Math.sin(t)*.006, sy=Math.cos(t*.8)*.004;
      gl.uniform2f(uo,-sp*.045+sx,-sp*.03+sy);gl.uniform1f(uz,1.07);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      box.style.transform=`rotateY(${sp*9}deg) rotateX(${-sp*5}deg) translateY(${sp*-20}px)`;
    }
    requestAnimationFrame(loop);}
})();

/* loading bar */
(function(){const b=document.getElementById('bar');if(!b)return;const p=document.getElementById('pct');
  const s=new Date('2026-06-01'),e=new Date('2027-06-01');const v=Math.max(8,Math.min(96,Math.round((Date.now()-s)/(e-s)*100)));
  setTimeout(()=>{b.style.width=v+'%';let k=0;const id=setInterval(()=>{k++;p.textContent=Math.round(v*k/45)+'%';if(k>=45)clearInterval(id);},40);},400);})();
