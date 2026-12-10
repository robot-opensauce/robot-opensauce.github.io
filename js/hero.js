// Opening scene shown until a real-robot hero video is provided:
// a source arm performs a pick-and-place, its skill flies to a differently-built
// target arm, which then performs the same task.
(function () {
  const STAGE_W = 1600;
  const STAGE_H = 900;
  const TABLE_Y = 585;
  const GRIP = 42;
  const CUBE = 34;
  const RELEASE_AT = 0.72;
  const RELEASE_Y = TABLE_Y - CUBE / 2 - 2;
  const CYAN = [88, 216, 251];
  const VIOLET = [190, 106, 239];
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // Two different embodiments. dir = which way the workspace extends from the base.
  const ARMS = [
    { name: 'SOURCE', tag: 'Arm A · simulation', color: CYAN, baseX: 250, shoulderY: 445, L1: 195, L2: 175, dir: 1, cubeX: 425, binX: 610 },
    { name: 'TARGET', tag: 'Arm B · real robot', color: VIOLET, baseX: 1350, shoulderY: 400, L1: 150, L2: 230, dir: -1, cubeX: 1175, binX: 985 },
  ];

  const TIMELINE = [
    { key: 'taskA', dur: 5.4, caption: ['Source robot', 'develops the task'] },
    { key: 'card', dur: 2.2, caption: ['Experience', 'distilled into a skill'] },
    { key: 'bind', dur: 0.9, caption: ['Skill bound to', 'target environment MCP'] },
    { key: 'taskB', dur: 5.4, caption: ['Different robot', 'same skill · no training'] },
    { key: 'hold', dur: 1.3, caption: ['Different robot', 'same skill · no training'] },
  ];
  const LOOP = TIMELINE.reduce((s, p) => s + p.dur, 0);

  // Grip-point waypoints, expressed relative to each arm's own layout.
  function waypoints(arm) {
    const home = [arm.baseX + arm.dir * 150, TABLE_Y - 250];
    return [
      { p: home, t: 0.0, grip: false },
      { p: [arm.cubeX, TABLE_Y - 150], t: 0.12, grip: false },
      { p: [arm.cubeX, TABLE_Y - CUBE / 2], t: 0.24, grip: false },
      { p: [arm.cubeX, TABLE_Y - CUBE / 2], t: 0.32, grip: true },
      { p: [arm.cubeX, TABLE_Y - 175], t: 0.44, grip: true },
      { p: [arm.binX, TABLE_Y - 175], t: 0.60, grip: true },
      { p: [arm.binX, RELEASE_Y], t: RELEASE_AT, grip: true },
      { p: [arm.binX, RELEASE_Y], t: 0.78, grip: false },
      { p: [arm.binX, TABLE_Y - 160], t: 0.88, grip: false },
      { p: home, t: 1.0, grip: false },
    ];
  }
  ARMS.forEach((a) => { a.wp = waypoints(a); a.trail = []; });

  // Grip pose at task progress u in [0,1]
  function pose(arm, u) {
    const wp = arm.wp;
    let i = 0;
    while (i < wp.length - 2 && u > wp[i + 1].t) i++;
    const a = wp[i];
    const b = wp[i + 1];
    const k = ease(clamp((u - a.t) / (b.t - a.t || 1), 0, 1));
    const closing = b.grip && !a.grip;
    const opening = a.grip && !b.grip;
    let closed = a.grip ? 1 : 0;
    if (closing) closed = k;
    if (opening) closed = 1 - k;
    const carrying = a.grip && b.grip;
    // The carry move from cube to bin arcs upward instead of travelling flat.
    const arc = carrying && a.p[1] === b.p[1] ? -60 * Math.sin(Math.PI * k) : 0;
    return { x: lerp(a.p[0], b.p[0], k), y: lerp(a.p[1], b.p[1], k) + arc, closed, carrying };
  }

  // Planar 2-link IK for the wrist, choosing the elbow-up solution.
  function ik(arm, wx, wy) {
    const dx = wx - arm.baseX;
    const dy = wy - arm.shoulderY;
    const reach = clamp(Math.hypot(dx, dy), Math.abs(arm.L1 - arm.L2) + 1, arm.L1 + arm.L2 - 1);
    const c2 = clamp((reach * reach - arm.L1 * arm.L1 - arm.L2 * arm.L2) / (2 * arm.L1 * arm.L2), -1, 1);
    const base = Math.atan2(dy, dx);
    let best = null;
    for (const s of [1, -1]) {
      const q2 = s * Math.acos(c2);
      const q1 = base - Math.atan2(arm.L2 * Math.sin(q2), arm.L1 + arm.L2 * Math.cos(q2));
      const ex = arm.baseX + arm.L1 * Math.cos(q1);
      const ey = arm.shoulderY + arm.L1 * Math.sin(q1);
      if (!best || ey < best.ey) best = { ex, ey };
    }
    return best;
  }

  let canvas, ctx, W, H, scale, ox, oy, raf = null, t0 = 0, particles = [], caption;
  let lastCaption = '';

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Map the interesting band of the stage (arm tops to labels) into the upper part
    // of the screen, so the hero text below never covers the arms.
    const bandTop = 130, bandBottom = 650;
    scale = Math.min(W / STAGE_W, (H * 0.39) / (bandBottom - bandTop));
    ox = (W - STAGE_W * scale) / 2;
    oy = H * 0.07 - bandTop * scale;
    particles = Array.from({ length: Math.round((W * H) / 26000) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.3 + 0.3,
    }));
  }

  function drawBackground(time) {
    ctx.fillStyle = '#05070d';
    ctx.fillRect(0, 0, W, H);

    const g = ctx.createRadialGradient(W * 0.3, H * 0.25, 0, W * 0.3, H * 0.25, W * 0.6);
    g.addColorStop(0, 'rgba(88,216,251,0.10)');
    g.addColorStop(1, 'rgba(88,216,251,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const g2 = ctx.createRadialGradient(W * 0.75, H * 0.3, 0, W * 0.75, H * 0.3, W * 0.55);
    g2.addColorStop(0, 'rgba(190,106,239,0.10)');
    g2.addColorStop(1, 'rgba(190,106,239,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Perspective floor grid below the table line
    const horizon = oy + TABLE_Y * scale;
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 14; i++) {
      const y = horizon + Math.pow(i / 14, 2) * (H - horizon);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    const vx = W / 2;
    for (let i = -16; i <= 16; i++) {
      ctx.beginPath(); ctx.moveTo(vx + i * 18, horizon); ctx.lineTo(vx + i * 220, H); ctx.stroke();
    }

    // Drifting particle network
    for (const p of particles) {
      p.x = (p.x + p.vx + W) % W;
      p.y = (p.y + p.vy + H) % H;
    }
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 110) {
          ctx.strokeStyle = `rgba(150,180,255,${0.08 * (1 - d / 110)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = 'rgba(200,215,255,0.35)';
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  const S = (x, y) => [ox + x * scale, oy + y * scale];

  function drawScene(arm, u, active, fade) {
    const c = arm.color;
    ctx.save();
    ctx.globalAlpha = fade;

    // Table segment for this arm's workspace
    const tx0 = Math.min(arm.baseX, arm.binX) - 90;
    const tx1 = Math.max(arm.baseX, arm.binX) + 90;
    const [a0x, ay] = S(tx0, TABLE_Y);
    const [a1x] = S(tx1, TABLE_Y);
    const tg = ctx.createLinearGradient(a0x, 0, a1x, 0);
    tg.addColorStop(0, rgba(c, 0));
    tg.addColorStop(0.5, rgba(c, 0.55));
    tg.addColorStop(1, rgba(c, 0));
    ctx.strokeStyle = tg;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(a0x, ay); ctx.lineTo(a1x, ay); ctx.stroke();

    // Bin (target zone)
    const bw = 86, bh = 44;
    ctx.strokeStyle = rgba(c, 0.6);
    ctx.lineWidth = 2;
    const [bx, by] = S(arm.binX - bw / 2, TABLE_Y - bh);
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, by + bh * scale);
    ctx.lineTo(bx + bw * scale, by + bh * scale);
    ctx.lineTo(bx + bw * scale, by);
    ctx.stroke();
    ctx.fillStyle = rgba(c, 0.06);
    ctx.fillRect(bx, by, bw * scale, bh * scale);

    // Arm pose
    const p = pose(arm, active ? u : 0);
    const wx = p.x;
    const wy = p.y - GRIP;
    const e = ik(arm, wx, wy);

    // Cube: on the table, carried, or in the bin
    let cx = arm.cubeX, cy = TABLE_Y - CUBE / 2;
    if (u >= RELEASE_AT) {
      cx = arm.binX;
      cy = RELEASE_Y;
    } else if (p.carrying) {
      cx = p.x;
      cy = p.y;
    }
    const [cxs, cys] = S(cx - CUBE / 2, cy - CUBE / 2);
    const cubeStroke = Math.min(1.5, 4 * scale);
    ctx.shadowColor = rgba(c, 0.8);
    ctx.shadowBlur = 18;
    ctx.fillStyle = rgba(c, 0.22);
    ctx.fillRect(cxs, cys, CUBE * scale, CUBE * scale);
    ctx.strokeStyle = rgba(c, 0.95);
    ctx.lineWidth = cubeStroke;
    ctx.strokeRect(cxs, cys, CUBE * scale, CUBE * scale);
    ctx.shadowBlur = 0;

    // Trail of the grip point
    if (active) {
      arm.trail.push([p.x, p.y]);
      if (arm.trail.length > 70) arm.trail.shift();
    }
    for (let i = 1; i < arm.trail.length; i++) {
      const [x0, y0] = S(...arm.trail[i - 1]);
      const [x1, y1] = S(...arm.trail[i]);
      ctx.strokeStyle = rgba(c, (i / arm.trail.length) * 0.5);
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }

    // Pedestal
    const [px, py] = S(arm.baseX, arm.shoulderY);
    const pw = 44 * scale;
    const ph = (TABLE_Y - arm.shoulderY) * scale;
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = rgba(c, 0.45);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px - pw * 0.55, py + ph);
    ctx.lineTo(px - pw * 0.32, py + 10 * scale);
    ctx.lineTo(px + pw * 0.32, py + 10 * scale);
    ctx.lineTo(px + pw * 0.55, py + ph);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Links
    const [ex, ey] = S(e.ex, e.ey);
    const [wxs, wys] = S(wx, wy);
    ctx.lineCap = 'round';
    ctx.shadowColor = rgba(c, 0.9);
    ctx.shadowBlur = 22;
    ctx.strokeStyle = rgba(c, 0.95);
    ctx.lineWidth = 15 * scale;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.lineWidth = 12 * scale;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(wxs, wys); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(5,7,13,0.55)';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.lineTo(wxs, wys); ctx.stroke();

    // Gripper
    const [gx, gy] = S(p.x, p.y);
    const jawStroke = Math.min(3, 8 * scale);
    // At full closure the inner jaw edges meet the outside of the cube outline.
    const strokeClearance = (cubeStroke + jawStroke) / 2;
    const jawHalf = (CUBE / 2 + lerp(10, 0, p.closed)) * scale + strokeClearance;
    const jawTop = gy - (CUBE / 2 + 5) * scale - strokeClearance;
    const jawBottom = gy + 6 * scale;
    ctx.strokeStyle = rgba(c, 0.95);
    ctx.lineWidth = jawStroke;
    ctx.beginPath(); ctx.moveTo(wxs, wys); ctx.lineTo(gx, jawTop); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(gx - jawHalf, jawTop); ctx.lineTo(gx + jawHalf, jawTop);
    ctx.moveTo(gx - jawHalf, jawTop); ctx.lineTo(gx - jawHalf, jawBottom);
    ctx.moveTo(gx + jawHalf, jawTop); ctx.lineTo(gx + jawHalf, jawBottom);
    ctx.stroke();

    // Joints
    for (const [jx, jy, r] of [[px, py, 9], [ex, ey, 8], [wxs, wys, 6]]) {
      ctx.fillStyle = '#05070d';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(jx, jy, r * scale + 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Label
    const [lx, ly] = S(arm.baseX, TABLE_Y + 40);
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.max(10, 12 * scale)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = rgba(c, 0.95);
    ctx.fillText(arm.name, lx, ly);
    ctx.font = `${Math.max(10, 12 * scale)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = 'rgba(169,179,200,0.8)';
    ctx.fillText(arm.tag, lx, ly + 18 * Math.max(scale, 0.8));
    ctx.restore();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCard(k) {
    // Quadratic flight from above arm A to above arm B
    const a = [ARMS[0].baseX + 120, 300];
    const b = [ARMS[1].baseX - 120, 280];
    const c = [800, 90];
    const e = ease(k);
    const x = (1 - e) * (1 - e) * a[0] + 2 * (1 - e) * e * c[0] + e * e * b[0];
    const y = (1 - e) * (1 - e) * a[1] + 2 * (1 - e) * e * c[1] + e * e * b[1];
    const w = 168, h = 96;
    const [sx, sy] = S(x - w / 2, y - h / 2);
    const col = [lerp(CYAN[0], VIOLET[0], e), lerp(CYAN[1], VIOLET[1], e), lerp(CYAN[2], VIOLET[2], e)];

    // Trail
    for (let i = 1; i <= 14; i++) {
      const ee = ease(Math.max(0, k - i * 0.02));
      const tx = (1 - ee) * (1 - ee) * a[0] + 2 * (1 - ee) * ee * c[0] + ee * ee * b[0];
      const ty = (1 - ee) * (1 - ee) * a[1] + 2 * (1 - ee) * ee * c[1] + ee * ee * b[1];
      const [px, py] = S(tx, ty);
      ctx.fillStyle = rgba(col, 0.25 * (1 - i / 14));
      ctx.beginPath(); ctx.arc(px, py, (6 - i * 0.3) * scale + 1, 0, Math.PI * 2); ctx.fill();
    }

    const appear = Math.min(1, k * 6, (1 - k) * 6 + 0.35);
    ctx.save();
    ctx.globalAlpha = Math.min(1, appear);
    ctx.shadowColor = rgba(col, 0.9);
    ctx.shadowBlur = 30;
    ctx.fillStyle = 'rgba(10,15,26,0.92)';
    ctx.strokeStyle = rgba(col, 0.95);
    ctx.lineWidth = 1.5;
    roundRect(sx, sy, w * scale, h * scale, 12 * scale);
    ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.font = `600 ${Math.max(9, 13 * scale)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'left';
    ctx.fillText('SKILL.md', sx + 16 * scale, sy + 26 * scale);
    const lines = [0.78, 0.6, 0.7, 0.45];
    lines.forEach((l, i) => {
      ctx.fillStyle = rgba(col, i === 0 ? 0.8 : 0.35);
      roundRect(sx + 16 * scale, sy + (40 + i * 12) * scale, (w - 32) * l * scale, 5 * scale, 2.5 * scale);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawBind(k) {
    const arm = ARMS[1];
    const [x, y] = S(arm.baseX, arm.shoulderY);
    for (let i = 0; i < 3; i++) {
      const kk = clamp(k * 1.4 - i * 0.18, 0, 1);
      if (!kk) continue;
      ctx.strokeStyle = rgba(VIOLET, 0.8 * (1 - kk));
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, (20 + kk * 160) * scale, 0, Math.PI * 2); ctx.stroke();
    }
  }

  function frame(now) {
    const time = ((now - t0) / 1000) % LOOP;
    let acc = 0, phase = TIMELINE[0], local = 0;
    for (const p of TIMELINE) {
      if (time < acc + p.dur) { phase = p; local = (time - acc) / p.dur; break; }
      acc += p.dur;
    }

    drawBackground(time);
    const k = phase.key;
    if (k === 'taskA') { ARMS[1].trail.length = 0; }
    drawScene(ARMS[0], k === 'taskA' ? local : 1, k === 'taskA', k === 'taskA' ? 1 : 0.55);
    drawScene(ARMS[1], k === 'taskB' ? local : k === 'hold' ? 1 : 0, k === 'taskB', k === 'taskB' || k === 'hold' ? 1 : 0.55);
    if (k === 'card') drawCard(local);
    if (k === 'bind') drawBind(local);
    if (k !== 'taskA') ARMS[0].trail.length = Math.max(0, ARMS[0].trail.length - 2);

    const cap = phase.caption.join('|');
    if (caption && cap !== lastCaption) {
      lastCaption = cap;
      caption.innerHTML = `<b>${phase.caption[0]}</b><br>${phase.caption[1]}`;
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || !canvas) return;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  }

  function init(canvasEl, captionEl) {
    canvas = canvasEl;
    caption = captionEl;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    t0 = performance.now();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Still frame: the target arm mid-task, card already delivered
      frame(t0 + 1000 * (TIMELINE[0].dur + TIMELINE[1].dur + TIMELINE[2].dur + TIMELINE[3].dur * 0.5));
      stop();
      return;
    }
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(canvas);
  }

  window.HeroScene = { init, start, stop };
})();
