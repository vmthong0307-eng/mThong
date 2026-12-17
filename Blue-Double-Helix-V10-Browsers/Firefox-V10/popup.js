(() => {
  'use strict';
  const v10=globalThis.BlueV10;
  const byId=id=>document.getElementById(id);
  const canvas=byId('sample'), ctx=canvas.getContext('2d');
  const sliders=['width','length','gap'];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(any-pointer: fine)');
  let prefs={...v10.defaults}, activeSlider='', raf=0, ready=false, timer=0, hasError=false;
  const size=()=> {
    const ratio=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(canvas.clientWidth*ratio);
    canvas.height=Math.round(canvas.clientHeight*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
  };
  function preview(t) {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    ctx.clearRect(0,0,w,h);
    const span=Math.min(w-31,(w-31)*(.24+.76*prefs.length/650));
    const end=w-16, steps=Math.ceil(span/1.5), shape=[];
    for (let i=0;i<=steps;i++) {
      const f=i/steps, x=end-span*f, phi=(x/w)*Math.PI*2.25-.35;
      const y=h*.51+Math.sin(phi)*13;
      const slope=Math.cos(phi)*13*Math.PI*2.25/w;
      const norm=Math.hypot(1,slope);
      const taper=Math.pow(1-f,.7);
      shape.push({x,y,nx:-slope/norm,ny:1/norm,d:prefs.length*f,
        f,taper,alpha:Math.pow(1-f,.48)});
    }
    v10.draw(ctx,shape,prefs,t);
  }
  function redraw() {
    if (raf) cancelAnimationFrame(raf);
    raf=0;
    const animate=ready && prefs.enabled && !reduced.matches && fine.matches && !document.hidden;
    let last=-1000;
    function tick(t) {
      if (t-last>=1000/30-1) { preview(t); last=t; }
      raf=requestAnimationFrame(tick);
    }
    if (animate) tick(performance.now());
    else preview(1200);
  }
  function fill(key) {
    const input=byId(key);
    input.value=String(prefs[key]);
    input.style.setProperty('--fill',100*(input.valueAsNumber-Number(input.min))/(Number(input.max)-Number(input.min))+'%');
    byId(key+'Value').textContent=input.value+' px';
    input.setAttribute('aria-valuetext',input.value+' pixel');
  }
  function display() {
    byId('enabled').checked=prefs.enabled;
    document.body.classList.toggle('off',!prefs.enabled);
    if (ready) {
      byId('status').textContent=!prefs.enabled ? 'Đã tắt hiệu ứng' :
        reduced.matches ? 'Tạm dừng do chế độ giảm chuyển động' :
        !fine.matches ? 'Đang chờ kết nối chuột' : 'Đang bật trên các trang web';
    }
    for (const key of sliders) fill(key);
    redraw();
  }
  function error() {
    hasError=true;
    clearTimeout(timer);
    byId('notice').textContent='Lỗi lưu trữ. Mở lại tiện ích.';
    if (!ready) byId('status').textContent='Không đọc được cài đặt';
  }
  async function save(delta) {
    try {
      await v10.write(delta);
      hasError=false;
      byId('notice').textContent='Đã lưu';
      clearTimeout(timer);
      timer=setTimeout(()=>{if(!hasError) byId('notice').textContent='V10';},1300);
    } catch (_) { error(); }
  }
  for (const key of sliders) {
    const slider=byId(key);
    slider.addEventListener('input',()=>{
      activeSlider=key;
      prefs[key]=slider.valueAsNumber;
      fill(key); redraw();
    });
    slider.addEventListener('change',()=>{
      prefs[key]=slider.valueAsNumber; activeSlider='';
      save({[key]:prefs[key]});
    });
  }
  byId('enabled').addEventListener('change',event=>{
    prefs.enabled=event.currentTarget.checked; display(); save({enabled:prefs.enabled});
  });
  byId('reset').addEventListener('click',()=>{
    const {width,length,gap}=v10.defaults;
    Object.assign(prefs,{width,length,gap}); display(); save({width,length,gap});
  });
  reduced.addEventListener('change',display);
  fine.addEventListener('change',display);
  document.addEventListener('visibilitychange',redraw);
  window.addEventListener('resize',()=>{size(); redraw();});
  size(); display();
  v10.watch(data=>{
    if (activeSlider) data[activeSlider]=prefs[activeSlider];
    prefs=data;
    if (!ready) {
      ready=true;
      for(const id of ['enabled',...sliders,'reset']) byId(id).disabled=false;
    }
    display();
  },error);
})();
