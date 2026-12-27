// The example island: 120 pretend days, made by the same scheduler and the same land rules as a real one. It never touches the user's own state.
import { addCards, emptyState, gradeCard, settle, stageOf } from './state.js';
import { dueToday } from './schedule.js';
import { chance } from './hex.js';
import { makeView } from './view.js';
import { dayOf } from './schedule.js';

export const DAYS = 120;
const PLAN = [ // name, cards, first day, linked to
  ['Graph theory', 34, 1], ['Recursion', 26, 5, 'Graph theory'], ['Probability', 30, 14], ['Memory', 28, 22, 'Recursion'], ['Networks', 26, 34, 'Graph theory'],
  ['Logic', 18, 44, 'Probability'], ['Compilers', 24, 56, 'Recursion'], ['Databases', 22, 70, 'Memory'], ['Cryptography', 16, 86, 'Networks'],
];
const MORE = [['Compilers', 'Logic'], ['Databases', 'Networks'], ['Cryptography', 'Probability']];

export function makeExample() {
  const start = new Date(2026, 0, 5, 18).getTime();
  let s = { ...emptyState('example3'), settings: { perDay: 6, light: 'clock' } };
  const marks = []; // [day, topic, card, stage]
  const levels = []; // per day: Map topic -> level
  for (let day = 1; day <= DAYS; day++) {
    const now = start + (day - 1) * 864e5;
    for (const [name, count, from, to] of PLAN) if (from === day) s = addCards(s, Array.from({ length: count }, (_, i) => ({ topic: name, front: `Example card ${i + 1}`, back: 'Example answer' })), to ? [[name, to]] : [], now).state;
    if (day === 90) s = addCards(s, [], MORE, now).state;
    if (chance('rest', day) > 0.14) {
      dueToday(s, now).slice(0, 34).forEach((id, i) => {
        const roll = chance('grade', id.length, day, i);
        s = gradeCard(s, id, roll < 0.07 ? 1 : roll < 0.2 ? 2 : roll < 0.93 ? 3 : 4, now + i * 9e3);
        const c = s.cards.get(id);
        marks.push([day, c.topic, id, stageOf(c)]);
      });
      s = settle(s);
    }
    levels.push(new Map(s.topics.map((t) => [t.id, t.peak])));
  }
  const dayNumber = new Map(Array.from({ length: DAYS }, (_, i) => [dayOf(start + i * 864e5), i + 1]));
  /** The example as it stood on a day. */
  return (day) => {
    const land = s.land.filter((e) => dayNumber.get(e.d) <= day);
    const begun = new Set(land.map((e) => e.t));
    const stages = new Map(s.topics.map((t) => [t.id, new Map()]));
    const days = new Map(s.topics.map((t) => [t.id, new Set()]));
    for (const [d, t, c, stage] of marks) if (d <= day) { stages.get(t).set(c, stage); days.get(t).add(d); }
    const counts = new Map(PLAN.map(([name, n]) => [name, n]));
    return makeView({ seed: s.seed, land, links: s.links.filter(([a, b], i) => i < PLAN.length - 2 || day >= 90 || !(a && b)), topics: s.topics.filter((t) => begun.has(t.id)).map((t) => ({ id: t.id, name: t.name, level: levels[day - 1].get(t.id) ?? 0, cards: counts.get(t.name), days: days.get(t.id).size, stages: stages.get(t.id) })) });
  };
}
