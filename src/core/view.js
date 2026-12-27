// What the island and the chart need to draw, worked out from the state.
import { buildIsland, findWay } from './island.js';
import { chance, gap, key } from './hex.js';
import { groupCards, stageOf } from './state.js';
import { dayOf, dueToday, endOfDay, recall } from './schedule.js';

export const CLIMATES = ['heather', 'pine', 'barley', 'chalk', 'blossom', 'basalt', 'dune', 'birch'];
/** Printed-map inks for the chart, one per topic; after twelve they repeat, paired with a different neighbour. */
export const INKS = ['#c98bb0', '#5f9e78', '#e3b84f', '#8fb8d4', '#e08a78', '#7d86b8', '#d9a06a', '#9cbf6a', '#59a6a1', '#c7787f', '#b7a3cf', '#b0a05a'];

/** topics: [{ id, name, level, cards, days, stages: Map card -> 0..5 }] */
export function makeView({ seed, land, topics, links }) {
  const order = new Map(topics.map((t, i) => [t.id, i]));
  const first = Math.floor(chance(seed, 'climate') * CLIMATES.length);
  const tiles = buildIsland(seed, land).map((t, i) => ({ ...t, n: i, of: order.get(t.topic), stage: t.card ? topics[order.get(t.topic)].stages.get(t.card) ?? 0 : -1 }));
  const seen = topics.map((t, i) => {
    const own = tiles.filter((x) => x.of === i);
    return { ...t, tiles: own.length, anchor: own[0], climate: CLIMATES[(first + i * 3) % CLIMATES.length], ink: INKS[i % INKS.length], known: t.cards > 0 || own.length > 1 };
  }).filter((t) => t.anchor);
  const at = new Map(tiles.map((t) => [key(t.q, t.r), t]));
  const byId = new Map(seen.map((t) => [t.id, t]));
  const ways = links.map(([a, b]) => [byId.get(a), byId.get(b)]).filter(([a, b]) => a && b && gap(a.anchor, b.anchor) < 60)
    .map(([a, b]) => ({ a: a.id, b: b.id, way: findWay(at, a.anchor, b.anchor) })).filter((w) => w.way.length > 1);
  const landmarks = new Map(seen.filter((t) => t.level === 6).map((t) => [t.id, tiles.find((x) => x.topic === t.id && x.kind === 'day')]));
  return { seed, tiles, at, topics: seen, ways, landmarks };
}

export function viewOf(state) {
  const cards = groupCards(state);
  const days = new Map(state.topics.map((t) => [t.id, new Set()]));
  for (const [time, , , topic] of state.log) days.get(topic)?.add(dayOf(time));
  const topics = state.topics.map((t) => ({ id: t.id, name: t.name, level: t.peak, cards: cards.get(t.id).length, days: days.get(t.id).size, stages: new Map(cards.get(t.id).map((c) => [c.id, Math.max(0, stageOf(c))])) }));
  return makeView({ seed: state.seed, land: state.land, topics, links: state.links });
}

export function statsOf(state, now) {
  const all = [...state.cards.values()];
  const met = all.filter((c) => c.sched);
  const end = endOfDay(now);
  const month = state.log.filter(([t, , , , was]) => was === 2 && t > now - 30 * 864e5);
  const days = new Map();
  for (const [t] of state.log) days.set(dayOf(t), (days.get(dayOf(t)) ?? 0) + 1);
  const next = met.length ? Math.min(...met.map((c) => c.sched.due)) : null;
  return {
    cards: all.length, met: met.length, today: dueToday(state, now).length, days,
    week: Array.from({ length: 7 }, (_, i) => met.filter((c) => (i === 0 || c.sched.due >= end + (i - 1) * 864e5) && c.sched.due < end + i * 864e5).length),
    recalled: met.length ? met.reduce((s, c) => s + recall(c.sched, now), 0) / met.length : null,
    right: month.length ? month.filter(([, , g]) => g > 1).length / month.length : null, asked: month.length, next, reviews: state.log.length,
  };
}
