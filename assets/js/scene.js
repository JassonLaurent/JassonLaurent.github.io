/* A parametric, perspective-projected particle surface. No external renderer. */
(() => {
  const canvas = document.getElementById('field');
  const ctx = canvas.getContext('2d', {alpha:true});
  const hit = document.getElementById('object');
  const stage = document.getElementById('stage');
  const motion = document.getElementById('motion');
  const forms = [...document.querySelectorAll('[data-form]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2, {sin,cos,sqrt,min,max} = Math;
  let seed = 13541;
  const rand = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  let t = 1.95, yaw = .35, pitch = -.21, yTarget = yaw, pTarget = pitch;
  let form = 0, mix = 1, paused = reduced.matches, drag = null, visible = true, raf, last = 0;
  let quality = 1, minFrame = .031;
  const n = 12000;
  const pos = new Float32Array(n*3);
  const start = new Float32Array(n*3);
  const px = new Float32Array(n);
  const py = new Float32Array(n);
  const power = new Float32Array(n);
  const randA = new Float32Array(n), randB = new Float32Array(n);
  const geometries = [new Float32Array(n*3),new Float32Array(n*3),new Float32Array(n*3)];
  const gear = new Float32Array(n*3);
  geometries.push(gear);
  let phase = .41, easeAngle = 0, lean = 0, tilt = 0, leanAim = 0, tiltAim = 0;
  let lastForm = -1;
  let blocked = false;
  const scatter = [];
  const lines = [];
  for (let i=0; i<630; i++){
    const a = rand()*TAU, radius = 190 + rand()**2 * 310;
    scatter.push([a,radius,.25+rand()**3*1.8,rand()*Math.PI,rand()]);
  }
  for (let i=0;i<n;i++){
    let k = i*3;
    const a = randA[i] = rand(), b = randB[i] = rand();
    const speck = i>=9320;
    const u = speck ? a*TAU : ((i%155)/155 + b*.0008)*TAU;
    const v = speck ? Math.acos(2*b-1) : (Math.floor(i/155)+.5)/61*Math.PI;
    const twist = v + sin(3*u+v*4)*.13*sin(v) + cos(2*u-v*3)*.22*sin(v);
    const around = u + sin(2.2*v)*.62 + .23*cos(3*v-4*u);
    const r = (speck ? .55 + .51*rand()**.4 : 1-.045*cos(6*v+4*u)-.045*sin(3*v-2*u)) * 185;
    geometries[0].set([r*sin(twist)*cos(around),r*cos(twist),r*sin(twist)*sin(around)],k);
    let cx=((i%40)/39-.5)*262, cy=(Math.floor(i/40)%40/39-.5)*262, cz=131;
    if (i >= 9600){cx=262*(a-.5);cy=262*(b-.5);cz*=rand();}
    const face = Math.floor(i/1600)%6;
    if(face%2)cz*=-1;
    geometries[1].set(face<2?[cx,cy,cz]:face<4?[cz,cy,cx]:[cx,cz,cy],k);
    const s = speck ? a*TAU : i%155/155*TAU;
    const q = (speck ? b*TAU : Math.floor(i/155)/61*TAU) + 3*s;
    const tr = speck ? 59*rand() : 58+8*sin(5*s+q*2);
    geometries[2].set([(148+tr*cos(q))*cos(s),(148+tr*cos(q))*sin(s),tr*sin(q)],k);
    power[i] = (.28+.77*rand()**1.6)*(speck?.89:1);
  }
  // Twin gear faces, tooth flanks, hub and six spokes share one spindle.
  for(let i=0; i<n; i++){
    const a=randA[i], b=randB[i], k=i%360;
    const f=(k%24)/24;
    const outer=161+35*max(0,min(1,(f-.16)*8,(.84-f)*8));
    let angle=k/360*TAU, r=outer, z=0;
    if(i<6480){
      const face=Math.floor(i/360);
      r=127+(outer-127)*(face%9)/8;
      z=face<9?28:-28;
    }else if(i<8280){
      z=-28+(Math.floor(i/360)-18+1)*56/6;
    }else if(i<10380){
      angle=(i%6)*TAU/6+(a-.5)*.34;
      r=57+70*b;
      z=i%12<6?-25:25;
    }else{
      r=33+Math.floor((i-10380)/180)%5*7;
      angle=i%180*TAU/180;
      z=i<11180?35:-35;
    }
    gear.set([r*cos(angle),r*sin(angle),z],i*3);
  }
  // Spiraling strands around a spherical core.
  for (let j=0;j<30;j++){
    let a = rand()*TAU, b = rand()*TAU;
    const strand = [];
    for(let s=0;s<=126;s++){
      let u = s/126*TAU;
      let v = Math.PI/2 + .54*sin(u+a)+.48*cos(2*u+b);
      let r = 189 + 7*sin(3*u+a);
      strand.push([r*sin(v)*cos(u),r*cos(v),r*sin(v)*sin(u)]);
    }
    lines.push(strand);
  }
  const halo = document.createElement('canvas');
  halo.width=halo.height=96;
  const h=halo.getContext('2d');
  const radiance=h.createRadialGradient(48,48,0,48,48,48);
  [[0,'#fff7ca'],[.045,'#ffcf87'],[.1,'#ff8932cc'],[.25,'#ff5a1655'],[.55,'#fb440d1c'],[1,'#ed350000']].forEach(([p,c])=>radiance.addColorStop(p,c));
  h.fillStyle=radiance;h.fillRect(0,0,96,96);
  const glow = (x,y,r,alpha=1) => {ctx.globalAlpha=alpha;ctx.drawImage(halo,x-r,y-r,2*r,2*r)};
  function resize(){
    quality=min(1.52,canvas.clientWidth/1190*min(2.8,max(1.7,devicePixelRatio)));
    canvas.width=Math.round(1190*quality);canvas.height=Math.round(1040*quality);
    draw();
  }
  function draw(){
    const X = 610, Y = 481+sin(t*.92)*7;
    ctx.setTransform(quality,0,0,quality,0,0);
    ctx.clearRect(0,0,1190,1040);ctx.translate(X,Y);
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1;
    let fog = ctx.createRadialGradient(0,0,8,0,0,425);
    fog.addColorStop(0,'#ff4c061e');fog.addColorStop(.4,'#ff4a052a');fog.addColorStop(.7,'#fc4b0b0a');fog.addColorStop(1,'#aa330000');
    ctx.fillStyle=fog;ctx.fillRect(-425,-425,850,850);
    ctx.fillStyle='#ff702a';
    for(const [a,r,w,offset,temp] of scatter){
      const angle=a+t*.045*(temp-.5), x=r*cos(angle)*1.27, y=r*sin(angle)*.91;
      const alpha = (.45+.4*cos(t*temp*2+offset*7))*min(1,(500-r)/155)*min(1,max(0,(285-y)/96));
      if(alpha<=.02)continue;
      ctx.globalAlpha=alpha;
      ctx.fillRect(x,y,w*1.45,w*1.45);
      if (w>1.63) glow(x,y,w*6,alpha*.73);
    }
    ctx.globalAlpha=1;
    // Ellipses and orbiting beacons in separate planes.
    for(let j=0;j<3;j++){
      const ax=[287,257,312][j], ay=[98,153,69][j], theta=[-.32,.46,-.61][j]+.1*sin(t*.19+j);
      ctx.beginPath();ctx.ellipse(0,0,ax,ay,theta,0,TAU);
      ctx.strokeStyle=['#fc864c89','#ff945532','#ff712946'][j];ctx.lineWidth=.82;ctx.stroke();
      const u=(j-.8)*1.8+t*(j===2?-.24:.37);
      const x=ax*cos(u)*cos(theta)-ay*sin(u)*sin(theta),y=ax*cos(u)*sin(theta)+ay*sin(u)*cos(theta);
      glow(x,y,25,1);glow(x,y,9,1);
    }
    ctx.globalAlpha=1;
    const rotate = yaw + phase+lean, spin = pitch + sin(t*.29)*.19+tilt, roll = -.29+.11*sin(t*.24)+easeAngle;
    const ya=cos(rotate),yb=sin(rotate),xa=cos(spin),xb=sin(spin),za=cos(roll),zb=sin(roll);
    const m0=za*ya-zb*xb*yb, m1=-zb*xa, m2=za*yb+zb*xb*ya,
          m3=zb*ya+za*xb*yb, m4=za*xa, m5=zb*yb-za*xb*ya,
          m6=-xa*yb, m7=xb, m8=xa*ya;
    const morph = mix*mix*(3-2*mix), target = geometries[form];
    const spread = sin(mix*Math.PI)*120;
    if(form===0 && mix>.6){
      ctx.lineWidth=.88;
      for(let j=0;j<lines.length;j++){
        ctx.beginPath();
        const l=lines[j];
        for(let k=0;k<l.length;k++){
          const p=l[k],x=p[0],y=p[1],z=p[2],d=1100/(1100-x*m6-y*m7-z*m8);
          const u=d*(m0*x+m1*y+m2*z),v=d*(m3*x+m4*y+m5*z);
          if(!k)ctx.moveTo(u,v);else ctx.lineTo(u,v);
        }
        ctx.strokeStyle=j%5===0?'#ff874d':'#fb5207';
        ctx.globalAlpha=(mix-.6)*2.5*(.11+.13*(.5+.5*sin(t+j)));ctx.stroke();
      }
    }
    const stable=mix===1;
    if(stable && lastForm!==form){pos.set(target);lastForm=form}
    for(let i=0,k=0;i<n;i++,k+=3){
      if(!stable){
      pos[k] = target[k]*morph + start[k]*(1-morph) + (randA[i]-.5)*spread;
      pos[k+1] = target[k+1]*morph + start[k+1]*(1-morph) + (randB[i]-.5)*spread;
      pos[k+2] = target[k+2]*morph + start[k+2]*(1-morph);
      }
      const x=pos[k],y=pos[k+1],z=pos[k+2];
      const depth=x*m6+y*m7+z*m8, d=1100/(1100-depth);
      const u=px[i]=(x*m0+y*m1+z*m2)*d, v=py[i]=(x*m3+y*m4+z*m5)*d;
      const flicker=.76+.24*sin(i*.086+t*1.7);
      const intensity=min(1,(.85+depth*.0028)*power[i]*flicker+.085);
      const w=(.64+power[i]*1.92)*d;
      ctx.globalAlpha=intensity;
      ctx.fillStyle=i%11===0?'#ffcd8c':i%3===0?'#ff8632':'#ff4a0b';
      ctx.fillRect(u-w/2,v-w/2,w,w);
      if(i%43===1)glow(u,v,10+15*power[i],intensity*.94);
    }
    if(form===3 && mix>.7){
      ctx.strokeStyle='#ff7b29';ctx.lineWidth=1.45;ctx.globalAlpha=.7;
      ctx.beginPath();
      for(const base of [0,2880,3240,6120]){
        ctx.moveTo(px[base],py[base]);
        for(let k=base+1;k<base+360;k++)ctx.lineTo(px[k],py[k]);
        ctx.closePath();
      }
      for(let k=0;k<360;k+=6){
        ctx.moveTo(px[k+2880],py[k+2880]);ctx.lineTo(px[k+6120],py[k+6120]);
      }
      ctx.stroke();
    }
    if((form===0||form===2) && mix>.75){
      ctx.strokeStyle='#ff5912';ctx.lineWidth=.82;
      ctx.globalAlpha=.29*(mix-.75)*4;
      ctx.beginPath();
      for(let i=0;i<9300;i+=155){
        ctx.moveTo(px[i],py[i]);
        for(let j=i+1;j<i+155;j++)ctx.lineTo(px[j],py[j]);
        ctx.closePath();
      }
      ctx.stroke();
    }
    // Specular nodes and sparse interconnections between neighboring points.
    ctx.lineWidth=.75;ctx.strokeStyle='#ff9d62';
    for(let i=9320;i<12000;i+=17){
      const pulse=.55+.45*sin(t*1.45+i);
      if (pulse>.74) glow(px[i],py[i],19+8*pulse,.85);
      ctx.globalAlpha=.095+.21*pulse;
      ctx.beginPath();
      for(let j=9320;j<i;j+=43){
        const dx=px[i]-px[j],dy=py[i]-py[j];
        if(dx*dx+dy*dy<3600){ctx.moveTo(px[i],py[i]);ctx.lineTo(px[j],py[j]);}
      }
      ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
  function tick(now){
    raf=0;
    if(blocked||paused||!visible||document.hidden)return;
    const dt=min(.055,(now-last)/1000);
    if(dt>minFrame){
      const top=performance.now();
      last=now;
      if(!drag){
        t+=dt;
        if(form===3)easeAngle+=dt*.27;
        else phase+=dt*.211;
      }
      lean+=(leanAim-lean)*(1-Math.exp(-dt*4));
      tilt+=(tiltAim-tilt)*(1-Math.exp(-dt*4));
      mix=min(1,mix+dt*.86);
      const ease = 1-Math.exp(-dt*10);
      yaw+=(yTarget-yaw)*ease;pitch+=(pTarget-pitch)*ease;
      draw();
      minFrame = performance.now()-top>25 ? .048 : .031;
    }
    raf=requestAnimationFrame(tick);
  }
  function wake(){if(!raf&&!blocked&&visible&&!document.hidden&&!paused){last=performance.now();raf=requestAnimationFrame(tick)}}
  function pause(v){
    paused=v;motion.title=v?'Play animation':'Pause animation';
    motion.setAttribute('aria-label',motion.title);
    motion.querySelector('use').setAttribute('href',v?'#play':'#pause');
    document.body.classList.toggle('paused',v);
    if(v){mix=1;draw()}else wake();
  }
  motion.addEventListener('click',()=>pause(!paused));
  forms.forEach((b,i)=>b.addEventListener('click',()=>{
    if(i===form)return;
    start.set(pos);mix=paused?1:0;form=i;lastForm=-1;
    if(i===3 || i===2){
      const a=(yaw+phase-.44)%TAU;
      yTarget=yaw-a+(a>Math.PI?TAU:a< -Math.PI?-TAU:0);
      pTarget=-.26;
      if(paused){yaw=yTarget;pitch=pTarget}
    }
    forms.forEach((bt,j)=>bt.setAttribute('aria-pressed',String(i===j)));draw();wake();
  }));
  function adjust(dx,dy){
    yTarget+=dx;pTarget-=dy;
    if(paused){yaw=yTarget;pitch=pTarget;draw()}
  }
  hit.onpointerleave=()=>{leanAim=tiltAim=0};
  hit.onpointerdown=e=>{drag=[e.clientX,e.clientY];hit.setPointerCapture(e.pointerId)};
  hit.onpointermove=e=>{
    if(!drag){
      if(e.pointerType==='mouse'&&!paused){
        const b=hit.getBoundingClientRect();
        leanAim=((e.clientX-b.left)/b.width-.5)*.62;
        tiltAim=(.5-(e.clientY-b.top)/b.height)*.56;
      }
      return;
    }
    const scale=4.8/hit.clientWidth;
    adjust((e.clientX-drag[0])*scale,(e.clientY-drag[1])*scale);drag=[e.clientX,e.clientY];
  };
  hit.onlostpointercapture=hit.onpointercancel=hit.onpointerup=()=>{drag=null};
  hit.onkeydown=e=>{
    if(e.code==='Space'){e.preventDefault();pause(!paused)}
    if(e.key.startsWith('Arrow')){
      e.preventDefault();
      adjust(e.key==='ArrowLeft'?-.23:e.key==='ArrowRight'?.23:0,e.key==='ArrowUp'?-.23:e.key==='ArrowDown'?.23:0);
    }
  };
  // Stop rendering behind modals and while outside the viewport.
  const modals=new MutationObserver(()=>{
    blocked=!!document.querySelector('dialog[open]');
    if(!blocked)wake();
  });
  document.querySelectorAll('dialog').forEach(d=>modals.observe(d,{attributes:true,attributeFilter:['open']}));
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;wake()}).observe(stage);
  document.addEventListener('visibilitychange',wake);
  reduced.addEventListener('change',()=>pause(reduced.matches));
  resize();pause(paused);
})();
