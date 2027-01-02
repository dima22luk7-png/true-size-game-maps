// A dark map of the world on a plain <canvas>: OpenFreeMap vector tiles (OpenStreetMap data), no keys, no libraries.
import { readTile } from './mvt.js';

export const TILE = 512;
const SOURCE = 'https://tiles.openfreemap.org/planet';
export const C = {
  land: '#11131e',
  green: '#15251f',
  water: '#1b3654',
  stream: '#1b3654',
  runway: '#3a3d52',
  label: '#c3c7da',
  halo: '#0b0d16',
};
// Roads: [colour, width at zoom 11, extra width per zoom step, first tile zoom to draw]
const ROADS = {
  minor: ['#1f2231', 0.45, 0.5, 12],
  tertiary: ['#262a3b', 0.7, 0.55, 10],
  secondary: ['#31354a', 0.95, 0.6, 8],
  primary: ['#444660', 1.25, 0.6, 6],
  trunk: ['#6d5a5b', 1.5, 0.6, 4],
  motorway: ['#8c6a5c', 1.75, 0.65, 4],
};
const PLACES = { city: 0, town: 1, village: 2, suburb: 2, quarter: 3, neighbourhood: 4, hamlet: 5 };
const LOCAL = { en: ['name:en'], ru: ['name:ru'], zh: ['name:zh-Hans', 'name:zh', 'name:en'] };
const SPELLED = ['name', 'name:latin', ...new Set(Object.values(LOCAL).flat())];
const NAMES = ['class', 'rank', 'capital', ...SPELLED];
const WANT = {
  landcover: { keys: ['class'], keep: (q) => q.class === 'wood' || q.class === 'grass' },
  park: { keys: ['class'], keep: (q, t) => t === 3 },
  water: { keys: ['class'], keep: (q, t) => t === 3 },
  waterway: { keys: ['class'], keep: (q) => q.class === 'river' || q.class === 'canal' },
  aeroway: { keys: ['class'], keep: (q) => q.class === 'runway' },
  transportation: { keys: ['class', 'ramp'], keep: (q) => ROADS[q.class] && !q.ramp },
  place: { keys: NAMES, keep: (q, t) => t === 1 && q.class in PLACES },
};

let template;
const tileUrl = () =>
  (template ??= fetch(SOURCE)
    .then((r) => {
      if (!r.ok) throw new Error('map ' + r.status);
      return r.json();
    })
    .then((j) => j.tiles[0])
    .catch((e) => {
      template = undefined;
      throw e;
    }));

export const lonLatToWorld = (lon, lat) => {
  const s = Math.sin((Math.max(-85, Math.min(85, lat)) * Math.PI) / 180);
  return [(lon + 180) / 360, 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)];
};
export const worldToLonLat = (x, y) => [
  x * 360 - 180,
  (Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI,
];
export const metresToWorld = (y) => 1 / (40075016.686 * Math.cos((worldToLonLat(0, y)[1] * Math.PI) / 180));

export class Basemap {
  constructor({ lang = 'en', ratio = 2, onChange = () => {} } = {}) {
    this.lang = lang;
    this.ratio = ratio;
    this.onChange = onChange;
    this.tiles = new Map();
    this.names = new Map();
    this.near = new Map();
    this.failed = false;
  }
  name(q) {
    const key = (LOCAL[this.lang] ?? LOCAL.en).find((k) => q[k]);
    // Small places in China often have only the local name, and that is the Chinese one.
    if (this.lang === 'zh' && !/^name:zh/.test(key) && /^[\u4e00-\u9fff]+$/.test(q.name)) return q.name;
    return q[key] || q['name:latin'] || q.name || '';
  }
  get(z, x, y) {
    const n = 2 ** z;
    if (y < 0 || y >= n) return null;
    x = ((x % n) + n) % n;
    const id = `${z}/${x}/${y}`;
    let t = this.tiles.get(id);
    if (t) {
      this.tiles.delete(id);
      this.tiles.set(id, t);
      return t;
    }
    t = { z, x, y, canvas: null, labels: [], ready: false, done: null };
    this.tiles.set(id, t);
    t.done = this.load(t)
      .catch(() => {
        this.failed = true;
        this.tiles.delete(id);
      })
      .then(() => this.onChange());
    // Phone memory: keep at most 36 tiles, the oldest go first.
    if (this.tiles.size > 36)
      for (const [k, o] of this.tiles) {
        if (this.tiles.size <= 36) break;
        if (o.ready && k !== id) {
          if (o.canvas) o.canvas.width = 0;
          this.tiles.delete(k);
        }
      }
    return t;
  }
  async load(t) {
    const url = (await tileUrl()).replace('{z}', t.z).replace('{x}', t.x).replace('{y}', t.y);
    const r = await fetch(url);
    if (!r.ok && r.status !== 204 && r.status !== 404) throw new Error('tile ' + r.status);
    const buf = r.status === 200 ? await r.arrayBuffer() : new ArrayBuffer(0);
    this.paint(t, buf.byteLength ? readTile(buf, WANT) : {});
    t.ready = true;
    this.failed = false;
  }
  paint(t, L) {
    const px = Math.round(TILE * this.ratio),
      cv = document.createElement('canvas'),
      g = cv.getContext('2d');
    cv.width = cv.height = px;
    const k = px / (Object.values(L)[0]?.extent ?? 4096),
      u = px / TILE;
    const trace = (path, lines, close) => {
      for (const l of lines) {
        path.moveTo(l[0] * k, l[1] * k);
        for (let i = 2; i < l.length; i += 2) path.lineTo(l[i] * k, l[i + 1] * k);
        if (close) path.closePath();
      }
    };
    const all = (name, test, close) => {
      const q = new Path2D();
      for (const f of L[name]?.features ?? []) if (test(f)) trace(q, f.lines, close);
      return q;
    };
    g.fillStyle = C.land;
    g.fillRect(0, 0, px, px);
    g.fillStyle = C.green;
    g.fill(all('landcover', (f) => f.type === 3, true));
    g.fill(all('park', () => true, true));
    g.fillStyle = C.water;
    g.fill(all('water', () => true, true));
    g.lineJoin = g.lineCap = 'round';
    g.strokeStyle = C.stream;
    g.lineWidth = 1.1 * u;
    g.stroke(all('waterway', () => true));
    g.strokeStyle = C.runway;
    g.lineWidth = 2.2 * u;
    g.stroke(all('aeroway', (f) => f.type === 2));
    for (const [cls, [color, w, step, from]] of Object.entries(ROADS)) {
      if (t.z < from) continue;
      g.strokeStyle = color;
      g.lineWidth = Math.max(0.35, w + (t.z - 11) * step) * u;
      g.stroke(all('transportation', (f) => f.type === 2 && f.props.class === cls));
    }
    t.canvas = cv;
    t.labels = this.places(t, L);
  }
  places(t, L) {
    const n = 2 ** t.z,
      e = L.place?.extent ?? 4096;
    return (L.place?.features ?? [])
      .map((f) => ({
        name: this.name(f.props),
        cls: f.props.class,
        order: PLACES[f.props.class],
        rank: f.props.rank ?? 20,
        x: (t.x + f.lines[0][0] / e) / n,
        y: (t.y + f.lines[0][1] / e) / n,
      }))
      .filter((l) => l.name);
  }
  // Tiles needed for a view {x, y = centre in world units 0…1, zoom} that is w × h pixels.
  cover(v, w, h) {
    const z = Math.max(0, Math.min(14, Math.floor(v.zoom + 0.35))),
      n = 2 ** z,
      s = (TILE * 2 ** v.zoom) / n,
      out = [];
    const x0 = Math.floor(v.x * n - w / 2 / s),
      x1 = Math.floor(v.x * n + w / 2 / s),
      y0 = Math.floor(v.y * n - h / 2 / s),
      y1 = Math.floor(v.y * n + h / 2 / s);
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++)
        out.push([z, x, y, (x - v.x * n) * s + w / 2, (y - v.y * n) * s + h / 2, s]);
    return out.sort(
      (a, b) =>
        Math.hypot(a[3] + s / 2 - w / 2, a[4] + s / 2 - h / 2) -
        Math.hypot(b[3] + s / 2 - w / 2, b[4] + s / 2 - h / 2),
    );
  }
  // Only the names around a point (a zoom 12 tile): they tell what ends up under each place in the game.
  namesNear(x, y, z = 12) {
    const n = 2 ** z,
      ix = Math.floor(x * n),
      iy = Math.floor(y * n),
      fx = x * n - ix,
      fy = y * n - iy,
      dx = fx < 0.5 ? -1 : 1,
      dy = fy < 0.5 ? -1 : 1,
      out = [[ix, iy]];
    if (Math.abs(fx - 0.5) > 0.3) out.push([ix + dx, iy]);
    if (Math.abs(fy - 0.5) > 0.3) out.push([ix, iy + dy]);
    return Promise.all(
      out.map(([a, b]) => {
        const id = `${z}/${((a % n) + n) % n}/${b}`;
        if (!this.names.has(id))
          this.names.set(
            id,
            tileUrl()
              .then((u) => fetch(u.replace('{z}/{x}/{y}', id)))
              .then((r) => (r.status === 200 ? r.arrayBuffer() : null))
              .then((q) => {
                const t = { z, x: a, y: b };
                return q ? this.places(t, readTile(q, { place: WANT.place })) : [];
              })
              .then((l) => {
                this.near.set(id, l);
                return l;
              })
              .catch(() => {
                this.names.delete(id);
                return [];
              }),
          );
        return this.names.get(id);
      }),
    ).then((l) => l.flat());
  }
  // A town that is not in our list: look for its label on the map around (x, y), within roughly 300–400 km.
  async search(text, x, y) {
    const plain = (s) =>
        (s ?? '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/ё/g, 'е')
          .replace(/[^a-zа-я0-9\u4e00-\u9fff]+/g, ' ')
          .trim(),
      q = plain(text),
      z = 8,
      n = 2 ** z,
      u = await tileUrl(),
      jobs = [];
    if (q.length < (/[\u4e00-\u9fff]/.test(q) ? 2 : 3)) return null;
    for (let a = -2; a <= 2; a++)
      for (let b = -2; b <= 2; b++) jobs.push([Math.floor(x * n) + a, Math.floor(y * n) + b]);
    const rows = (
      await Promise.all(
        jobs.map(async ([a, b]) => {
          const r = await fetch(u.replace('{z}/{x}/{y}', `${z}/${((a % n) + n) % n}/${b}`));
          if (r.status !== 200) return [];
          const L = readTile(await r.arrayBuffer(), { place: WANT.place }).place,
            e = L?.extent ?? 4096;
          return (L?.features ?? []).map((f) => ({
            name: this.name(f.props),
            all: SPELLED.map((k) => plain(f.props[k])),
            order: PLACES[f.props.class],
            x: (a + f.lines[0][0] / e) / n,
            y: (b + f.lines[0][1] / e) / n,
          }));
        }),
      )
    )
      .flat()
      .filter((r) => r.order <= 2);
    const near = (l) =>
      l.sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0] ?? null;
    return (
      near(rows.filter((r) => r.all.includes(q))) ??
      near(rows.filter((r) => r.all.some((s) => s.startsWith(q))))
    );
  }
  // Is there water at this point? Read from the colour of a tile that is already drawn.
  isWater(x, y, zoom) {
    for (let z = Math.max(0, Math.min(14, Math.floor(zoom + 0.35))); z >= 0; z--) {
      const n = 2 ** z,
        t = this.tiles.get(`${z}/${Math.floor((((x % 1) + 1) % 1) * n)}/${Math.floor(y * n)}`);
      if (!t?.ready || !t.canvas?.width) continue;
      const px = t.canvas.width,
        f = (q) => Math.min(px - 1, Math.floor((q * n - Math.floor(q * n)) * px)),
        d = t.canvas.getContext('2d').getImageData(f(((x % 1) + 1) % 1), f(y), 1, 1).data;
      return Math.abs(d[0] - 27) + Math.abs(d[1] - 54) + Math.abs(d[2] - 84) < 12;
    }
    return false;
  }
  async ready(v, w, h) {
    for (let i = 0; i < 3; i++)
      await Promise.all(this.cover(v, w, h).map(([z, x, y]) => this.get(z, x, y)?.done));
  }
  draw(g, v, w, h) {
    g.fillStyle = C.land;
    g.fillRect(0, 0, w, h);
    let missing = 0;
    const labels = new Map();
    for (const [z, x, y, px, py, s] of this.cover(v, w, h)) {
      const t = this.get(z, x, y);
      if (!t) continue;
      if (t.ready) {
        g.drawImage(t.canvas, px, py, s + 0.6, s + 0.6);
        for (const l of t.labels) labels.set(l.name + l.cls, l);
        continue;
      }
      missing++;
      // While a tile loads, show the matching part of a coarser one.
      for (let d = 1; d <= 4 && z - d >= 0; d++) {
        const n = 2 ** (z - d),
          ax = ((Math.floor(x / 2 ** d) % n) + n) % n,
          ay = Math.floor(y / 2 ** d),
          a = this.tiles.get(`${z - d}/${ax}/${ay}`);
        if (!a?.ready || !a.canvas.width) continue;
        const f = a.canvas.width / 2 ** d,
          m = 2 ** d;
        g.drawImage(
          a.canvas,
          (((x % m) + m) % m) * f,
          (((y % m) + m) % m) * f,
          f,
          f,
          px,
          py,
          s + 0.6,
          s + 0.6,
        );
        break;
      }
    }
    // District names from zoom 12 tiles, for when the map itself is too coarse to show them.
    const S = TILE * 2 ** v.zoom;
    if (v.zoom < 12)
      for (const list of this.near.values())
        for (const l of list)
          if (Math.abs(l.x - v.x) * S < w && Math.abs(l.y - v.y) * S < h && !labels.has(l.name + l.cls))
            labels.set(l.name + l.cls, l);
    return { missing, labels: [...labels.values()] };
  }
  // Labels: important ones first, no overlaps; `busy` holds rectangles already taken by the game's own labels.
  drawLabels(g, labels, v, w, h, font, busy = []) {
    const S = TILE * 2 ** v.zoom,
      taken = busy.slice();
    labels.sort((a, b) => a.order - b.order || a.rank - b.rank);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    let left = Math.round((w * h) / 13000);
    for (const l of labels) {
      if (left <= 0) break;
      const x = (l.x - v.x) * S + w / 2,
        y = (l.y - v.y) * S + h / 2;
      if (x < -40 || y < -10 || x > w + 40 || y > h + 10) continue;
      const size = l.order === 0 ? (l.rank <= 5 ? 19 : 16) : l.order === 1 ? 13.5 : l.order === 2 ? 12 : 11;
      g.font = `${l.order < 2 ? 600 : 500} ${size}px ${font}`;
      const tw = g.measureText(l.name).width / 2 + 5,
        th = size / 2 + 4;
      if (taken.some((b) => x + tw > b[0] && x - tw < b[2] && y + th > b[1] && y - th < b[3])) continue;
      taken.push([x - tw, y - th, x + tw, y + th]);
      left--;
      g.globalAlpha = l.order < 2 ? 1 : 0.82;
      g.strokeStyle = C.halo;
      g.lineWidth = 3.5;
      g.strokeText(l.name, x, y);
      g.fillStyle = C.label;
      g.fillText(l.name, x, y);
    }
    g.globalAlpha = 1;
  }
}
