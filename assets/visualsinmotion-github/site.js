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

/* blade strokes (auto, not interactive) */
(function(){
  const VAR={
    home:{mob:[[[-.2,.02],[.5,-.02],[1.15,.34]],[[-.2,.98],[.5,1.02],[1.15,.66]]],
          desk:[[[-.08,0],[.48,.02],[.98,.56]],[[-.08,1],[.48,.98],[.98,.44]]],n:32,hair:true},
    portfolio:{desk:[[[1.1,.05],[.6,.2],[.35,1.1]],[[1.1,.35],[.75,.45],[.6,1.1]]],mob:[[[1.2,.05],[.6,.25],[.4,1.1]]],n:24,hair:true},
    info:{desk:[[[-.1,.95],[.02,.15],[.3,-.08]],[[1.06,.75],[.9,.05],[.62,-.06]]],mob:[[[1.15,.8],[.85,.05],[.45,-.06]]],n:22,hair:false},
    service:{desk:[[[.3,-.1],[.6,.5],[1.1,.95]],[[.35,1.1],[.65,.5],[1.1,.05]]],mob:[[[.1,-.1],[.6,.5],[1.2,.9]],[[.1,1.1],[.6,.5],[1.2,.1]]],n:22,hair:true},
    notfound:{desk:[[[-.08,.02],[.5,.05],[1.08,.5]],[[-.08,.98],[.5,.95],[1.08,.5]]],mob:[[[-.2,.05],[.5,0],[1.2,.4]],[[-.2,.95],[.5,1],[1.2,.6]]],n:30,hair:true},
    contact:{desk:[[[1.08,-.06],[.55,-.02],[.02,.3]],[[1.08,.62],[.55,.6],[.02,.36]]],mob:[[[1.2,.02],[.5,-.02],[-.15,.34]],[[1.2,.98],[.5,1.02],[-.15,.66]]],n:26,hair:true}
  };
  function rnd(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
  function q(p0,p1,p2,u){const a=1-u;return [a*a*p0[0]+2*a*u*p1[0]+u*u*p2[0],a*a*p0[1]+2*a*u*p1[1]+u*u*p2[1]];}
  function blade(g,p0,p1,p2,t0,t1,w,alpha,col){
    const N=80,L=[],R=[];
    for(let i=0;i<=N;i++){const u=t0+(t1-t0)*i/N,a=q(p0,p1,p2,u),b=q(p0,p1,p2,Math.min(1,u+.001));
      let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
      const k=i/N,ww=w*Math.pow(Math.sin(Math.PI*k),1.6)*(k<.5?1:.6+.4*(1-k)*2);
      L.push([a[0]-dy*ww,a[1]+dx*ww]);R.push([a[0]+dy*ww*.25,a[1]-dx*ww*.25]);}
    g.beginPath();g.moveTo(L[0][0],L[0][1]);L.forEach(p=>g.lineTo(p[0],p[1]));for(let i=R.length-1;i>=0;i--)g.lineTo(R[i][0],R[i][1]);g.closePath();
    g.fillStyle=col;g.globalAlpha=alpha;g.fill();g.globalAlpha=1;}
  document.querySelectorAll('canvas.blades').forEach((c,ci)=>{
    const x=c.getContext('2d'),V=VAR[c.dataset.v||'home'];let W,H,D,off,t=ci*2,vis=true;
    function build(){
      const d=Math.min(devicePixelRatio||1,innerWidth<700?1.5:2);W=c.clientWidth;H=c.clientHeight;D=d;c.width=W*d;c.height=H*d;
      off=document.createElement('canvas');off.width=W*1.3*d;off.height=H*1.3*d;const g=off.getContext('2d');g.scale(d,d);
      const r=rnd(42+ci*7),mob=W<700,ox=W*.15,oy=H*.15,P=p=>[ox+p[0]*W,oy+p[1]*H];
      for(const gr0 of (mob?V.mob:V.desk)){const gr={p0:P(gr0[0]),p1:P(gr0[1]),p2:P(gr0[2])};
        for(let k=0;k<V.n;k++){
          const j=(r()-.5)*H*.09,jx=(r()-.5)*W*.05;
          const p0=[gr.p0[0]+jx,gr.p0[1]+j*1.4],p1=[gr.p1[0]+jx*.5,gr.p1[1]+j],p2=[gr.p2[0],gr.p2[1]+j*.15];
          const t0=.08+r()*.55,t1=Math.min(1,t0+.12+r()*.42),w=(mob?2:3)+r()*(mob?10:17);
          for(let s=0;s<3;s++)blade(g,[p0[0],p0[1]+s*1.6],p1,p2,t0,t1,w*(1+s*.3),.04,'#1b1f24');
          blade(g,p0,p1,p2,t0+.02,t1-.02,w*.55,.35+r()*.45,'#14171b');}
        if(V.hair){g.strokeStyle='#2a2e33';g.lineWidth=.8;
          for(let k=0;k<5;k++){g.globalAlpha=.25+r()*.5;const j=(r()-.5)*H*.04;g.beginPath();
            const s=q(gr.p0,gr.p1,gr.p2,.25+r()*.3);g.moveTo(s[0],s[1]+j);
            for(let u=.3;u<=1.16;u+=.02){const p=q(gr.p0,gr.p1,gr.p2,u);g.lineTo(p[0],p[1]+j);}g.stroke();}
          g.globalAlpha=1;}
      }}
    const paint=()=>{x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.drawImage(off,-W*.15,-H*.15,W*1.3,H*1.3);};
    build();paint();addEventListener('resize',()=>{clearTimeout(c._t);c._t=setTimeout(()=>{build();paint();},150);});
  });
})();

/* halftone swirl (static) */
(function(){
  document.querySelectorAll('canvas.halftone').forEach(c=>{
    const x=c.getContext('2d');
    function build(){
      const d=Math.min(devicePixelRatio||1,2),W=c.clientWidth,H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
      const mob=W<700,cell=mob?6:7,cx=W*(mob?.55:.58),cy=H*(mob?.5:.48),S=Math.min(W,H);
      let seed=5;const rr=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
      x.fillStyle='#0b0b0b';
      for(let y=cell/2;y<H;y+=cell)for(let xx=cell/2;xx<W;xx+=cell){
        const dx=(xx-cx)/S,dy=(y-cy)/S,r=Math.hypot(dx,dy*1.25)+1e-4,a=Math.atan2(dy*1.25,dx);
        let v=.5+.5*Math.sin(a+Math.log(r)*5.2+Math.sin(a*2+r*6)*.6);v=Math.pow(v,1.6);
        const core=Math.exp(-r*r/.012),env=Math.exp(-Math.pow(r/.62,3));
        let dark=Math.min(1,v*.85+core*1.1)*env;
        dark*=Math.min(1,xx/(W*.25));dark+=(rr()-.5)*.12;
        if(dark<.06)continue;
        const s=cell*Math.min(1,Math.pow(dark,.85))*.95;
        if(rr()<.5)x.fillRect(xx-s/2,y-s/2,s,s);else{x.beginPath();x.arc(xx,y,s/2,0,6.283);x.fill();}
      }
    }
    build();addEventListener('resize',()=>{clearTimeout(c._t);c._t=setTimeout(build,250);});
  });
})();

/* flow lines — static image of streamlines around vortices */
(function(){
  function rnd(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
  document.querySelectorAll('canvas.flow').forEach((c,ci)=>{
    const x=c.getContext('2d');
    function build(){
      const d=Math.min(devicePixelRatio||1,2),W=c.clientWidth,H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
      x.fillStyle='#fff';x.fillRect(0,0,W,H);
      const r=rnd(11+ci*5),mob=W<700,S=Math.min(W,H);
      const V=[];const n=mob?3:5;for(let i=0;i<n;i++)V.push({x:(.12+r()*.76)*W,y:(.15+r()*.7)*H,s:(r()<.5?-1:1)*(.6+r()*.8),R:(.12+r()*.1)*S});
      const vel=(px,py)=>{let vx=.35,vy=.12;for(const v of V){const dx=px-v.x,dy=py-v.y,f=v.s*v.R*v.R/(dx*dx+dy*dy+v.R*v.R*.35);vx+=-dy/v.R*f;vy+=dx/v.R*f;}return [vx,vy];};
      x.lineCap='round';
      const N=mob?900:2200;
      for(let i=0;i<N;i++){
        let px=r()*W,py=r()*H;const steps=60+r()*160|0;
        x.globalAlpha=.25+r()*.5;x.strokeStyle='#161616';x.lineWidth=.5+r()*.5;x.beginPath();x.moveTo(px,py);
        for(let s=0;s<steps;s++){const v=vel(px,py),l=Math.hypot(v[0],v[1])||1;px+=v[0]/l*2.2;py+=v[1]/l*2.2;if(px<-10||px>W+10||py<-10||py>H+10)break;x.lineTo(px,py);}
        x.stroke();
        if(r()<.35){x.globalAlpha=.9;x.fillStyle='#0b0b0b';x.beginPath();x.arc(px,py,.9+r()*.8,0,6.283);x.fill();}
      }
      x.globalAlpha=1;x.fillStyle='#0b0b0b';
      for(const v of V){if(r()<.6){x.beginPath();x.arc(v.x,v.y,S*.012,0,6.283);x.fill();}}
    }
    build();addEventListener('resize',()=>{clearTimeout(c._t);c._t=setTimeout(build,250);});
  });
})();

/* hair clouds (auto) — thousands of fine strands */
(function(){
  const VAR={
    info:{desk:[[.82,.32,.2]],mob:[[.7,.25,.32]]},
    service:{desk:[[.66,.42,.2],[.84,.62,.14]],mob:[[.6,.35,.3]]},
    contact:{desk:[[.18,.28,.16],[.82,.24,.17]],mob:[[.75,.22,.28]]}
  };
  function rnd(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
  document.querySelectorAll('canvas.hair').forEach((c,ci)=>{
    const x=c.getContext('2d'),cfg=VAR[c.dataset.v]||VAR.info;let W,H,D,off,t=ci,vis=true;
    function build(){
      const d=Math.min(devicePixelRatio||1,innerWidth<700?1.5:2);W=c.clientWidth;H=c.clientHeight;D=d;c.width=W*d;c.height=H*d;
      off=document.createElement('canvas');off.width=W*1.2*d;off.height=H*1.2*d;const g=off.getContext('2d');g.scale(d,d);g.translate(W*.1,H*.1);
      const r=rnd(21+ci*9),mob=W<700,blobs=mob?cfg.mob:cfg.desk,S=Math.min(W,H)*1.4;
      g.strokeStyle='#121212';g.lineCap='round';
      for(const [bx,by,br] of blobs){
        const cx=bx*W,cy=by*H,R=br*S;
        // swirl centres inside the blob give the looping holes
        const holes=[0,1,2].map(()=>({x:cx+(r()-.5)*R*1.1,y:cy+(r()-.5)*R*1.1,s:r()<.5?-1:1}));
        const N=mob?900:1800;
        for(let k=0;k<N;k++){
          const a0=r()*6.283,rr=R*Math.sqrt(r());let px=cx+Math.cos(a0)*rr,py=cy+Math.sin(a0)*rr;
          g.globalAlpha=.035+r()*.09;g.lineWidth=.5+r()*.7;g.beginPath();g.moveTo(px,py);
          const steps=30+r()*70|0;
          for(let s=0;s<steps;s++){
            let vx=0,vy=0;for(const h of holes){const dx=px-h.x,dy=py-h.y,d2=dx*dx+dy*dy+R*R*.02;vx+=-dy*h.s/d2;vy+=dx*h.s/d2;}
            const l=Math.hypot(vx,vy)||1;px+=vx/l*2.4+(r()-.5)*.6;py+=vy/l*2.4+(r()-.5)*.6;
            const dd=Math.hypot(px-cx,py-cy);if(dd>R*1.25)break;
            g.lineTo(px,py);}
          g.stroke();}
        // a few long wisps escaping the cloud
        for(let k=0;k<(mob?20:40);k++){const a=r()*6.283;g.globalAlpha=.1+r()*.2;g.lineWidth=.6;g.beginPath();
          let px=cx+Math.cos(a)*R*.8,py=cy+Math.sin(a)*R*.8;g.moveTo(px,py);const bend=(r()-.5)*.03;let ang=a;
          for(let s=0;s<60;s++){ang+=bend;px+=Math.cos(ang)*4;py+=Math.sin(ang)*4;g.lineTo(px,py);}g.stroke();}
      }
      g.globalAlpha=1;}
    build();addEventListener('resize',()=>{clearTimeout(c._t);c._t=setTimeout(build,200);});
    const paint=()=>{x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.drawImage(off,-W*.1,-H*.1,W*1.2,H*1.2);};
    paint();addEventListener('resize',()=>setTimeout(paint,260));
  });
})();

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
