// Reads vector tiles (Mapbox Vector Tile 2.1) without libraries: only the layers and fields we ask for.
// want = { layer: { keys: ['class', …], keep: (props, type) => boolean } }; type: 1 point, 2 line, 3 polygon.
const text = new TextDecoder();

export function readTile(buffer, want) {
  const u8 = new Uint8Array(buffer);
  const view = new DataView(buffer);
  let p = 0;
  const varint = () => {
    let r = 0,
      s = 1,
      b;
    do {
      b = u8[p++];
      r += (b & 127) * s;
      s *= 128;
    } while (b > 127);
    return r;
  };
  const string = () => {
    const n = varint();
    const s = text.decode(u8.subarray(p, p + n));
    p += n;
    return s;
  };
  const skip = (wire) => {
    if (wire === 0) varint();
    else if (wire === 1) p += 8;
    else if (wire === 2) {
      const n = varint();
      p += n;
    } else if (wire === 5) p += 4;
    else throw new Error('Unknown wire type ' + wire);
  };
  const value = () => {
    const end = varint() + p;
    let v = null;
    while (p < end) {
      const t = varint(),
        f = t >> 3;
      if (f === 1) v = string();
      else if (f === 2) {
        v = view.getFloat32(p, true);
        p += 4;
      } else if (f === 3) {
        v = view.getFloat64(p, true);
        p += 8;
      } else if (f === 4 || f === 5) v = varint();
      else if (f === 6) {
        const n = varint();
        v = n % 2 ? -(n + 1) / 2 : n / 2;
      } else if (f === 7) v = varint() === 1;
      else skip(t & 7);
    }
    p = end;
    return v;
  };
  // Geometry: an array of lines, each a flat list x, y, x, y… in tile units (0…extent).
  const geometry = (from, to) => {
    const out = [];
    let cur = null,
      x = 0,
      y = 0,
      cmd = 0,
      len = 0;
    p = from;
    while (p < to || len) {
      if (!len) {
        const c = varint();
        cmd = c & 7;
        len = c >> 3;
        if (!len) break;
      }
      len--;
      if (cmd === 7) {
        if (cur) cur.push(cur[0], cur[1]);
        continue;
      }
      const a = varint(),
        b = varint();
      x += (a >>> 1) ^ -(a & 1);
      y += (b >>> 1) ^ -(b & 1);
      if (cmd === 1) {
        cur = [];
        out.push(cur);
      }
      cur.push(x, y);
    }
    return out;
  };
  const out = {};
  const layer = (end) => {
    let name = '',
      extent = 4096;
    const keys = [],
      values = [],
      raw = [];
    while (p < end) {
      const t = varint(),
        f = t >> 3;
      if (f === 1) name = string();
      else if (f === 2) {
        const n = varint();
        raw.push(p, p + n);
        p += n;
      } else if (f === 3) keys.push(string());
      else if (f === 4) values.push(value());
      else if (f === 5) extent = varint();
      else skip(t & 7);
    }
    const w = want[name];
    if (!w) return;
    const cols = keys.map((k) => (w.keys.includes(k) ? k : null));
    const features = [];
    for (let i = 0; i < raw.length; i += 2) {
      const stop = raw[i + 1],
        props = {};
      let type = 0,
        g0 = 0,
        g1 = 0;
      p = raw[i];
      while (p < stop) {
        const t = varint(),
          f = t >> 3;
        if (f === 2) {
          const e = varint() + p;
          while (p < e) {
            const k = varint(),
              v = varint();
            if (cols[k]) props[cols[k]] = values[v];
          }
        } else if (f === 3) type = varint();
        else if (f === 4) {
          const n = varint();
          g0 = p;
          g1 = p + n;
          p = g1;
        } else skip(t & 7);
      }
      if (g1 > g0 && (!w.keep || w.keep(props, type)))
        features.push({ props, type, lines: geometry(g0, g1) });
    }
    out[name] = { extent, features };
  };
  while (p < u8.length) {
    const t = varint();
    if (t >> 3 === 3) {
      const end = varint() + p;
      layer(end);
      p = end;
    } else skip(t & 7);
  }
  return out;
}
