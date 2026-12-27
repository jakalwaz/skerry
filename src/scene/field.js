// A small map of the sea around the island: how far each spot is from the shore, and how much lamplight falls on it.
import { DataTexture, DataUtils, HalfFloatType, LinearFilter, RGFormat, Vector4 } from 'three';
import { spot } from '../core/hex.js';

const SIZE = 384;
export const FAR = 9; // the distance at which the sea counts as deep

const [HX, HZ] = [Math.cos(Math.PI / 6), Math.sin(Math.PI / 6)];
/** Distance from a point to the edge of a hexagon at the origin; negative inside. */
function edge(x, z) {
  const [ax, az] = [Math.abs(x), Math.abs(z)];
  const r = Math.max(ax, ax * HZ + az * HX) - HX;
  return r < 0.35 ? r : Math.hypot(Math.max(0, ax - 0.8), Math.max(0, az - 0.8)) * 0.35 + r * 0.65;
}

export function createField() {
  const data = new Uint16Array(SIZE * SIZE * 2);
  const texture = new DataTexture(data, SIZE, SIZE, RGFormat, HalfFloatType);
  texture.minFilter = texture.magFilter = LinearFilter;
  const frame = { value: new Vector4(0, 0, 1, 1) };
  /** lamps: [{ x, z, reach, strength }] */
  function draw(tiles, lamps) {
    const places = tiles.map((t) => spot(t.q, t.r));
    const xs = places.map((p) => p[0]);
    const zs = places.map((p) => p[1]);
    const box = tiles.length ? [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)] : [0, 0, 0, 0];
    const half = Math.max(box[1] - box[0], box[3] - box[2]) / 2 + FAR + 3;
    const [cx, cz] = [(box[0] + box[1]) / 2, (box[2] + box[3]) / 2];
    frame.value.set(cx - half, cz - half, 1 / (2 * half), 1 / (2 * half));
    const unit = (2 * half) / SIZE;
    const far = new Float32Array(SIZE * SIZE).fill(FAR);
    const lit = new Float32Array(SIZE * SIZE);
    const splat = (x, z, reach, put) => {
      const [i0, i1] = [Math.max(0, Math.floor((x - reach - cx + half) / unit)), Math.min(SIZE - 1, Math.ceil((x + reach - cx + half) / unit))];
      const [j0, j1] = [Math.max(0, Math.floor((z - reach - cz + half) / unit)), Math.min(SIZE - 1, Math.ceil((z + reach - cz + half) / unit))];
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) put(j * SIZE + i, cx - half + (i + 0.5) * unit - x, cz - half + (j + 0.5) * unit - z);
    };
    places.forEach(([x, z], n) => splat(x, z, tiles[n].inland ? 1.2 : FAR, (at, dx, dz) => { const d = edge(dx, dz); if (d < far[at]) far[at] = d; }));
    for (const l of lamps) splat(l.x, l.z, l.reach * 2.2, (at, dx, dz) => { lit[at] += l.strength * Math.exp((-(dx * dx + dz * dz) / (l.reach * l.reach)) * 1.6); });
    for (let i = 0; i < far.length; i++) { data[i * 2] = DataUtils.toHalfFloat(far[i]); data[i * 2 + 1] = DataUtils.toHalfFloat(lit[i]); }
    texture.needsUpdate = true;
  }
  return { draw, uniforms: { tField: { value: texture }, uFrame: frame } };
}
