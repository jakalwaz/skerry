// Every small thing on the island, built from a few plain solids with painted corners. A corner whose glow is above 0 is a light at night.
import { BoxGeometry, BufferAttribute, Color, ConeGeometry, CylinderGeometry, IcosahedronGeometry, SphereGeometry, TorusGeometry } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { chance } from '../core/hex.js';

const ink = new Color();
/** Paints a solid; tip gives the colour at its top, glow makes it a light. */
function paint(geometry, color, { at = [0, 0, 0], turn = [0, 0, 0], size = [1, 1, 1], tip = color, glow = 0 } = {}) {
  const g = (geometry.index ? geometry.toNonIndexed() : geometry).scale(...size).rotateX(turn[0]).rotateZ(turn[2]).rotateY(turn[1]);
  g.computeVertexNormals();
  g.computeBoundingBox();
  const { min, max } = g.boundingBox;
  const [a, b] = [new Color(color), new Color(tip)];
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) ink.copy(a).lerp(b, (g.attributes.position.getY(i) - min.y) / (max.y - min.y || 1)).toArray(colors, i * 3);
  g.translate(...at);
  g.setAttribute('color', new BufferAttribute(colors, 3));
  g.setAttribute('aGlow', new BufferAttribute(new Float32Array(n).fill(glow), 1));
  g.deleteAttribute('uv');
  return g;
}
const tube = (low, high, tall, sides = 10) => new CylinderGeometry(high, low, tall, sides).translate(0, tall / 2, 0);
const cone = (r, tall, sides = 7) => new ConeGeometry(r, tall, sides).translate(0, tall / 2, 0);
const box = (w, h, d) => new BoxGeometry(w, h, d).translate(0, h / 2, 0);
/** A rough ball, for leaves and stones. */
function lump(r, name, detail = 1, rough = 0.22) {
  const g = new IcosahedronGeometry(r, detail);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const s = 1 - rough / 2 + rough * chance(name, p.getX(i).toFixed(3), p.getY(i).toFixed(3), p.getZ(i).toFixed(3));
    p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s);
  }
  return g;
}
const join = (...parts) => mergeGeometries(parts.flat());

const leafy = (name, low, high, trunk = '#6d5140') => join(
  paint(tube(0.055, 0.035, 0.5, 5), trunk),
  paint(lump(0.36, name), low, { at: [0, 0.72, 0], tip: high }), paint(lump(0.25, `${name}2`), low, { at: [0.22, 0.56, 0.08], tip: high }), paint(lump(0.23, `${name}3`), low, { at: [-0.17, 0.6, -0.14], tip: high }), paint(lump(0.2, `${name}4`), low, { at: [0.02, 1, 0.05], tip: high }));

const lamp = (y, r, bright) => [
  paint(tube(r * 1.45, r * 1.45, 0.045, 14), '#3c4147', { at: [0, y - 0.05, 0] }),
  paint(new SphereGeometry(r * 0.78, 10, 8), '#fff0c4', { at: [0, y + r * 1.05, 0], glow: bright }),
  ...[0, 1, 2, 3, 4, 5].map((i) => paint(tube(0.012, 0.012, r * 2.1, 3), '#3c4147', { at: [Math.cos(i * 1.047) * r, y, Math.sin(i * 1.047) * r] })),
];
/** A tower with painted bands, windows, a gallery, a lamp room and a roof. */
function tower(tall, wide, band, bands, bright) {
  const top = wide * 0.62;
  const at = (k) => wide + (top - wide) * k;
  const parts = [paint(tube(wide * 1.35, wide * 1.2, 0.16, 14), '#a9a69c', { at: [0, -0.04, 0] })];
  const n = bands * 2 + 1;
  for (let i = 0; i < n; i++) parts.push(paint(tube(at(i / n), at((i + 1) / n), tall / n + 0.004, 16), i % 2 ? band : '#f4f1e8', { at: [0, 0.1 + (tall * i) / n, 0] }));
  for (let i = 0; i < Math.round(tall * 1.1); i++) { const k = (i + 0.7) / (tall * 1.1); parts.push(paint(box(0.09, 0.14, 0.04), '#ffdf9c', { at: [Math.sin(i * 2.1) * at(k) * 0.97, 0.1 + tall * k, Math.cos(i * 2.1) * at(k) * 0.97], turn: [0, i * 2.1, 0], glow: 0.7 })); }
  const y = tall + 0.14;
  const r = top * 0.82;
  parts.push(paint(tube(top * 1.1, top * 1.55, 0.09, 16), '#e4dfd2', { at: [0, y - 0.09, 0] }), ...lamp(y + 0.05, r, bright), paint(cone(r * 1.45, r * 1.25, 12), band, { at: [0, y + r * 2.1, 0] }), paint(new SphereGeometry(r * 0.2, 6, 5), band, { at: [0, y + r * 3.45, 0] }));
  parts.push(paint(new TorusGeometry(top * 1.5, 0.014, 4, 20), '#3c4147', { at: [0, y + 0.17, 0], turn: [Math.PI / 2, 0, 0] }));
  return join(parts);
}
const RED = '#b8392f';
/** How high the lamp of each light stands above its ground. */
export const LAMP_AT = [0.3, 0.46, 0.86, 1.5, 2.35, 3.25, 3.7];
const lights = [
  join([0, 1, 2, 3].map((i) => paint(lump(0.2 - i * 0.035, `cairn${i}`, 0, 0.3), '#8b8d8a', { at: [0, 0.09 + i * 0.15, 0], size: [1, 0.55, 1], tip: '#b5b5ac' }))),
  join(paint(tube(0.05, 0.03, 0.34, 5), '#5c4a3a', { turn: [0.25, 0, 0], at: [0, 0, -0.1] }), paint(tube(0.05, 0.03, 0.34, 5), '#5c4a3a', { turn: [-0.2, 2, 0.1], at: [0.08, 0, 0.06] }), paint(tube(0.05, 0.03, 0.34, 5), '#5c4a3a', { turn: [-0.2, 4, -0.1], at: [-0.08, 0, 0.06] }), paint(tube(0.1, 0.19, 0.13, 8), '#33363a', { at: [0, 0.3, 0] }), paint(cone(0.13, 0.28, 6), '#ff9a3c', { at: [0, 0.4, 0], tip: '#ffe08a', glow: 1.4 })),
  join(paint(tube(0.3, 0.27, 0.12, 8), '#a9a69c'), paint(box(0.13, 0.62, 0.13), '#f4f1e8', { at: [0, 0.1, 0] }), ...lamp(0.76, 0.13, 1.6), paint(cone(0.2, 0.17, 8), '#2f5d6b', { at: [0, 1.03, 0] })),
  tower(1.15, 0.33, '#2f5d6b', 0, 2), tower(1.95, 0.4, RED, 1, 2.6), tower(2.8, 0.46, RED, 2, 3.4),
];
lights.push(join(tower(3.2, 0.5, '#234a63', 3, 4), paint(tube(0.95, 0.9, 0.12, 6), '#b9b3a4', { at: [0, -0.02, 0] })));

const cottage = (wall, roof) => {
  const slope = 0.62;
  return join(paint(box(0.62, 0.32, 0.42), wall), ...[-1, 1].map((s) => paint(box(0.72, 0.045, 0.34), roof, { turn: [s * slope, 0, 0], at: [0, 0.41, s * 0.125] })),
    ...[-1, 1].map((s) => paint(new CylinderGeometry(0.21, 0.21, 0.61, 3), wall, { size: [0.6, 1, 1.03], turn: [0, 0, Math.PI / 2], at: [0, 0.36, 0] })).slice(0, 1),
    paint(box(0.1, 0.24, 0.1), '#8d7f74', { at: [0.2, 0.42, 0.05] }), paint(box(0.09, 0.19, 0.02), '#4d5a55', { at: [0, 0, 0.215] }),
    ...[-0.19, 0.19].map((x) => paint(box(0.1, 0.1, 0.02), '#ffd88a', { at: [x, 0.13, 0.215], glow: 1.1 })), paint(box(0.1, 0.1, 0.02), '#ffd88a', { at: [0, 0.13, -0.215], glow: 1.1 }), paint(box(0.02, 0.1, 0.1), '#ffd88a', { at: [0.315, 0.13, 0], glow: 1.1 }));
};
const blades = (n, tall, low, high, lean = 0.35) => join(Array.from({ length: n }, (_, i) => paint(new ConeGeometry(0.022, tall * (0.7 + 0.5 * chance('b', i)), 3).translate(0, tall / 2, 0), low, { tip: high, turn: [lean * (0.3 + chance('l', i)), i * 2.4, 0], at: [Math.cos(i * 2.4) * 0.07, 0, Math.sin(i * 2.4) * 0.07] })));

export const SHAPES = {
  ...Object.fromEntries(lights.map((g, i) => [`light${i}`, g])),
  sprout: join(paint(cone(0.09, 0.05, 6), '#6b5442'), paint(lump(0.055, 's1', 0), '#7fae4c', { at: [0.045, 0.13, 0], size: [1.3, 0.6, 0.8], tip: '#b9da72' }), paint(lump(0.055, 's2', 0), '#7fae4c', { at: [-0.045, 0.15, 0], size: [1.3, 0.6, 0.8], tip: '#b9da72' }), paint(tube(0.012, 0.01, 0.14, 4), '#7fae4c')),
  pine: join(paint(tube(0.055, 0.04, 0.3, 5), '#5f4636'), ...[[0.36, 0.55, 0.18], [0.29, 0.5, 0.48], [0.2, 0.45, 0.78]].map(([r, h, y], i) => paint(cone(r, h, 8), '#274f3b', { at: [0, y, 0], turn: [0, i, 0], tip: '#5b8a55' }))),
  oak: leafy('oak', '#47713a', '#8fb553'), blossom: leafy('blossom', '#d27f97', '#fbdde0'),
  birch: join(paint(tube(0.035, 0.022, 0.95, 5), '#e8e6df'), paint(lump(0.27, 'birch'), '#c7a64a', { at: [0, 0.95, 0], size: [0.85, 1.35, 0.85], tip: '#efd98a' }), paint(lump(0.16, 'birch2'), '#c7a64a', { at: [0.13, 0.68, 0.05], tip: '#efd98a' })),
  gorse: join(paint(lump(0.2, 'g1'), '#4c6238', { at: [0, 0.12, 0], size: [1, 0.75, 1], tip: '#a56f97' }), paint(lump(0.15, 'g2'), '#5a6b3c', { at: [0.2, 0.09, 0.09], tip: '#c48bb4' }), paint(lump(0.13, 'g3'), '#4c6238', { at: [-0.13, 0.08, 0.16], tip: '#b57aa6' })),
  thorn: join(paint(tube(0.06, 0.03, 0.42, 5), '#5d4c40', { turn: [0, 0, -0.25] }), paint(lump(0.32, 't1'), '#57693b', { at: [0.2, 0.55, 0], size: [1.25, 0.6, 0.9], tip: '#93a358' }), paint(lump(0.2, 't2'), '#57693b', { at: [0.42, 0.66, 0.05], size: [1.2, 0.6, 0.9], tip: '#a5b567' })),
  sheaf: join(blades(9, 0.34, '#b98a35', '#f3d684', 0.3), paint(tube(0.05, 0.05, 0.03, 6), '#8a6a35', { at: [0, 0.13, 0] })),
  barley: blades(8, 0.24, '#c0963c', '#f1d47e', 0.22), grass: blades(6, 0.17, '#5f8440', '#a9c566'), marram: blades(8, 0.32, '#93995a', '#dcd6a0', 0.5), frost: blades(5, 0.15, '#94a69c', '#f2f6f2'), ling: blades(6, 0.13, '#6d5a4d', '#c98fbd', 0.5),
  stone: join(paint(lump(0.17, 'st', 0, 0.35), '#77787a', { size: [1.2, 0.7, 1], at: [0, 0.06, 0], tip: '#a7a8a4' }), paint(lump(0.09, 'st2', 0, 0.35), '#77787a', { at: [0.2, 0.04, 0.08], tip: '#a7a8a4' })),
  organ: join([[0, 0, 0.62], [0.19, 0, 0.45], [-0.09, 0.17, 0.5], [0.1, 0.17, 0.3], [-0.1, -0.16, 0.36], [-0.19, 0.01, 0.24]].map(([x, z, h]) => paint(tube(0.11, 0.11, h, 6), '#33383d', { at: [x, -0.02, z], tip: '#6c7276' }))),
  white: cottage('#f1ede2', '#5b6a70'), rust: cottage('#e9dcc4', '#a5503c'),
  sheep: join(paint(lump(0.085, 'sh', 1, 0.12), '#efece4', { at: [0, 0.115, 0], size: [1, 0.85, 1.35] }), paint(lump(0.038, 'sh2', 0, 0.1), '#3d3a38', { at: [0, 0.15, 0.13] }), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => paint(tube(0.011, 0.011, 0.06, 3), '#3d3a38', { at: [x * 0.04, 0, z * 0.065] }))),
  sail: join(paint(box(0.24, 0.12, 0.72), '#8c4a34', { tip: '#b86d4a', at: [0, -0.03, 0] }), paint(cone(0.12, 0.26, 4), '#8c4a34', { turn: [Math.PI / 2, 0, 0], at: [0, 0.03, 0.34] }), paint(tube(0.014, 0.01, 0.95, 4), '#6b533f', { at: [0, 0.05, 0.05] }), paint(new ConeGeometry(0.3, 0.78, 3).scale(0.08, 1, 1), '#f5efe0', { at: [0, 0.6, -0.1] }), paint(new SphereGeometry(0.03, 6, 4), '#ffd88a', { at: [0, 1.03, 0.05], glow: 1.2 })),
  plank: paint(box(0.3, 0.05, 0.13), '#8d7457', { tip: '#b39875' }), post: paint(tube(0.028, 0.028, 0.95, 5), '#6a5542', { at: [0, -0.72, 0] }),
  slab: paint(tube(0.13, 0.12, 0.05, 7), '#b5ae9d', { size: [1.1, 1, 0.8], tip: '#d8d2c0' }),
  tree: join(paint(tube(0.2, 0.1, 1.2, 7), '#6d5140'), ...[[0, 1.75, 0, 0.75], [0.6, 1.35, 0.1, 0.5], [-0.55, 1.45, 0.2, 0.52], [0.1, 1.35, -0.6, 0.5], [0.05, 1.4, 0.58, 0.46], [0.1, 2.3, 0.05, 0.42]].map(([x, y, z, r], i) => paint(lump(r, `great${i}`, 2, 0.16), '#3f7a5c', { at: [x, y, z], tip: '#d9cf6a' })), ...Array.from({ length: 14 }, (_, i) => paint(new SphereGeometry(0.045, 6, 4), '#ffe9a8', { at: [Math.cos(i * 2.4) * 0.85, 1.15 + (i % 5) * 0.27, Math.sin(i * 2.4) * 0.85], glow: 1.6 }))),
  henge: join(Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 6.283; return paint(box(0.22, 0.95 + 0.25 * chance('he', i), 0.13), '#7f8583', { tip: '#b3b7ae', at: [Math.cos(a) * 0.62, -0.02, Math.sin(a) * 0.62], turn: [0, Math.PI / 2 - a, 0] }); }), paint(new SphereGeometry(0.15, 12, 8), '#ffe9a8', { at: [0, 0.55, 0], glow: 2 }), paint(tube(0.16, 0.1, 0.38, 7), '#8d9189')),
  rings: join(paint(tube(0.32, 0.2, 0.35, 8), '#b9b3a4'), paint(tube(0.04, 0.04, 0.35, 6), '#a8823c', { at: [0, 0.3, 0] }), ...[[0, 0, 0], [1.1, 0.4, 0], [Math.PI / 2, 0, 0.4], [0.6, 1.9, 0.5]].map((turn, i) => paint(new TorusGeometry(0.72 - i * 0.05, 0.028, 6, 44), '#c79a45', { turn, at: [0, 1.35, 0], tip: '#f0d083' })), paint(new SphereGeometry(0.17, 12, 8), '#ffe9a8', { at: [0, 1.35, 0], glow: 2.2 })),
};
