// Everything the app knows, and the only ways it changes. Each function gives a new state.
import { dayOf, review } from './schedule.js';

export const LIMITS = { cards: 20000, topics: 200, field: 4000, name: 80 };
export const STAGES = ['Sown', 'Sprouting', 'Rooted', 'Growing', 'Grown', 'Old growth'];
// Both count the longest gap a card was really remembered after, in days. It is never taken back.
const STAGE_DAYS = [0.9, 4, 10, 25, 45];
export const LEVELS = ['Unlit', 'Embers', 'Lantern', 'Lamp room', 'Lighthouse', 'Great light', 'Landmark'];
const LEVEL_DAYS = [1, 5, 13, 26, 40];
const REVIEWS_PER_TILE = 8;
const MOST_A_DAY = 4;

export const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => (b % 36).toString(36)).join('');
export const emptyState = (seed = newId()) => ({ seed, topics: [], cards: new Map(), links: [], log: [], land: [], settings: { perDay: 15, light: 'clock' } });

export const stageOf = (card) => (card?.sched ? STAGE_DAYS.filter((d) => card.best >= d).length : -1);
export function levelOf(cards) {
  if (!cards.some((c) => c.sched)) return 0;
  const mean = cards.reduce((sum, c) => sum + Math.min(c.best, 60), 0) / cards.length;
  return 1 + LEVEL_DAYS.filter((d) => mean >= d).length;
}
const clean = (text, most) => String(text ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, most);
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
export const topicNamed = (state, name) => state.topics.find((t) => same(t.name, name));

function withTopic(state, name, now, near = null) {
  const label = clean(name, LIMITS.name).replace(/\s+/g, ' ') || 'Loose cards';
  const old = topicNamed(state, label);
  if (old) return [state, old.id];
  if (state.topics.length >= LIMITS.topics) throw new Error(`An island holds up to ${LIMITS.topics} topics. Put these cards in a topic you already have.`);
  const topic = { id: newId(), name: label, made: now, peak: 0 };
  return [{ ...state, topics: [...state.topics, topic], land: [...state.land, { t: topic.id, k: 'rock', d: dayOf(now), ...(near && { near }) }] }, topic.id];
}

/** Adds many cards at once: [{ topic, front, back }], links: [[name, name]]. Cards already there are left as they are. */
export function addCards(state, cards, links, now) {
  let next = state;
  const partner = (name) => { for (const [a, b] of links) { const other = same(a, name) ? b : same(b, name) ? a : null; const t = other && topicNamed(next, other); if (t) return t.id; } return null; };
  const known = new Set([...state.cards.values()].map((c) => `${c.topic}\n${c.front.toLowerCase()}`));
  const map = new Map(state.cards);
  let skipped = 0;
  const ids = new Map();
  for (const c of cards) {
    const [front, back] = [clean(c.front, LIMITS.field), clean(c.back, LIMITS.field)];
    if (!front || !back) { skipped++; continue; }
    let topic = ids.get(c.topic);
    if (!topic) { [next, topic] = withTopic(next, c.topic, now, partner(c.topic)); ids.set(c.topic, topic); }
    const mark = `${topic}\n${front.toLowerCase()}`;
    if (known.has(mark)) { skipped++; continue; }
    if (map.size >= LIMITS.cards) throw new Error(`An island holds up to ${LIMITS.cards.toLocaleString('en')} cards. Nothing was added.`);
    known.add(mark);
    const id = newId();
    map.set(id, { id, topic, front, back, made: now, best: 0, first: null, sched: null });
  }
  next = { ...next, cards: map };
  for (const [a, b] of links) { const [x, y] = [topicNamed(next, a), topicNamed(next, b)]; if (x && y) next = link(next, x.id, y.id); }
  return { state: next, added: map.size - state.cards.size, skipped };
}
export const isLinked = (state, a, b) => state.links.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
export const link = (state, a, b) => (a === b || isLinked(state, a, b) ? state : { ...state, links: [...state.links, [a, b]] });
export const unlink = (state, a, b) => ({ ...state, links: state.links.filter(([x, y]) => !((x === a && y === b) || (x === b && y === a))) });

export function editCard(state, id, { front, back, topic }, now) {
  const [f, b] = [clean(front, LIMITS.field), clean(back, LIMITS.field)];
  if (!f || !b) throw new Error('A card needs both a question and an answer.');
  const [next, to] = withTopic(state, topic, now);
  return { ...next, cards: new Map(next.cards).set(id, { ...next.cards.get(id), front: f, back: b, topic: to }) };
}
export function removeCard(state, id) { const cards = new Map(state.cards); cards.delete(id); return { ...state, cards }; }
export function renameTopic(state, id, name) {
  const label = clean(name, LIMITS.name).replace(/\s+/g, ' ');
  if (!label) throw new Error('A topic needs a name.');
  const taken = topicNamed(state, label);
  if (taken && taken.id !== id) throw new Error(`There is already a topic called ${label}.`);
  return { ...state, topics: state.topics.map((t) => (t.id === id ? { ...t, name: label } : t)) };
}
export const setSetting = (state, name, value) => ({ ...state, settings: { ...state.settings, [name]: value } });

export function gradeCard(state, id, grade, now) {
  const card = state.cards.get(id);
  const sched = review(card.sched, grade, now);
  const held = card.sched && grade > 1 ? (now - card.sched.last) / 864e5 : 0;
  const next = { ...card, sched, best: Math.max(card.best, held), first: card.first ?? dayOf(now) };
  return { ...state, cards: new Map(state.cards).set(id, next), log: [...state.log, [now, id, grade, card.topic, card.sched ? card.sched.state : 0]] };
}

/** Turns study that has no land yet into land. Doing it twice adds nothing the second time. */
export function settle(state) {
  const plots = new Set(state.land.filter((e) => e.k === 'card').map((e) => e.c));
  const made = new Map();
  for (const e of state.land) if (e.k === 'day') made.set(`${e.t} ${e.d}`, (made.get(`${e.t} ${e.d}`) ?? 0) + 1);
  const reviews = new Map();
  const land = [...state.land];
  const topics = new Set(state.topics.map((t) => t.id));
  for (const [time, c, , t] of state.log) {
    if (!topics.has(t)) continue;
    const d = dayOf(time);
    if (!plots.has(c)) { plots.add(c); land.push({ t, k: 'card', c, d }); }
    const id = `${t} ${d}`;
    const n = (reviews.get(id) ?? 0) + 1;
    reviews.set(id, n);
    const want = Math.min(MOST_A_DAY, 1 + Math.floor(n / REVIEWS_PER_TILE));
    if ((made.get(id) ?? 0) < want) { made.set(id, (made.get(id) ?? 0) + 1); land.push({ t, k: 'day', d }); }
  }
  const byTopic = groupCards(state);
  const next = state.topics.map((t) => { const now = levelOf(byTopic.get(t.id) ?? []); return now > t.peak ? { ...t, peak: now } : t; });
  const grown = land.length > state.land.length;
  if (!grown && next.every((t, i) => t === state.topics[i])) return state;
  return { ...state, topics: next, land: grown ? land : state.land };
}
export function groupCards(state) {
  const out = new Map(state.topics.map((t) => [t.id, []]));
  for (const c of state.cards.values()) out.get(c.topic)?.push(c);
  return out;
}
