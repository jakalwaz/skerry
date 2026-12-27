// Turns the history of study into land. Tiles are laid one at a time and each depends only on the seed and the ones before it, so land is never moved or lost.
import { beside, chance, gap, key, noise, spot } from './hex.js';

const ROOM = 6; // hexagons between two topics when the second is founded

const heading = (from, to) => { const [ax, az] = spot(from.q, from.r); const [bx, bz] = spot(to.q, to.r); return Math.atan2(bz - az, bx - ax); };

function found(seed, near, tiles, anchors) {
  if (!anchors.size) return { q: 0, r: 0 };
  const parent = anchors.get(near) ?? anchors.values().next().value;
  const reach = ROOM + 3;
  let best = null;
  const heart = [...anchors.values()].reduce((s, a) => { const [x, z] = spot(a.q, a.r); return [s[0] + x / anchors.size, s[1] + z / anchors.size]; }, [0, 0]);
  for (const a of anchors.values()) {
    for (let q = a.q - reach; q <= a.q + reach; q++) for (let r = a.r - reach; r <= a.r + reach; r++) {
      const c = { q, r };
      if (tiles.has(key(q, r)) || gap(c, a) > reach) continue;
      let crowd = 0;
      let close = false;
      for (const b of anchors.values()) { const d = gap(c, b); if (d < ROOM) { close = true; break; } }
      if (close) continue;
      for (const t of tiles.values()) if (gap(c, t) < 4) crowd++;
      const [x, z] = spot(q, r);
      const score = -gap(c, parent) - crowd * 0.8 - Math.hypot(x - heart[0], (z - heart[1]) * 1.3) * 0.22 + chance(seed, anchors.size, q, r) * 1.6;
      if (!best || score > best.score) best = { q, r, score };
    }
  }
  return best;
}

/** The free hexagon beside a topic's land where its next tile fits best: inlets are filled, arms reach away from the middle, neighbours are left some water. */
function spread(seed, own, tiles) {
  const { anchor, edge, topic, angle } = own;
  let best = null;
  for (const [id, c] of edge) {
    if (tiles.has(id)) { edge.delete(id); continue; }
    let [same, other] = [0, 0];
    for (const [q, r] of beside(c.q, c.r)) { const t = tiles.get(key(q, r)); if (t) { if (t.topic === topic) same++; else other++; } }
    const far = gap(c, anchor);
    const along = Math.cos(heading(anchor, c) - angle);
    const score = -far * (1 - 0.42 * along) + noise(seed, c.q * 0.36 + c.r * 0.18 + 50, c.r * 0.36 + 50) * 7.6 + same * 0.32 + (same + other > 4 ? 4 : 0) - other * 1.5 + chance(seed, id) * 0.5;
    if (!best || score > best.score) best = { ...c, score };
  }
  return best;
}

function nearestFree(anchor, tiles) {
  for (let ring = 1; ; ring++) for (let q = -ring; q <= ring; q++) for (let r = -ring; r <= ring; r++) {
    const c = { q: anchor.q + q, r: anchor.r + r };
    if (gap(c, anchor) === ring && !tiles.has(key(c.q, c.r))) return c;
  }
}

/** Steps from each tile to open water. More land can only make these larger, so hills rise and never sink. */
function inland(tiles) {
  const deep = new Map();
  let shore = [...tiles.values()].filter((t) => beside(t.q, t.r).some(([q, r]) => !tiles.has(key(q, r))));
  for (const t of shore) deep.set(key(t.q, t.r), 0);
  for (let d = 1; shore.length; d++) {
    const next = [];
    for (const t of shore) for (const [q, r] of beside(t.q, t.r)) { const id = key(q, r); if (tiles.has(id) && !deep.has(id)) { deep.set(id, d); next.push(tiles.get(id)); } }
    shore = next;
  }
  return deep;
}

/**
 * land: [{ t: topic id, k: 'rock' | 'card' | 'day', c: card id, d: day, near: topic id }], oldest first.
 * Gives tiles in the same order: { q, r, topic, kind, card, day, inland, high }.
 */
export function buildIsland(seed, land) {
  const tiles = new Map();
  const anchors = new Map();
  const owns = new Map();
  for (const e of land) {
    let c;
    let own = owns.get(e.t);
    if (!own) {
      c = found(seed, e.near, tiles, anchors);
      const angle = anchors.size ? heading({ q: 0, r: 0 }, c) : chance(seed, 'first') * 6.28;
      own = { topic: e.t, anchor: c, angle, edge: new Map() };
      owns.set(e.t, own);
      anchors.set(e.t, c);
    } else c = spread(seed, own, tiles) ?? nearestFree(own.anchor, tiles);
    tiles.set(key(c.q, c.r), { q: c.q, r: c.r, topic: e.t, kind: e.k, card: e.c ?? null, day: e.d });
    for (const [q, r] of beside(c.q, c.r)) if (!tiles.has(key(q, r))) own.edge.set(key(q, r), { q, r });
  }
  const deep = inland(tiles);
  return [...tiles.values()].map((t) => {
    const d = deep.get(key(t.q, t.r));
    return { ...t, inland: d, high: 0.42 + Math.min(d, 7) * 0.4 + noise(seed, t.q * 0.5 + 9, t.r * 0.5 + 9) * 0.5 + chance(seed, 'h', t.q, t.r) * 0.16 + (t.kind === 'rock' ? 0.12 : 0) };
  });
}

/** The way from one tile to another: over land where it can, over water where it must. Returns the hexagons in order. */
export function findWay(tiles, from, to) {
  const at = tiles instanceof Map ? tiles : new Map(tiles.map((t) => [key(t.q, t.r), t]));
  const open = [{ q: from.q, r: from.r, cost: 0, guess: gap(from, to), prev: null }];
  const seen = new Map();
  while (open.length) {
    // ponytail: linear scan for the cheapest step; a heap if islands reach many thousands of tiles
    const i = open.reduce((b, n, j) => (n.cost + n.guess < open[b].cost + open[b].guess ? j : b), 0);
    const [n] = open.splice(i, 1);
    const id = key(n.q, n.r);
    if (seen.has(id)) continue;
    seen.set(id, n);
    if (n.q === to.q && n.r === to.r) { const way = []; for (let s = n; s; s = s.prev) way.unshift({ q: s.q, r: s.r }); return way; }
    if (seen.size > 6000) break;
    for (const [q, r] of beside(n.q, n.r)) {
      if (seen.has(key(q, r))) continue;
      const t = at.get(key(q, r));
      const step = !t ? 1.9 : (t.topic === from.topic || t.topic === to.topic ? 1 : 1.35) + Math.abs(t.high - (at.get(id)?.high ?? 0.6)) * 0.6 + (t.kind === 'rock' && !(q === to.q && r === to.r) ? 2 : 0);
      open.push({ q, r, cost: n.cost + step, guess: gap({ q, r }, to), prev: n });
    }
  }
  return [];
}
