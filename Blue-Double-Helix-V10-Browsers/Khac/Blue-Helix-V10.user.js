// ==UserScript==
// @name         Blue Double Helix V10
// @namespace    local.bluehelix.v10
// @version      10.0.0
// @description  Hai dải xoắn xanh V10 với thiết lập mặc định. Không gửi dữ liệu ra ngoài.
// @match        http://*/*
// @match        https://*/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==

(() => {
  'use strict';
  // Independent fallback for browsers with a compatible userscript manager.
  const prefs = { enabled:true, width:12, length:550, gap:5 };
  const localHelix = {
    alive: () => true,
    watch(update) {
      const reload = () => update(prefs);
      reload();
      return {reload};
    }
  };

// Blue Double Helix V10. Distances use CSS pixels, timing uses milliseconds.
(() => {
  'use strict';
  const MAX_POINTS = 300, LIFETIME = 1800, WAVE = .065, ROTATION = .003;
  const clamp = x => Math.max(0, Math.min(1, x));
  const stops = [[0,140,245,255],[.22,20,210,255],[.50,15,140,255],[.78,25,85,255],[1,20,35,210]];
  const palette = Array.from({length:256}, (_,i) => {
    const f = i / 255;
    let j=0;
    while (j < stops.length-2 && f > stops[j+1][0]) j++;
    const a=stops[j], b=stops[j+1];
    let u=clamp((f-a[0])/(b[0]-a[0]));
    u=u*u*(3-2*u);
    return 'rgb('+a.slice(1).map((v,k)=>Math.round(v+(b[k+1]-v)*u)).join(',')+')';
  });

  // Both the toolbar preview and the on-page trail use the same two strands.
  function draw(ctx, shape, opts, time, originX=0, originY=0) {
    if (shape.length<2) return;
    ctx.save();
    ctx.translate(-originX,-originY);
    ctx.globalCompositeOperation='lighter';
    ctx.lineCap='butt'; ctx.lineJoin='round';
    const line=[];
    for (const side of [1,-1]) {
      for (let i=0;i<shape.length;i++) {
        const p=shape[i], ease=1-Math.exp(-p.d/18);
        const offset=side*p.taper*(opts.width*.5*Math.sin(p.d*WAVE-time*ROTATION)*ease+opts.gap*.5*(1-ease));
        line[i]={x:p.x+p.nx*offset,y:p.y+p.ny*offset};
      }
      // Traverse small groups of cubic segments in a single path to avoid
      // bright dots at individual sample joins and reduce canvas draw calls.
      for (let start=0;start<line.length-1;start+=4) {
        const end=Math.min(start+4,line.length-1);
        const p=shape[start], q=shape[end], alpha=(p.alpha+q.alpha)*.5;
        if (alpha<.004) continue;
        const taper=(p.taper+q.taper)*.5;
        ctx.beginPath();
        ctx.moveTo(line[start].x,line[start].y);
        for (let i=start;i<end;i++) {
          const b=line[Math.max(0,i-1)],a=line[i],z=line[i+1],r=line[Math.min(line.length-1,i+2)];
          ctx.bezierCurveTo(a.x+(z.x-b.x)/6,a.y+(z.y-b.y)/6,
                            z.x-(r.x-a.x)/6,z.y-(r.y-a.y)/6,z.x,z.y);
        }
        ctx.strokeStyle=palette[Math.round((p.f+q.f)*127.5)];
        ctx.lineWidth=7*taper+.2; ctx.globalAlpha=alpha*.07; ctx.stroke();
        ctx.lineWidth=3.5*taper+.1; ctx.globalAlpha=alpha*.14; ctx.stroke();
        ctx.lineWidth=1.5*taper+.08; ctx.globalAlpha=alpha*.98; ctx.stroke();
      }
    }
    ctx.restore();
  }

  function createPath() {
    let points=[], head=null, distance=0, remainder=0;
    function clear() {
      head=null; points=[]; distance=0; remainder=0;
    }
    function add(x,y,t,length) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (!head || t-head.t>=LIFETIME) {
        clear(); head={x,y,t,s:0}; points=[head]; return;
      }
      const spacing=length/(MAX_POINTS-1);
      const dx=x-head.x, dy=y-head.y, len=Math.hypot(dx,dy);
      if (len<.01) return;
      const count=Math.floor((remainder+len)/spacing);
      for (let i=Math.max(0,count-MAX_POINTS);i<count;i++) {
        const d=(i+1)*spacing-remainder, f=d/len;
        points.push({x:head.x+dx*f,y:head.y+dy*f,t:head.t+(t-head.t)*f,s:distance+d});
      }
      remainder=(remainder+len)%spacing;
      distance+=len;
      head={x,y,t,s:distance};
      if (points.length>=MAX_POINTS) points.splice(0,points.length-MAX_POINTS+1);
    }
    function sample(time, length) {
      if (!head || time-head.t>=LIFETIME) { clear(); return []; }
      points=points.filter(p=>time-p.t<LIFETIME && distance-p.s<=length);
      const raw=[head,...points.filter(p=>distance-p.s>.05).reverse()];
      if (raw.length<2) return [];
      // Symmetric smoothing over the full trail, with an anchored end point.
      const smooth=raw.map((p,i)=>{
        if (!i) return p;
        let sx=0,sy=0,sw=0;
        for (let j=Math.max(0,i-6);j<=Math.min(raw.length-1,i+6);j++) {
          const q=raw[j], weight=Math.max(0,1-Math.abs(q.s-p.s)/13);
          sx+=q.x*weight; sy+=q.y*weight; sw+=weight;
        }
        const blend=clamp((distance-p.s)/12);
        return {...p,x:p.x+(sx/sw-p.x)*blend,y:p.y+(sy/sw-p.y)*blend};
      });
      const actual=distance-raw[raw.length-1].s;
      let nx=0,ny=1;
      return smooth.map((p,i)=>{
        const a=smooth[Math.max(0,i-5)], b=smooth[Math.min(smooth.length-1,i+5)];
        const dx=a.x-b.x,dy=a.y-b.y,l=Math.hypot(dx,dy);
        if (l>.1) {
          let ax=-dy/l,ay=dx/l;
          if (i && ax*nx+ay*ny<0) { ax=-ax; ay=-ay; }
          nx=ax; ny=ay;
        }
        const d=distance-p.s, f=clamp(d/length);
        const taper=Math.pow(1-f,1.2)*Math.pow(clamp((actual-d)/Math.min(60,actual)),.65);
        const alpha=Math.pow(clamp(1-(time-p.t)/LIFETIME),.8)*taper;
        return {x:p.x,y:p.y,nx,ny,d,f,taper,alpha};
      });
    }
    return {add, sample, clear};
  }
  Object.assign(localHelix,{createPath,draw,LIFETIME,MAX_POINTS});
})();

(() => {
  'use strict';
  const engine=localHelix;
  if (!document.documentElement || document.contentType!=='text/html' || window.top!==window) return;
  const fine=matchMedia('(any-pointer: fine)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const path=engine.createPath();
  const legacy=()=>document.getElementById('blue-helix-v10-canvas')!==null;
  let options=null, running=false, pageActive=true, surface=null, ctx=null, frame=0;
  let originX=0, originY=0, edge=0, ratio=1, subscription;
  const passive={passive:true,capture:true};

  function release() {
    if (surface) { surface.remove(); surface.width=surface.height=1; }
    surface=null; ctx=null; edge=0;
  }
  function reset() {
    if (frame) cancelAnimationFrame(frame);
    frame=0; path.clear(); release();
  }
  function attach(shape) {
    if (!surface) {
      if (legacy()) return false;
      surface=document.createElement('canvas');
      surface.setAttribute('aria-hidden','true');
      surface.setAttribute('data-blue-double-helix','v10');
      const set=(k,v)=>surface.style.setProperty(k,v,'important');
      for (const [prop,value] of Object.entries({
        'all':'initial','position':'fixed','pointer-events':'none','z-index':'2147483647',
        'left':'0px','top':'0px','display':'block','background':'transparent',
        'margin':'0px','padding':'0px','border':'none','max-width':'none','max-height':'none',
        'user-select':'none','contain':'strict','visibility':'visible','opacity':'1'
      })) set(prop,value);
      // Bound the backing store by trail length, even on a large desktop monitor.
      edge=options.length+96;
      ratio=Math.min(window.devicePixelRatio || 1,2);
      surface.width=surface.height=Math.ceil(edge*ratio);
      set('width',edge+'px'); set('height',edge+'px');
      ctx=surface.getContext('2d');
      if (!ctx) { release(); return false; }
      ctx.setTransform(ratio,0,0,ratio,0,0);
      originX=originY=Infinity;
    }
    if (!surface.isConnected) document.documentElement.appendChild(surface);
    let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
    for (const p of shape) {
      minX=Math.min(minX,p.x); minY=Math.min(minY,p.y);
      maxX=Math.max(maxX,p.x); maxY=Math.max(maxY,p.y);
    }
    if (minX<originX+25 || minY<originY+25 || maxX>originX+edge-25 || maxY>originY+edge-25) {
      originX=Math.round((minX+maxX-edge)/2);
      originY=Math.round((minY+maxY-edge)/2);
      surface.style.setProperty('transform','translate3d('+originX+'px,'+originY+'px,0)','important');
    }
    return true;
  }
  function paint(t) {
    frame=0;
    if (!running || !engine.alive()) { stop(); return; }
    const shape=path.sample(t,options.length);
    if (shape.length<2) { release(); return; }
    if (!attach(shape)) { reset(); return; }
    ctx.clearRect(0,0,edge,edge);
    engine.draw(ctx,shape,options,t,originX,originY);
    frame=requestAnimationFrame(paint);
  }
  function move(event) {
    if (event.pointerType && event.pointerType!=='mouse') return;
    if (!engine.alive()) { stop(); return; }
    const t=performance.now();
    const group=event.getCoalescedEvents?.() || [];
    for (const p of group) path.add(p.clientX,p.clientY,t,options.length);
    path.add(event.clientX,event.clientY,t,options.length);
    if (!frame) frame=requestAnimationFrame(paint);
  }
  function stop() {
    if (running) {
      window.removeEventListener('pointermove',move,true);
      window.removeEventListener('blur',reset);
      window.removeEventListener('resize',reset);
      document.documentElement.removeEventListener('pointerleave',reset);
    }
    running=false;
    reset();
  }
  function sync() {
    if (!options?.enabled || !pageActive || document.hidden || reduced.matches || !fine.matches || legacy()) {
      stop(); return;
    }
    if (!running) {
      running=true;
      window.addEventListener('pointermove',move,passive);
      window.addEventListener('blur',reset);
      window.addEventListener('resize',reset);
      document.documentElement.addEventListener('pointerleave',reset);
    }
  }
  function update(next) {
    if (options && next.length!==options.length) reset();
    options=next; sync();
  }
  fine.addEventListener('change',sync);
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',()=>{pageActive=false;stop();});
  window.addEventListener('pageshow',event=>{
    pageActive=true;
    if (event.persisted) subscription.reload();
    else sync();
  });
  subscription=engine.watch(update,stop);
})();

})();
