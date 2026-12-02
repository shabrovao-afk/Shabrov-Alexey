// Field-line canvas — particles follow a vector field,
// drift toward the pointer and leave fading trails.
// Usage: new FieldLineCanvas(container).init()

/* ---- helpers ---- */
function nrm(x: number, y: number) {
  const L = Math.hypot(x, y) || 1;
  return [x / L, y / L];
}

/* ---- Vector fields ---- */

/* Stage 1: flattened torus (plasma) */
function torus(x: number, y: number, cx: number, cy: number, R: number, t: number) {
  const a = 0.4, u = (x - cx) / R, v = (y - cy) / (R * a);
  const r = Math.hypot(u, v) + 1e-4, ang = Math.atan2(v, u);
  const rad = -(r - 1) * 2.4 + 0.35 * Math.sin(ang * 9 + t * 0.8);
  return nrm(-v / r + rad * u / r, (u / r + rad * v / r) * a);
}

/* Stage 2: wafer grid */
function wafer(x: number, y: number, cx: number, cy: number, R: number) {
  const Rw = R * 0.95, dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) + 1e-4;
  if (d > Rw) {
    const pull = -(d - Rw) / Rw * 3;
    return nrm(-dy / d + pull * dx / d, dx / d + pull * dy / d);
  }
  const cell = Rw / 5.5, gx = dx / cell, gy = dy / cell;
  const fx = gx - Math.round(gx), fy = gy - Math.round(gy);
  if (Math.abs(fy) < Math.abs(fx)) return nrm((Math.round(gy) & 1) ? 1 : -1, -fy * 2.5);
  return nrm(-fx * 2.5, (Math.round(gx) & 1) ? 1 : -1);
}

/* Stage 3: robot arm */
function robot(x: number, y: number, cx: number, cy: number, R: number) {
  const J: [number, number, number][] = [
    [cx - 0.55 * R, cy + 0.85 * R, 0.2],
    [cx - 0.55 * R, cy + 0.15 * R, 0.16],
    [cx + 0.2 * R, cy - 0.45 * R, 0.13],
    [cx + 0.8 * R, cy - 0.1 * R, 0.09]
  ];
  let vx = 0, vy = 0;
  for (let i = 0; i < J.length; i++) {
    const [jx, jy, jr] = J[i];
    const dx = x - jx, dy = y - jy, r = Math.hypot(dx, dy) + 1e-3;
    const ring = jr * R;
    const k = Math.exp(-Math.abs(r - ring) / (R * 0.22));
    const s = i % 2 ? 1 : -1, rad = -(r - ring) / (R * 0.25);
    vx += (-dy / r * s + rad * dx / r * 0.6) * k;
    vy += (dx / r * s + rad * dy / r * 0.6) * k;
    if (i < J.length - 1) {
      const [bx, by, _br] = J[i + 1];
      const sx = bx - jx, sy = by - jy, sl = Math.hypot(sx, sy);
      const tt = Math.max(0, Math.min(1, ((x - jx) * sx + (y - jy) * sy) / (sl * sl)));
      const qx = jx + sx * tt, qy = jy + sy * tt;
      const ds = Math.hypot(x - qx, y - qy) + 1e-3;
      const w = Math.exp(-ds / (R * 0.1)) * 1.2, sg = ds > R * 0.05 ? 1 : -1;
      vx += sx / sl * w + (qx - x) / ds * w * 0.25 * sg;
      vy += sy / sl * w + (qy - y) / ds * w * 0.25 * sg;
    }
  }
  const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy) + 1e-3;
  vx += -dy / r * 0.04;
  vy += dx / r * 0.04;
  return nrm(vx, vy);
}

function field(x: number, y: number, cx: number, cy: number, R: number, stage: number, t: number) {
  if (stage === 0) return torus(x, y, cx, cy, R, t);
  if (stage === 1) return wafer(x, y, cx, cy, R);
  return robot(x, y, cx, cy, R);
}

const PALETTE = [
  { a: '#7B3CFF', b: '#E040FB' },
  { a: '#7FDBFF', b: '#A58BFF' },
  { a: '#C9D3DE', b: '#7FDBFF' }
];

function hexToRgb(hex: string) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16)
  ];
}

function blend(w: number[], channel: 'a' | 'b') {
  const ch = [0, 0, 0];
  for (let k = 0; k < 3; k++) {
    const rgb = hexToRgb(PALETTE[k][channel]);
    for (let q = 0; q < 3; q++) ch[q] += rgb[q] * w[k];
  }
  return `rgb(${ch.map(Math.round).join(',')})`;
}

function createGradient(ctx: CanvasRenderingContext2D, w: number[], cx: number, _cy: number, R: number) {
  const gr = ctx.createLinearGradient(cx - R * 1.4, 0, cx + R * 1.4, 0);
  gr.addColorStop(0, blend(w, 'a'));
  gr.addColorStop(1, blend(w, 'b'));
  return gr;
}

/* ---- Main class ---- */
export class FieldLineCanvas {
  container: HTMLElement;
  canvas: HTMLCanvasElement | null = null;
  ctx: CanvasRenderingContext2D | null = null;
  W = 1;
  H = 1;
  particles: { x: number; y: number; l: number }[] = [];
  mouseX: number | null = null;
  mouseY: number | null = null;
  stage = 0;
  clock = 0;
  running = false;
  last: number | null = null;
  raf: number | null = null;
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  init() {
    this.canvas = document.createElement('canvas');
    this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');

    window.addEventListener('pointermove', this._onMove.bind(this));

    this._resize();
    const self = this;
    new ResizeObserver(() => self._resize()).observe(this.container);

    if (!this.reduced) {
      this.running = true;
      this.raf = requestAnimationFrame(this._loop.bind(this));
    } else {
      this._drawStatic();
    }
    return this;
  }

  _onMove = (e: PointerEvent) => {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  };

  _resize = () => {
    const d = Math.min(2, window.devicePixelRatio || 1);
    this.W = this.container.clientWidth || 1;
    this.H = this.container.clientHeight || 1;
    this.canvas!.width = Math.round(this.W * d);
    this.canvas!.height = Math.round(this.H * d);
    this.ctx!.setTransform(d, 0, 0, d, 0, 0);

    const n = Math.min(1200, Math.floor(this.W * this.H / 700));
    if (this.particles.length !== n) {
      this.particles = [];
      for (let i = 0; i < n; i++) {
        this.particles.push({
          x: Math.random() * this.W,
          y: Math.random() * this.H,
          l: 80 + Math.random() * 240
        });
      }
    }
    if (!this.running) this._drawStatic();
  };

  _loop = (ts: number) => {
    const dt = this.last == null ? 0 : Math.min(0.05, (ts - this.last) / 1000);
    this.last = ts;
    if (this.running) {
      this.clock += dt;
      this._step();
      this.raf = requestAnimationFrame(this._loop.bind(this));
    }
  };

  _step = () => {
    const t = this.clock;
    const cyc = 7, raw = t / cyc, k = raw % 1, hold = 0.7;
    const p = Math.floor(raw) + (k < hold ? 0 : (1 - Math.cos((k - hold) / (1 - hold) * Math.PI)) / 2);
    const stage = Math.round(p) % 3;

    this.ctx!.fillStyle = 'rgba(7,8,11,0.08)';
    this.ctx!.fillRect(0, 0, this.W, this.H);

    const cx = this.W * 0.62, cy = this.H * 0.38, R = Math.min(this.W * 0.3, this.H * 0.3);
    const w = [0, 0, 0];
    if (stage === 0) w[0] = 1; else if (stage === 1) w[1] = 1; else w[2] = 1;

    const grad = createGradient(this.ctx!, w, cx, cy, R);

    const px = this.mouseX == null ? -9999 : this.mouseX;
    const py = this.mouseY == null ? -9999 : this.mouseY;

    this.ctx!.beginPath();
    for (let i = 0; i < this.particles.length; i++) {
      const q = this.particles[i];
      const v = field(q.x, q.y, cx, cy, R, stage, t);
      let vx = v[0], vy = v[1];

      const dx = q.x - px, dy = q.y - py, r = Math.hypot(dx, dy);
      if (r < 160 && r > 1) {
        const f = (1 - r / 160) * 1.6;
        vx += -dy / r * f;
        vy += dx / r * f;
      }

      const L = Math.hypot(vx, vy) || 1;
      const nx = q.x + vx / L * 1.5, ny = q.y + vy / L * 1.5;
      this.ctx!.moveTo(q.x, q.y);
      this.ctx!.lineTo(nx, ny);
      q.x = nx;
      q.y = ny;

      if (--q.l < 0 || nx < -10 || ny < -10 || nx > this.W + 10 || ny > this.H + 10) {
        q.x = Math.random() * this.W;
        q.y = Math.random() * this.H;
        q.l = 80 + Math.random() * 240;
      }
    }

    this.ctx!.strokeStyle = grad;
    this.ctx!.globalAlpha = 0.75;
    this.ctx!.lineWidth = 1;
    this.ctx!.stroke();
    this.ctx!.globalAlpha = 1;
  };

  _drawStatic = () => {
    const cx = this.W * 0.62, cy = this.H * 0.38, R = Math.min(this.W * 0.3, this.H * 0.3);
    const stage = Math.floor(this.clock / 7) % 3;
    const w = [0, 0, 0];
    if (stage === 0) w[0] = 1; else if (stage === 1) w[1] = 1; else w[2] = 1;
    const grad = createGradient(this.ctx!, w, cx, cy, R);

    this.ctx!.fillStyle = '#07080B';
    this.ctx!.fillRect(0, 0, this.W, this.H);
    this.ctx!.beginPath();
    for (let i = 0; i < this.particles.length; i += 2) {
      let sx = Math.random() * this.W, sy = Math.random() * this.H;
      this.ctx!.moveTo(sx, sy);
      for (let s = 0; s < 60; s++) {
        const v = field(sx, sy, cx, cy, R, stage, 0);
        sx += v[0] * 3;
        sy += v[1] * 3;
        this.ctx!.lineTo(sx, sy);
      }
    }
    this.ctx!.strokeStyle = grad;
    this.ctx!.globalAlpha = 0.3;
    this.ctx!.lineWidth = 1;
    this.ctx!.stroke();
    this.ctx!.globalAlpha = 1;
  };

  destroy() {
    this.running = false;
    if (this.raf != null) {
      cancelAnimationFrame(this.raf);
      this.raf = null;
    }
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }
}
