(() => {
  const motion = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;

  canvas.className = "pointer-flame";
  canvas.setAttribute("aria-hidden", "true");

  const lifetime = 570;
  const maximumPoints = 72;
  const trail = [];
  let frame = null;
  let width = 0;
  let height = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.lineCap = "round";
    context.lineJoin = "round";
  }

  function clearTrail() {
    trail.length = 0;
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    if (canvas.isConnected) context.clearRect(0, 0, width, height);
  }

  function removeExpired(now) {
    while (trail.length && now - trail[0].time >= lifetime) trail.shift();
  }

  function drawStrand(now, color, weight, offset) {
    context.strokeStyle = color;
    for (let index = 1; index < trail.length; index++) {
      const point = trail[index];
      if (point.startsStroke) continue;

      const previous = trail[index - 1];
      const haveNeighbor = index + 1 < trail.length && !trail[index + 1].startsStroke;
      const next = haveNeighbor ? trail[index + 1] : point;
      const life = Math.max(0, 1 - (now - (previous.time + point.time) / 2) / lifetime);
      const currentWave = Math.sin(point.distance / 25 + offset) * offset * (1.35 - life);
      const previousWave = Math.sin(previous.distance / 25 + offset) * offset * (1.35 - life);
      const nextWave = Math.sin(next.distance / 25 + offset) * offset * (1.35 - life);
      const currentX = point.x + point.normalX * currentWave;
      const currentY = point.y + point.normalY * currentWave;
      const previousX = previous.x + previous.normalX * previousWave;
      const previousY = previous.y + previous.normalY * previousWave;
      const nextX = next.x + next.normalX * nextWave;
      const nextY = next.y + next.normalY * nextWave;

      context.globalAlpha = life ** 1.5;
      context.lineWidth = weight * (0.36 + 0.64 * life);
      context.beginPath();
      context.moveTo((previousX + currentX) / 2, (previousY + currentY) / 2);
      context.quadraticCurveTo(currentX, currentY, (currentX + nextX) / 2, (currentY + nextY) / 2);
      context.stroke();
    }
  }

  function draw(now) {
    frame = null;
    removeExpired(now);
    context.clearRect(0, 0, width, height);
    if (trail.length < 2) return;

    drawStrand(now, "rgba(43, 181, 234, .12)", 11, 0);
    drawStrand(now, "rgba(54, 185, 238, .26)", 4.5, 0.9);
    drawStrand(now, "rgba(33, 166, 224, .64)", 1.45, -1.55);
    drawStrand(now, "rgba(133, 226, 253, .9)", 1, 2.2);
    frame = window.requestAnimationFrame(draw);
  }

  function move(event) {
    if (!motion.matches || event.pointerType !== "mouse") {
      clearTrail();
      return;
    }
    const now = performance.now();
    removeExpired(now);
    const last = trail.at(-1);
    const deltaX = last ? event.clientX - last.x : 0;
    const deltaY = last ? event.clientY - last.y : 0;
    const distance = Math.hypot(deltaX, deltaY);
    const startsStroke = !last || now - last.time > 105;
    if (!startsStroke && distance < 2) return;

    if (!canvas.isConnected) {
      resize();
      document.body.append(canvas);
    }
    const normalX = distance ? -deltaY / distance : 0;
    const normalY = distance ? deltaX / distance : 0;
    trail.push({
      x: event.clientX,
      y: event.clientY,
      normalX,
      normalY,
      time: now,
      startsStroke,
      distance: startsStroke ? 0 : last.distance + distance
    });
    if (trail.length > maximumPoints) trail.shift();
    if (trail.length > 1 && frame === null) frame = window.requestAnimationFrame(draw);
  }

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointercancel", clearTrail);
  window.addEventListener("blur", clearTrail);
  window.addEventListener("resize", () => {
    if (canvas.isConnected) resize();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTrail();
  });
  motion.addEventListener("change", clearTrail);
})();
