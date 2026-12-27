// A backup is one JSON file. Reading one back checks every field, because the file may be damaged or made by hand.
import { LIMITS } from './state.js';

export const writeBackup = (state, now) => JSON.stringify({ app: 'skerry', version: 1, saved: new Date(now).toISOString(), ...state, cards: [...state.cards.values()] });

const bad = (what) => { throw new Error(`This backup cannot be used: ${what}. Your island has not been changed.`); };
const list = (v, name, most) => { if (!Array.isArray(v)) bad(`its list of ${name} is missing`); if (v.length > most) bad(`it has too many ${name}`); return v; };
const id = (v) => (typeof v === 'string' && /^[a-z0-9]{1,24}$/.test(v) ? v : bad('an identifier in it is not valid'));
const num = (v, low = 0, high = 9e15) => (typeof v === 'number' && Number.isFinite(v) && v >= low && v <= high ? v : bad('a number in it is missing or out of range'));
const text = (v, most) => (typeof v === 'string' && v.trim() && v.length <= most ? v : bad('a piece of text in it is missing or too long'));
const day = (v) => (typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) ? v : bad('a date in it is not valid'));

const readSched = (s) => (s === null ? null : {
  stability: num(s?.stability, 0.001, 1e5), difficulty: num(s.difficulty, 1, 10), state: num(s.state, 1, 3), due: num(s.due), last: num(s.last), reps: num(s.reps), lapses: num(s.lapses), days: num(s.days, 0, 1e5), step: num(s.step, 0, 20),
});

export function readBackup(input) {
  if (input.length > 1e8) bad('it is too large');
  let raw;
  try { raw = JSON.parse(input); } catch { bad('it is not a complete JSON file'); }
  if (raw?.app !== 'skerry') bad('it was not made by Skerry');
  if (raw.version !== 1) bad('it was made by a newer version of Skerry');
  const topics = list(raw.topics, 'topics', LIMITS.topics).map((t) => ({ id: id(t?.id), name: text(t.name, LIMITS.name), made: num(t.made), peak: num(t.peak, 0, 6) }));
  const known = new Set(topics.map((t) => t.id));
  if (known.size !== topics.length) bad('two topics share an identifier');
  const topic = (v) => (known.has(v) ? v : bad('it mentions a topic that is not in it'));
  const cards = new Map(list(raw.cards, 'cards', LIMITS.cards).map((c) => [id(c?.id), {
    id: c.id, topic: topic(c.topic), front: text(c.front, LIMITS.field), back: text(c.back, LIMITS.field), made: num(c.made), best: num(c.best), first: c.first === null ? null : day(c.first), sched: readSched(c.sched),
  }]));
  const settings = { perDay: Math.round(num(raw.settings?.perDay, 0, 500)), light: ['clock', 'day', 'dusk', 'night'].includes(raw.settings.light) ? raw.settings.light : 'clock' };
  return {
    seed: id(raw.seed), topics, cards, settings,
    links: list(raw.links, 'links', 20000).map((l) => [topic(l?.[0]), topic(l[1])]),
    log: list(raw.log, 'reviews', 2e6).map((l) => [num(l?.[0]), id(l[1]), num(l[2], 1, 4), topic(l[3]), num(l[4], 0, 3)]),
    land: list(raw.land, 'tiles', 2e5).map((e) => ({ t: topic(e?.t), k: ['rock', 'card', 'day'].includes(e.k) ? e.k : bad('a tile in it has no kind'), d: day(e.d), ...(e.c !== undefined && { c: id(e.c) }), ...(e.near !== undefined && { near: topic(e.near) }) })),
  };
}
