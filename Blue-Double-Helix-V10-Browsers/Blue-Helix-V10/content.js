(() => {
  'use strict';
  const engine=globalThis.BlueV10;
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
