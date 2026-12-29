// Opening board: visitors place walls and a breadth-first search finds the shortest path
{
  const N = 12,
    cv = $('board'),
    g = cv.getContext('2d'),
    S = [0, N - 1],
    G = [N - 1, 0];
  const C = {
    floor: [58, 44, 76],
    wall: [255, 116, 72],
    near: [206, 190, 255],
    far: [118, 88, 205],
    path: [255, 217, 120],
    hover: [96, 78, 122],
  };
  const T = [];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) T.push({ i, j, wall: false, d: -1, p: -1, h: 0, c: [...C.floor] });
  const at = (i, j) => T[i * N + j],
    isEnd = (t) => (t.i === S[0] && t.j === S[1]) || (t.i === G[0] && t.j === G[1]);
  let path = [],
    maxD = 0,
    t0 = 0,
    W = 0,
    H = 0,
    tw = 0,
    th = 0,
    ox = 0,
    oy = 0,
    hot = null,
    paint = null,
    seen = true;
  const search = () => {
    T.forEach((t) => {
      t.d = -1;
      t.p = -1;
      t.from = null;
    });
    const s = at(...S),
      q = [s];
    s.d = 0;
    path = [];
    maxD = 0;
    for (let k = 0; k < q.length; k++) {
      const t = q[k];
      maxD = t.d;
      if (t.i === G[0] && t.j === G[1]) break;
      for (const [a, b] of [
        [1, 0],
        [0, -1],
        [-1, 0],
        [0, 1],
      ]) {
        const i = t.i + a,
          j = t.j + b;
        if (i < 0 || j < 0 || i >= N || j >= N) continue;
        const n = at(i, j);
        if (n.wall || n.d >= 0) continue;
        n.d = t.d + 1;
        n.from = t;
        q.push(n);
      }
    }
    let e = at(...G);
    if (e.d >= 0) {
      while (e) {
        path.unshift(e);
        e = e.from;
      }
      path.forEach((t, k) => (t.p = k));
    }
    t0 = performance.now();
    const seenN = T.filter((t) => t.d >= 0).length;
    $('found').textContent = path.length
      ? `Shortest path: ${path.length - 1} steps, after checking ${seenN} tiles`
      : 'No way through. Remove a wall.';
  };
  const maze = () => {
    do {
      T.forEach((t) => (t.wall = !isEnd(t) && Math.random() < 0.3));
      search();
    } while (path.length < N * 2);
  };
  const mix = (a, b, k) => a.map((v, n) => v + (b[n] - v) * k),
    rgb = (c, s) => `rgb(${c.map((v) => (v * s) | 0)})`;
  const pos = (i, j) => [ox + ((i - j) * tw) / 2, oy + ((i + j) * th) / 2];
  const poly = (pts, f) => {
    g.fillStyle = f;
    g.beginPath();
    pts.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    g.closePath();
    g.fill();
  };
  const paintBoard = (now) => {
    const el = calm ? 1e9 : now - t0,
      wave = el / 48;
    g.clearRect(0, 0, W, H);
    const base = th * 0.42;
    let ball = null;
    const after = el - maxD * 48 - 150,
      pl = path.length;
    if (pl && after > 0) {
      const u = calm ? pl - 1 : Math.min(pl - 1, (after % (pl * 110 + 1400)) / 110),
        k = Math.floor(u),
        f = u - k,
        a = path[k],
        b = path[Math.min(k + 1, pl - 1)];
      ball = { i: a.i + (b.i - a.i) * f, j: a.j + (b.j - a.j) * f, z: f <= 0.5 ? a : b };
    }
    for (const t of T) {
      let col = C.floor,
        h = 0;
      if (t.wall) {
        col = C.wall;
        h = th * 1.25;
      } else if (t.d >= 0 && wave > t.d) {
        col = mix(C.near, C.far, t.d / Math.max(1, maxD));
        const s = wave - t.d;
        if (s < 7) h = Math.sin((s / 7) * Math.PI) * th * 0.7;
        if (t.p >= 0 && after > t.p * 30) {
          col = C.path;
          h = th * 0.16;
        } else if (s >= 7) h = 0;
      }
      if (t === hot && !isEnd(t)) {
        h += th * 0.22;
        if (!t.wall) col = mix(col, [255, 255, 255], 0.3);
      }
      const k = calm ? 1 : 0.22;
      t.h += (h - t.h) * k;
      t.c = mix(t.c, col, k);
      const [x, y] = pos(t.i, t.j),
        m = 0.93,
        a = (tw / 2) * m,
        b = (th / 2) * m,
        z = y - t.h;
      poly(
        [
          [x - a, z],
          [x, z + b],
          [x, y + b + base],
          [x - a, y + base],
        ],
        rgb(t.c, 0.66),
      );
      poly(
        [
          [x + a, z],
          [x, z + b],
          [x, y + b + base],
          [x + a, y + base],
        ],
        rgb(t.c, 0.45),
      );
      poly(
        [
          [x, z - b],
          [x + a, z],
          [x, z + b],
          [x - a, z],
        ],
        rgb(t.c, 1),
      );
      if (t.i === G[0] && t.j === G[1]) {
        g.strokeStyle = '#fbf7ff';
        g.lineWidth = Math.max(2, tw * 0.05);
        g.beginPath();
        g.moveTo(x, z);
        g.lineTo(x, z - th * 1.9);
        g.stroke();
        poly(
          [
            [x, z - th * 1.95],
            [x + tw * 0.42, z - th * 1.6],
            [x, z - th * 1.22],
          ],
          '#ff7448',
        );
      }
      const here = ball
        ? Math.round(ball.i) === t.i && Math.round(ball.j) === t.j
        : t.i === S[0] && t.j === S[1];
      if (here) {
        const [bx, by] = ball ? pos(ball.i, ball.j) : [x, y],
          r = tw * 0.19,
          yy = by - t.h - r * 0.9;
        g.fillStyle = '#0006';
        g.beginPath();
        g.ellipse(bx, by - t.h, r, r * 0.5, 0, 0, 7);
        g.fill();
        const gr = g.createRadialGradient(bx - r * 0.35, yy - r * 0.4, r * 0.1, bx, yy, r);
        gr.addColorStop(0, '#fff');
        gr.addColorStop(1, '#7fd8f7');
        g.fillStyle = gr;
        g.beginPath();
        g.arc(bx, yy, r, 0, 7);
        g.fill();
      }
    }
  };
  const fit = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    W = cv.clientWidth;
    tw = W / N;
    th = tw * 0.56;
    H = th * N + th * 3.1;
    cv.style.height = H + 'px';
    cv.width = W * d;
    cv.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    ox = W / 2;
    oy = th * 2.4;
    paintBoard(performance.now());
  };
  const pick = (e) => {
    const r = cv.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    for (let k = T.length - 1; k >= 0; k--) {
      const t = T[k],
        [a, b] = pos(t.i, t.j);
      if (Math.abs(x - a) / (tw / 2) + Math.abs(y - (b - t.h)) / (th / 2) <= 1) return t;
    }
    return null;
  };
  const set = (t, v) => {
    if (t && !isEnd(t) && t.wall !== v) {
      t.wall = v;
      search();
      if (calm) paintBoard(0);
    }
  };
  cv.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    const t = pick(e);
    if (t) {
      paint = !t.wall;
      set(t, paint);
    }
  });
  cv.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    hot = pick(e);
    if (paint !== null && e.buttons) set(hot, paint);
  });
  cv.addEventListener('click', (e) => {
    if (e.pointerType === 'touch') {
      const t = pick(e);
      if (t) set(t, !t.wall);
    }
  });
  addEventListener('pointerup', () => {
    paint = null;
  });
  cv.addEventListener('pointerleave', () => {
    hot = null;
  });
  $('mix').addEventListener('click', () => {
    maze();
    if (calm) paintBoard(0);
  });
  $('wipe').addEventListener('click', () => {
    T.forEach((t) => (t.wall = false));
    search();
    if (calm) paintBoard(0);
  });
  maze();
  fit();
  let lastW = 0;
  const ro = new ResizeObserver(() => {
    if (cv.clientWidth !== lastW) {
      lastW = cv.clientWidth;
      fit();
    }
  });
  ro.observe(cv);
  const vis = new IntersectionObserver((e) => {
    seen = e[e.length - 1].isIntersecting;
  });
  vis.observe(cv);
  if (!calm) {
    const loop = (n) => {
      if (seen) paintBoard(n);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}
