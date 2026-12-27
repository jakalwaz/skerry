// Pointy-top hexagons in axial coordinates, with a side of 1.
export const SIDES = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];
export const key = (q, r) => `${q},${r}`;
export const beside = (q, r) => SIDES.map(([a, b]) => [q + a, r + b]);
export const gap = (a, b) => (Math.abs(a.q - b.q) + Math.abs(a.r - b.r) + Math.abs(a.q + a.r - b.q - b.r)) / 2;
export const spot = (q, r) => [Math.sqrt(3) * (q + r / 2), 1.5 * r];
/** The hexagon under a point of the ground. */
export function under(x, z) {
  const r = z / 1.5;
  const q = x / Math.sqrt(3) - r / 2;
  let [a, b] = [Math.round(q), Math.round(r)];
  const c = Math.round(-q - r);
  const [da, db, dc] = [Math.abs(a - q), Math.abs(b - r), Math.abs(c + q + r)];
  if (da > db && da > dc) a = -b - c;
  else if (db > dc) b = -a - c;
  return [a + 0, b + 0];
}
/** Corner i of a hexagon, matching the side that SIDES[i] crosses: it runs from corner i to corner i + 1. */
export const corner = (i, size = 1) => { const a = ((i * 60 - 30) * Math.PI) / 180; return [Math.cos(a) * size, Math.sin(a) * size]; };

/** A number from 0 to 1 that depends only on what goes in. */
export function chance(...parts) {
  let h = 2166136261;
  for (const p of parts) for (const ch of `${p};`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
/** Smooth noise from 0 to 1. */
export function noise(seed, x, y) {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const ease = (t) => t * t * (3 - 2 * t);
  const [u, v] = [ease(x - i), ease(y - j)];
  const at = (a, b) => chance(seed, i + a, j + b);
  return (at(0, 0) * (1 - u) + at(1, 0) * u) * (1 - v) + (at(0, 1) * (1 - u) + at(1, 1) * u) * v;
}
