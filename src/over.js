// A game map at its true size on top of a real map: drawing, dragging, rotating, picture export.
// `world` is a file like worlds/leonida.json: outlines and roads in metres from the centre (x = east, y = north).
import { Basemap, TILE, lonLatToWorld, worldToLonLat, metresToWorld } from './basemap.js';

const FONT = "'Golos Text Variable','Golos Text',system-ui,sans-serif";
const HEAD = "'Oswald Variable',Oswald,'Arial Narrow',sans-serif";
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function path(lines, close) {
  const p = new Path2D();
  for (const l of lines) {
    l.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
    if (close) p.closePath();
  }
  return p;
}
function hull(points) {
  const s = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]),
    cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const h = [];
    for (const q of list) {
      while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop();
      h.push(q);
    }
    h.pop();
    return h;
  };
  return [...half(s), ...half(s.reverse())];
}

// Shown on every picture by default: the map data licence asks for it.
const CREDIT = '© OpenStreetMap contributors · OpenMapTiles · OpenFreeMap';

export class Over {
  constructor(canvas, world, { lang = 'en', onMove = () => {}, onIdle = () => {}, pad = () => 0 } = {}) {
    this.canvas = canvas;
    this.g = canvas.getContext('2d');
    this.world = world;
    this.lang = lang;
    this.onMove = onMove;
    this.onIdle = onIdle;
    this.pad = pad;
    this.shape = {
      land: path(world.land, true),
      urban: path(world.urban, true),
      roads: path(world.roads),
      runways: path(world.runways),
      hull: hull(world.land.flat()),
    };
    this.at = { x: 0.5, y: 0.34 };
    this.rot = 0;
    this.view = { x: 0.5, y: 0.34, zoom: 2 };
    this.drop = 1;
    this.w = this.h = 0;
    this.map = new Basemap({
      lang,
      ratio: Math.min(2, window.devicePixelRatio || 1),
      onChange: () => this.redraw(),
    });
    this.listen();
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
  }
  resize() {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight;
    if (!w || !h) return;
    const first = !this.w,
      turned = Math.abs(w - this.w) > 80;
    this.ratio = Math.min(2, window.devicePixelRatio || 1);
    this.w = w;
    this.h = h;
    this.canvas.width = Math.round(w * this.ratio);
    this.canvas.height = Math.round(h * this.ratio);
    if (first || turned) this.fit();
    else this.redraw(true);
    if (first && this.placed) this.moved();
  }
  // Screen pixels per metre, for the current view and the latitude the game map lies on.
  scale(v = this.view) {
    return TILE * 2 ** v.zoom * metresToWorld(this.at.y);
  }
  fitView(w, h, pad = 0, fill = 0.86) {
    const r = Math.abs(Math.sin(this.rot)),
      c = Math.abs(Math.cos(this.rot)),
      W = this.world.w * c + this.world.h * r,
      H = this.world.w * r + this.world.h * c;
    const k = Math.min(((w - pad) * fill) / W, (h * fill) / H),
      zoom = clamp(Math.log2(k / (TILE * metresToWorld(this.at.y))), 2, 16);
    return { x: this.at.x - pad / 2 / (TILE * 2 ** zoom), y: this.at.y, zoom };
  }
  fit() {
    this.view = this.fitView(this.w, this.h, this.pad());
    this.redraw(true);
  }
  put(lon, lat, { rot, zoom } = {}) {
    const [x, y] = lonLatToWorld(lon, lat);
    this.at = { x, y };
    this.placed = true;
    if (rot != null) this.rot = rot;
    this.fit();
    if (zoom) this.view.zoom = zoom;
    if (!still()) {
      const t0 = performance.now(),
        step = (t) => {
          const q = clamp((t - t0) / 650, 0, 1);
          this.drop = 1 - (1 - q) ** 3;
          this.redraw(true);
          if (q < 1) requestAnimationFrame(step);
        };
      this.drop = 0;
      requestAnimationFrame(step);
    }
    this.moved();
  }
  get lonLat() {
    return worldToLonLat(this.at.x, this.at.y);
  }
  setRotation(rad) {
    this.rot = rad;
    this.redraw(true);
    this.moved();
  }
  zoomBy(d, cx = this.w / 2, cy = this.h / 2) {
    const a = this.toWorld(cx, cy),
      z = clamp(this.view.zoom + d, 2, 16);
    this.view.zoom = z;
    const S = TILE * 2 ** z;
    this.view.x = a[0] - (cx - this.w / 2) / S;
    this.view.y = clamp(a[1] - (cy - this.h / 2) / S, 0, 1);
    this.redraw(true);
    this.moved();
  }
  toWorld(px, py) {
    const S = TILE * 2 ** this.view.zoom;
    return [this.view.x + (px - this.w / 2) / S, this.view.y + (py - this.h / 2) / S];
  }
  toScreen(p, v = this.view, w = this.w, h = this.h) {
    const S = TILE * 2 ** v.zoom,
      k = this.scale(v),
      c = Math.cos(this.rot),
      s = Math.sin(this.rot),
      x = p[0] * k,
      y = -p[1] * k;
    return [(this.at.x - v.x) * S + w / 2 + x * c - y * s, (this.at.y - v.y) * S + h / 2 + x * s + y * c];
  }
  inside(px, py) {
    const q = this.shape.hull.map((p) => this.toScreen(p));
    let hit = false;
    for (let i = 0, j = q.length - 1; i < q.length; j = i++)
      if (
        q[i][1] > py !== q[j][1] > py &&
        px < ((q[j][0] - q[i][0]) * (py - q[i][1])) / (q[j][1] - q[i][1]) + q[i][0]
      )
        hit = !hit;
    return hit;
  }
  moved() {
    clearTimeout(this.idle);
    this.onMove();
    this.idle = setTimeout(() => this.settle(), 350);
  }
  async settle() {
    const v = { ...this.view };
    await this.map.ready(v, this.w, this.h);
    if (v.x === this.view.x && v.zoom === this.view.zoom) this.onIdle();
  }

  redraw(now) {
    if (this.frame && !now) return;
    if (now && this.frame) cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      if (this.w) this.paint(this.g, this.view, this.w, this.h, this.ratio);
    });
  }
  paint(g, v, w, h, ratio, drop = this.drop, keep = []) {
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    const { labels } = this.map.draw(g, v, w, h),
      k = this.scale(v),
      [cx, cy] = this.toScreen([0, 0], v, w, h),
      H = this.world.h / 2;
    g.save();
    g.translate(cx, cy);
    g.rotate(this.rot);
    g.scale(k * (1.5 - drop / 2), -k * (1.5 - drop / 2));
    g.globalAlpha = drop;
    g.lineJoin = g.lineCap = 'round';
    for (const [n, a] of [
      [16, 0.1],
      [9, 0.16],
      [4.5, 0.3],
    ]) {
      g.strokeStyle = `rgba(255,79,154,${a})`;
      g.lineWidth = n / k;
      g.stroke(this.shape.land);
    }
    const f = g.createLinearGradient(0, H, 0, -H);
    f.addColorStop(0, 'rgba(116,92,255,.5)');
    f.addColorStop(0.5, 'rgba(255,79,154,.46)');
    f.addColorStop(1, 'rgba(255,161,74,.52)');
    g.fillStyle = f;
    g.fill(this.shape.land, 'evenodd');
    g.fillStyle = 'rgba(255,255,255,.17)';
    g.fill(this.shape.urban, 'evenodd');
    g.strokeStyle = 'rgba(60,8,44,.55)';
    g.lineWidth = 3.6 / k;
    g.stroke(this.shape.roads);
    g.strokeStyle = '#ffe2a6';
    g.lineWidth = 1.7 / k;
    g.stroke(this.shape.roads);
    g.strokeStyle = 'rgba(255,255,255,.9)';
    g.lineWidth = Math.max(60, 2.4 / k);
    g.lineCap = 'butt';
    g.stroke(this.shape.runways);
    g.lineCap = 'round';
    g.strokeStyle = '#fff';
    g.lineWidth = 1.25 / k;
    g.stroke(this.shape.land);
    g.restore();
    const names = [],
      busy = [...keep],
      big = clamp((k * 1000) / 34, 0.8, 1.45);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    for (const p of this.world.places) {
      if ((p.s === 2 && k < 0.036) || (p.s === 3 && k < 0.062)) continue;
      const [x, y] = this.toScreen(p.p, v, w, h),
        size = (p.id === 'vc' ? 23 : p.s === 1 ? 15.5 : 13) * big,
        name = p[this.lang] ?? p.en;
      g.font = `600 ${size}px ${HEAD}`;
      const t = name.toUpperCase(),
        tw = g.measureText(t).width / 2 + 6,
        th = size / 2 + 4;
      if (busy.some((b) => x + tw > b[0] && x - tw < b[2] && y + th > b[1] && y - th < b[3])) continue;
      names.push([t, x, y, size]);
      busy.push([x - tw, y - th, x + tw, y + th]);
    }
    this.map.drawLabels(g, labels, v, w, h, FONT, busy);
    g.globalAlpha = drop;
    for (const [t, x, y, size] of names) {
      g.font = `600 ${size}px ${HEAD}`;
      g.strokeStyle = '#4a0a35';
      g.lineWidth = 5;
      g.strokeText(t, x, y);
      g.fillStyle = '#fff';
      g.fillText(t, x, y);
    }
    g.globalAlpha = 1;
  }
  // The nearest real places to spots in the game, and the city everything lies on.
  labels(v = this.view, w = this.w, h = this.h) {
    const m = new Map();
    for (const [z, x, y] of this.map.cover(v, w, h))
      for (const l of this.map.get(z, x, y)?.labels ?? []) m.set(l.name + l.cls, l);
    return [...m.values()];
  }
  async under(ids) {
    const m = metresToWorld(this.at.y),
      c = Math.cos(this.rot),
      s = Math.sin(this.rot),
      at = this.at,
      seen = new Set();
    const spots = ids.map((id) => {
      const p = this.world.places.find((q) => q.id === id);
      return { p, x: at.x + (p.p[0] * c + p.p[1] * s) * m, y: at.y + (p.p[0] * s - p.p[1] * c) * m };
    });
    const pick = (list, q, max) => {
      let best = null,
        min = max;
      for (const l of list) {
        if (l.order === 0 || seen.has(l.name) || /mobile home|trailer|apartment|condo/i.test(l.name))
          continue;
        const d = Math.hypot(l.x - q.x, l.y - q.y) / m + (l.order > 3 ? 350 : 0);
        if (d < min) {
          min = d;
          best = l;
        }
      }
      if (best) seen.add(best.name);
      q.far = best ? Math.round(min) : null;
      return best?.name ?? null;
    };
    const lists = await Promise.all(spots.map((q) => this.map.namesNear(q.x, q.y)));
    const out = spots.map((q, i) => ({
      id: q.p.id,
      game: q.p[this.lang] ?? q.p.en,
      wet: this.map.isWater(q.x, q.y, this.view.zoom),
      real: null,
      q,
      l: lists[i],
    }));
    for (const o of out) if (!o.wet) o.real = pick(o.l, o.q, 2400);
    // New York and some other cities only have district names in the most detailed tiles.
    const none = out.filter((o) => !o.real && !o.wet),
      more = await Promise.all(none.map((o) => this.map.namesNear(o.q.x, o.q.y, 14)));
    none.forEach((o, i) => {
      o.real = pick([...more[i], ...o.l], o.q, 3800);
    });
    this.redraw();
    return out.map(({ id, game, real, wet, q }) => ({ id, game, real, wet, far: q.far ?? null }));
  }
  city() {
    const m = metresToWorld(this.at.y);
    let best = null,
      min = 1e9;
    for (const l of this.labels(this.fitView(this.w, this.h, 0))) {
      if (l.order > 1) continue;
      const d = Math.hypot(l.x - this.at.x, l.y - this.at.y) / m;
      if (d > (l.order ? 9000 : 16000)) continue;
      const q = d + l.rank * 900 + l.order * 6000;
      if (q < min) {
        min = q;
        best = l;
      }
    }
    return best?.name ?? '';
  }
  // A square 1600×1600 picture to share.
  async picture({ title = '', line = '', site = '', credit = CREDIT } = {}) {
    const n = 800,
      ratio = 2,
      cv = document.createElement('canvas'),
      g = cv.getContext('2d');
    cv.width = cv.height = n * ratio;
    const v = this.fitView(n, n, 0, title ? 0.74 : 0.86);
    if (title) v.y -= 34 / (TILE * 2 ** v.zoom);
    await Promise.all([
      this.map.ready(v, n, n),
      document.fonts?.load?.(`700 40px ${HEAD}`, title || site).catch(() => {}),
    ]);
    // No map labels under the title and the credit, so the text stays readable.
    this.paint(g, v, n, n, ratio, 1, [
      ...(title ? [[0, 0, n, 128]] : []),
      [0, n - 64, 32 + 5000 * this.scale(v) + 10, n],
      [n - 400, n - 70, n, n],
    ]);
    let f = g.createLinearGradient(0, 0, 0, 190);
    f.addColorStop(0, 'rgba(8,9,18,.94)');
    f.addColorStop(0.55, 'rgba(8,9,18,.72)');
    f.addColorStop(1, 'rgba(8,9,18,0)');
    if (title) {
      g.fillStyle = f;
      g.fillRect(0, 0, n, 190);
    }
    f = g.createLinearGradient(0, n - 110, 0, n);
    f.addColorStop(0, 'rgba(8,9,18,0)');
    f.addColorStop(1, 'rgba(8,9,18,.92)');
    g.fillStyle = f;
    g.fillRect(0, n - 110, n, 110);
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    g.fillStyle = '#fff';
    let size = 50;
    do {
      g.font = `700 ${size}px ${HEAD}`;
      size -= 2;
    } while (g.measureText(title.toUpperCase()).width > n - 64 && size > 22);
    g.fillText(title.toUpperCase(), 32, 74);
    g.font = `500 18.5px ${FONT}`;
    g.fillStyle = '#e4e2ee';
    g.fillText(line, 32, 106);
    const km = 5000 * this.scale(v);
    g.strokeStyle = '#fff';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(32, n - 44);
    g.lineTo(32, n - 36);
    g.lineTo(32 + km, n - 36);
    g.lineTo(32 + km, n - 44);
    g.stroke();
    g.font = `600 13px ${FONT}`;
    g.fillStyle = '#fff';
    g.fillText({ ru: '5 км', zh: '5 公里' }[this.lang] ?? '5 km', 32, n - 17);
    g.textAlign = 'right';
    g.font = `600 24px ${HEAD}`;
    g.fillText(site, n - 28, n - 36);
    g.font = `500 11px ${FONT}`;
    g.fillStyle = '#c9c6d8';
    g.fillText(credit, n - 28, n - 17);
    return new Promise((ok, no) =>
      cv.toBlob((b) => (b ? ok(b) : no(new Error('picture'))), 'image/jpeg', 0.92),
    );
  }
  listen() {
    const c = this.canvas,
      on = new Map();
    let mode = '',
      last = null,
      pinch = null,
      used = false;
    // On a page that scrolls, the wheel zooms only once the map is in use: otherwise it would trap the reader.
    const wheel = (e) =>
      used ||
      e.ctrlKey ||
      document.fullscreenElement ||
      (window.self === window.top && document.documentElement.scrollHeight <= innerHeight + 2);
    const pos = (e) => {
      const r = c.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const two = () => {
      const [a, b] = [...on.values()];
      return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.hypot(a[0] - b[0], a[1] - b[1]) };
    };
    c.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      used = true;
      c.setPointerCapture(e.pointerId);
      on.set(e.pointerId, pos(e));
      if (on.size === 1) {
        last = pos(e);
        mode = this.inside(...last) ? 'shape' : 'map';
        c.dataset.drag = mode;
      } else if (on.size === 2) {
        mode = 'pinch';
        pinch = two();
      }
    });
    c.addEventListener('pointermove', (e) => {
      if (!on.has(e.pointerId)) {
        if (e.pointerType === 'mouse') c.style.cursor = this.inside(...pos(e)) ? 'grab' : 'move';
        return;
      }
      on.set(e.pointerId, pos(e));
      const S = TILE * 2 ** this.view.zoom;
      if (mode === 'pinch' && on.size >= 2) {
        const q = two();
        this.view.x -= (q.x - pinch.x) / S;
        this.view.y -= (q.y - pinch.y) / S;
        this.zoomBy(Math.log2(q.d / pinch.d), q.x, q.y);
        pinch = q;
        return;
      }
      if (on.size !== 1 || !last) return;
      const p = pos(e),
        dx = (p[0] - last[0]) / S,
        dy = (p[1] - last[1]) / S;
      last = p;
      if (mode === 'shape') {
        this.at.x = (this.at.x + dx + 1) % 1;
        this.at.y = clamp(this.at.y + dy, 0.06, 0.94);
      } else if (mode === 'map') {
        this.view.x -= dx;
        this.view.y = clamp(this.view.y - dy, 0, 1);
      }
      this.redraw(true);
      this.moved();
    });
    const up = (e) => {
      on.delete(e.pointerId);
      if (on.size === 1) {
        last = [...on.values()][0];
        mode = 'map';
      }
      if (!on.size) {
        mode = '';
        last = null;
        delete c.dataset.drag;
      }
    };
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    c.addEventListener('gesturestart', (e) => e.preventDefault());
    c.addEventListener('pointerleave', () => {
      if (!on.size) used = false;
    });
    c.addEventListener(
      'wheel',
      (e) => {
        if (!wheel(e)) return;
        e.preventDefault();
        this.zoomBy(clamp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0022), -0.6, 0.6), ...pos(e));
      },
      { passive: false },
    );
    c.addEventListener('keydown', (e) => {
      const S = 40 / (TILE * 2 ** this.view.zoom),
        m = { ArrowLeft: [-S, 0], ArrowRight: [S, 0], ArrowUp: [0, -S], ArrowDown: [0, S] }[e.key];
      if (m) {
        this.at.x += m[0];
        this.at.y = clamp(this.at.y + m[1], 0.06, 0.94);
        this.redraw(true);
        this.moved();
      } else if (e.key === '+' || e.key === '=') this.zoomBy(0.5);
      else if (e.key === '-') this.zoomBy(-0.5);
      else return;
      e.preventDefault();
    });
  }
}
