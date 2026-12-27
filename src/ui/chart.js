// The island as a printed sea chart: every tile in its topic's ink, names lettered along the land, lights marked in magenta.
import { SIDES, chance, corner, key, spot } from '../core/hex.js';
import { LEVELS } from '../core/state.js';
import { SEA } from '../scene/sea-inks.js';
import { s } from './dom.js';

const INK = '#1c3a44';
const LIGHT = '#a3246b';
const REACH = [0, 0, 5, 9, 14, 20, 27];
const f = (n) => n.toFixed(2);

const hexagon = (t, size = 1.02) => { const [x, z] = spot(t.q, t.r); return `M${SIDES.map((_, i) => corner(i, size).map((v, k) => f(v + (k ? z : x))).join(' ')).join('L')}Z`; };
/** Sides of tiles, as path pieces, kept when test says so. */
const sides = (view, test) => view.tiles.flatMap((t) => { const [x, z] = spot(t.q, t.r); return SIDES.flatMap(([a, b], i) => { if (!test(t, view.at.get(key(t.q + a, t.r + b)))) return []; const [[p, q], [u, v]] = [corner(i), corner(i + 1)]; return `M${f(x + p)} ${f(z + q)}L${f(x + u)} ${f(z + v)}`; }); }).join('');

/** A gentle curve through a topic's land for its name to stand on, and the size the name can have. */
function lettering(topic, tiles) {
  const pts = tiles.map((t) => spot(t.q, t.r));
  const n = pts.length;
  const [mx, mz] = pts.reduce(([a, b], [x, z]) => [a + x / n, b + z / n], [0, 0]);
  let [xx, zz, xz] = [0.01, 0, 0];
  for (const [x, z] of pts) { xx += (x - mx) ** 2; zz += (z - mz) ** 2; xz += (x - mx) * (z - mz); }
  const a = Math.max(-0.75, Math.min(0.75, 0.5 * Math.atan2(2 * xz, xx - zz)));
  const [c, d] = [Math.cos(a), Math.sin(a)];
  const own = pts.map(([x, z]) => [(x - mx) * c + (z - mz) * d, (z - mz) * c - (x - mx) * d]);
  const along = own.map((p) => p[0]).sort((p, q) => p - q);
  const long = along[Math.floor((n - 1) * 0.95)] - along[Math.floor((n - 1) * 0.05)] + 1.6;
  const across = Math.sqrt(own.reduce((sum, p) => sum + p[1] ** 2, 0) / n) * 2 + 1.2;
  const size = Math.max(0.95, Math.min((long * 0.94) / (topic.name.length * 0.56), across * 0.62, 2.5));
  const end = (sign) => { const near = own.filter((p) => p[0] * sign > long * 0.22); return near.length ? near.reduce((sum, p) => sum + p[1], 0) / near.length : 0; };
  const [ax, az] = spot(topic.anchor.q, topic.anchor.r);
  const light = (az - mz) * c - (ax - mx) * d;
  const beside = Math.abs((ax - mx) * c + (az - mz) * d) < long * 0.45 && Math.abs(light) < size * 0.95 ? (light > 0 ? light - size * 0.95 : light + size * 1.05) : 0;
  const half = Math.max(long * 0.62, topic.name.length * size * 0.42);
  const bend = Math.max(-1.6, Math.min(1.6, (end(-1) + end(1)) / 2)) * 0.8;
  const at = (u, v) => `${f(mx + u * c - (v + beside + size * 0.32) * d)} ${f(mz + u * d + (v + beside + size * 0.32) * c)}`;
  const spare = (long * 0.86 - topic.name.length * size * 0.5) / topic.name.length;
  return { path: `M${at(-half, bend)}Q${at(0, -bend)} ${at(half, bend)}`, size, spread: Math.max(0.01, Math.min(size * 0.42, spare)) };
}

/** Depths written in the water: the further out, the deeper. */
function soundings(view) {
  const out = [];
  const pts = view.tiles.map((t) => spot(t.q, t.r));
  if (!pts.length) return out;
  const [x0, x1, z0, z1] = [Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))];
  for (let i = -8; i < (x1 - x0) / 5 + 8; i++) for (let j = -8; j < (z1 - z0) / 5 + 8; j++) {
    const [x, z] = [x0 + (i + chance('sx', i, j) * 0.8) * 5, z0 + (j + chance('sz', i, j) * 0.8) * 5];
    const near = Math.min(...pts.map(([a, b]) => Math.hypot(a - x, b - z)));
    if (near < 2.1 || near > 30 || chance('skip', i, j) < 0.2) continue;
    out.push(s('text', { x: f(x), y: f(z) }, String(Math.round(1 + (near - 1.4) ** 1.32 * 1.5 + chance('deep', i, j) * 4))));
  }
  return out;
}
const flare = (t) => {
  const [x, z] = spot(t.anchor.q, t.anchor.r);
  const k = 0.5 + t.level * 0.13;
  return s('g', { transform: `translate(${f(x)} ${f(z)})` },
    t.level > 1 && s('circle', { r: REACH[t.level] * 0.62, fill: 'none', stroke: LIGHT, 'stroke-width': 0.05, 'stroke-dasharray': '.5 .34', opacity: 0.5 }),
    t.level > 0 && s('path', { d: `M0 0C${f(k * 0.9)} ${f(-k * 0.35)} ${f(k * 2.1)} ${f(-k * 0.9)} ${f(k * 2.2)} ${f(-k * 1.5)}C${f(k * 2)} ${f(-k * 2.1)} ${f(k * 0.7)} ${f(-k * 1.2)} 0 0Z`, fill: LIGHT, opacity: 0.86 }),
    s('circle', { r: 0.3, fill: '#fff', stroke: INK, 'stroke-width': 0.12 }), s('circle', { r: 0.09, fill: INK }),
    t.level === 6 && s('path', { d: Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; const r = i % 2 ? 0.42 : 0.92; return `${i ? 'L' : 'M'}${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`; }).join('') + 'Z', fill: 'none', stroke: INK, 'stroke-width': 0.09 }));
};

function rose() {
  const ticks = Array.from({ length: 72 }, (_, i) => { const a = (i * Math.PI) / 36; const r = i % 9 === 0 ? 40 : i % 3 === 0 ? 43 : 45.5; return `M${f(Math.sin(a) * r)} ${f(-Math.cos(a) * r)}L${f(Math.sin(a) * 48)} ${f(-Math.cos(a) * 48)}`; }).join('');
  const star = (n, long, wide, turn) => Array.from({ length: n }, (_, i) => s('g', { transform: `rotate(${(i * 360) / n + turn})` }, s('path', { d: `M0 ${-long}L${wide} ${-wide}L0 0Z`, fill: LIGHT }), s('path', { d: `M0 ${-long}L${-wide} ${-wide}L0 0Z`, fill: '#fff', stroke: LIGHT, 'stroke-width': 0.7 })));
  return s('svg', { class: 'rose', viewBox: '-56 -66 112 122', 'aria-hidden': 'true' }, s('circle', { r: 48, fill: 'none', stroke: LIGHT, 'stroke-width': 0.8 }), s('circle', { r: 38, fill: 'none', stroke: LIGHT, 'stroke-width': 0.4 }), s('path', { d: ticks, stroke: LIGHT, 'stroke-width': 0.7 }), ...star(4, 24, 5, 45), ...star(4, 37, 6, 0), s('text', { y: -52, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: LIGHT }, 'N'));
}

export function createChart(host, { onOpen }) {
  const world = s('g');
  const sheet = s('svg', { class: 'sheet', role: 'img', 'aria-label': 'Chart of the island' }, world);
  host.append(sheet, rose());
  let frame = { x: 0, z: 0, scale: 12 };
  let [w, h] = [1, 1];
  const apply = () => { world.setAttribute('transform', `translate(${f(w / 2 - frame.x * frame.scale)} ${f(h / 2 - frame.z * frame.scale)}) scale(${frame.scale.toFixed(4)})`); world.style.setProperty('--depth', `${f(Math.min(15, Math.max(9.5, frame.scale * 0.9)) / frame.scale)}px`); world.classList.toggle('sparse', frame.scale < 9); };

  function draw(view) {
    const coast = sides(view, (t, other) => !other);
    const grid = [];
    for (let i = -30; i <= 30; i++) grid.push(`M${i * 10} -300V300M-300 ${i * 10}H300`);
    const own = view.topics.map((t, i) => view.tiles.filter((x) => x.of === i));
    world.replaceChildren(
      ...SEA.bands.map(([d, color]) => s('path', { d: coast, stroke: color, 'stroke-width': d * 2, 'stroke-linecap': 'round', fill: 'none' })),
      s('path', { d: grid.join(''), stroke: INK, 'stroke-width': 0.035, opacity: 0.28 }),
      s('g', { class: 'soundings', fill: '#4e7581' }, ...soundings(view)),
      ...view.topics.map((t, i) => s('path', { class: 'land', 'data-topic': t.id, d: own[i].map((x) => hexagon(x)).join(''), fill: t.ink, onclick: null })),
      s('path', { d: sides(view, (t, other) => other && other.of === t.of && t.n < other.n), stroke: '#fff', 'stroke-width': 0.05, opacity: 0.5 }),
      s('path', { d: sides(view, (t, other) => other && other.of > t.of), stroke: INK, 'stroke-width': 0.09, 'stroke-dasharray': '.26 .16', opacity: 0.8 }),
      s('path', { d: coast, stroke: INK, 'stroke-width': 0.16, 'stroke-linecap': 'round' }),
      ...view.ways.map((way) => s('path', { d: way.way.map((p, i) => `${i ? 'L' : 'M'}${spot(p.q, p.r).map(f).join(' ')}`).join(''), fill: 'none', stroke: INK, 'stroke-width': 0.13, 'stroke-dasharray': '.05 .3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })),
      ...view.topics.map(flare),
      s('g', { class: 'names' }, ...view.topics.flatMap((t, i) => {
        if (!t.known) return [];
        const l = lettering(t, own[i]);
        return [s('path', { id: `way-${t.id}`, d: l.path, fill: 'none' }), s('text', { 'font-size': f(l.size), 'letter-spacing': f(l.spread), 'stroke-width': f(l.size * 0.2) }, s('textPath', { href: `#way-${t.id}`, startOffset: '50%', 'text-anchor': 'middle' }, t.name), s('title', {}, `${t.name}: ${LEVELS[t.level]}`))];
      })));
  }
  const limit = (scale) => Math.min(90, Math.max(2.5, scale));
  function setFrame(next) { frame = { ...next, scale: limit(next.scale) }; apply(); }
  function zoomAt(px, py, by) {
    const scale = limit(frame.scale * by);
    const [x, z] = [frame.x + (px - w / 2) / frame.scale, frame.z + (py - h / 2) / frame.scale];
    setFrame({ x: x - (px - w / 2) / scale, z: z - (py - h / 2) / scale, scale });
  }
  const held = new Map();
  let moved = 0;
  sheet.addEventListener('pointerdown', (e) => { sheet.setPointerCapture(e.pointerId); held.set(e.pointerId, [e.clientX, e.clientY]); if (held.size === 1) moved = 0; });
  sheet.addEventListener('pointermove', (e) => {
    const was = held.get(e.pointerId);
    if (!was) return;
    const now = [e.clientX, e.clientY];
    const other = [...held].find(([id]) => id !== e.pointerId)?.[1];
    if (other) zoomAt((now[0] + other[0]) / 2, (now[1] + other[1]) / 2, Math.hypot(now[0] - other[0], now[1] - other[1]) / Math.max(1, Math.hypot(was[0] - other[0], was[1] - other[1])));
    const share = other ? 0.5 : 1;
    moved += Math.hypot(now[0] - was[0], now[1] - was[1]);
    setFrame({ ...frame, x: frame.x - ((now[0] - was[0]) * share) / frame.scale, z: frame.z - ((now[1] - was[1]) * share) / frame.scale });
    held.set(e.pointerId, now);
  });
  const drop = (e) => {
    held.delete(e.pointerId);
    if (e.type !== 'pointerup' || moved > 6) return;
    const id = document.elementsFromPoint(e.clientX, e.clientY).find((el) => el.dataset?.topic)?.dataset.topic;
    if (id) onOpen(id);
  };
  sheet.addEventListener('pointerup', drop);
  sheet.addEventListener('pointercancel', drop);
  sheet.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0014)); }, { passive: false });
  return {
    draw, setFrame, zoom: (by) => zoomAt(w / 2, h / 2, by), get frame() { return frame; },
    resize(width, height) { [w, h] = [width, height]; sheet.setAttribute('viewBox', `0 0 ${w} ${h}`); apply(); },
    /** The frame that shows a circle of ground in the free part of the screen. */
    fit(circle, { left = 0, right = 0, top = 0, bottom = 0 }) {
      const scale = Math.min(32, Math.min(w - left - right, h - top - bottom) / 2 / (circle.r * 1.04));
      return { x: circle.x - (left - right) / 2 / scale, z: circle.z - (top - bottom) / 2 / scale, scale };
    },
    light(id) { for (const el of world.querySelectorAll('.land')) el.classList.toggle('dim', Boolean(id) && el.dataset.topic !== id); },
  };
}
