import test from 'node:test';
import assert from 'node:assert/strict';
import { buildIsland, findWay } from '../src/core/island.js';
import { gap, spot, under } from '../src/core/hex.js';
import { addCards, emptyState, gradeCard, settle, stageOf } from '../src/core/state.js';
import { dayOf, dueToday, nextCard, preview, recall, review, returnsSoon, span } from '../src/core/schedule.js';
import { readBackup, writeBackup } from '../src/core/backup.js';
import { makeExample } from '../src/core/example.js';
import { statsOf, viewOf } from '../src/core/view.js';

const NOON = new Date(2026, 8, 7, 12).getTime();
const DAY = 864e5;
const land = (n, topics = 7) => Array.from({ length: n }, (_, i) => ({ t: `t${i < topics * 9 ? Math.floor(i / 9) : (i * 7) % topics}`, k: i % 9 ? 'day' : 'rock', d: '2026-01-01', near: i > 40 ? 't1' : undefined }));
const some = () => addCards(emptyState('seed'), [{ topic: 'Trees', front: 'a', back: 'b' }, { topic: 'Trees', front: 'c', back: 'd' }, { topic: 'Graphs', front: 'e', back: 'f' }], [['Trees', 'Graphs']], NOON).state;

test('an island never moves, loses or stacks a tile as it grows, and hills never sink', () => {
  const all = land(1500);
  const whole = buildIsland('s', all);
  assert.equal(new Set(whole.map((t) => `${t.q},${t.r}`)).size, 1500);
  for (const n of [1, 2, 60, 400, 1100]) {
    const part = buildIsland('s', all.slice(0, n));
    part.forEach((t, i) => { assert.deepEqual([t.q, t.r, t.topic], [whole[i].q, whole[i].r, whole[i].topic]); assert.ok(whole[i].high >= t.high); });
  }
});
test('the same seed gives the same island, another seed another one', () => {
  assert.deepEqual(buildIsland('s', land(300)), buildIsland('s', land(300)));
  assert.notDeepEqual(buildIsland('s', land(300)).map((t) => t.q), buildIsland('z', land(300)).map((t) => t.q));
});
test('no history, no island', () => assert.deepEqual(buildIsland('s', []), []));
test('hexagons are found again from the ground', () => { for (const [q, r] of [[0, 0], [3, -5], [-8, 2]]) assert.deepEqual(under(...spot(q, r)), [q, r]); });
test('a way joins two topics step by step', () => {
  const tiles = buildIsland('s', land(300));
  const [a, b] = [tiles[0], tiles[9]];
  const way = findWay(tiles, a, b);
  assert.deepEqual([way[0].q, way.at(-1).q], [a.q, b.q]);
  way.slice(1).forEach((w, i) => assert.equal(gap(w, way[i]), 1));
});

test('better grades wait longer, and the schedule given is not changed', () => {
  const one = Object.freeze(review(null, 3, NOON));
  const waits = preview(one, one.due);
  assert.ok(waits.every((w, i) => !i || w >= waits[i - 1]), String(waits));
  assert.ok(returnsSoon(review(null, 1, NOON), NOON));
  let s = one;
  for (let i = 0; i < 12; i++) s = review(s, 3, s.due);
  assert.ok(s.days > 100 && s.days <= 365);
  assert.ok(recall(one, NOON) > 0.99 && recall(one, one.due) > 0.85 && recall(one, NOON + 60 * DAY) < 0.8);
});
test('a day lasts until four in the morning', () => {
  assert.equal(dayOf(new Date(2026, 8, 8, 3, 59).getTime()), '2026-09-07');
  assert.equal(dayOf(new Date(2026, 8, 8, 4).getTime()), '2026-09-08');
});
test('new cards are limited to the daily number, also after some are done', () => {
  let s = { ...some(), settings: { perDay: 2 } };
  assert.equal(dueToday(s, NOON).length, 2);
  s = gradeCard(s, dueToday(s, NOON)[0], 4, NOON);
  assert.equal(dueToday(s, NOON).length, 1);
  assert.equal(dueToday(s, NOON + DAY).length, 2);
});
test('a forgotten card comes back in the same sitting', () => {
  const s0 = some();
  const [id] = dueToday(s0, NOON);
  const s = gradeCard(s0, id, 1, NOON);
  assert.notEqual(nextCard(s, ['x'], [id], NOON + 1000), 'x');
  assert.equal(nextCard(s, dueToday(s0, NOON).slice(1), [id], NOON + 9e5), id);
  assert.equal(nextCard(s, [], [id], NOON + 1), id);
  assert.equal(nextCard(s, [], [], NOON), null);
});
test('study makes land once, and forgetting takes none away', () => {
  let s = some();
  assert.equal(s.land.length, 2);
  const [id] = dueToday(s, NOON);
  s = settle(gradeCard(s, id, 4, NOON));
  assert.equal(s.land.length, 4); // a plot for the card and one tile for the day
  assert.equal(settle(s), s);
  assert.equal(stageOf(s.cards.get(id)), 0);
  const kept = settle(gradeCard(s, id, 3, NOON + 11 * DAY)); // remembered after eleven days
  assert.equal(stageOf(kept.cards.get(id)), 3);
  const later = settle(gradeCard(kept, id, 1, NOON + 60 * DAY)); // forgotten, but nothing withers
  assert.deepEqual([later.land.length, stageOf(later.cards.get(id)), later.topics[0].peak], [6, 3, 3]);
  assert.equal(settle(gradeCard(s, id, 1, NOON + 1)).land.length, 4);
});
test('spans read as people say them', () => assert.deepEqual([6e4, 6e5, 36e5, DAY, 9.6 * DAY, 70 * DAY, 365 * DAY].map(span), ['1 min', '10 min', '1 hour', '1 day', '10 days', '2 months', '1 year']));

test('a backup comes back the same, and a damaged one is refused', () => {
  let s = some();
  for (const id of dueToday(s, NOON)) s = gradeCard(s, id, 3, NOON);
  s = settle(s);
  const text = writeBackup(s, NOON);
  assert.deepEqual(readBackup(text), s);
  const spoil = (fn) => { const o = JSON.parse(text); fn(o); return JSON.stringify(o); };
  const broken = ['', '{}', 'null', '[]', text.slice(0, -5), spoil((o) => { o.version = 2; }), spoil((o) => { o.cards[0].topic = 'nope'; }), spoil((o) => { o.cards[0].front = 7; }), spoil((o) => { o.cards[0].sched.due = 'x'; }),
    spoil((o) => { o.land = {}; }), spoil((o) => { o.land[0].k = 'castle'; }), spoil((o) => { o.cards[0].id = '__proto__'; }), spoil((o) => { delete o.settings; }), spoil((o) => { o.log[0] = null; }), spoil((o) => { o.topics[1].id = o.topics[0].id; })];
  for (const b of broken) assert.throws(() => readBackup(b), /This backup cannot be used/, b.slice(0, 80));
});
test('stats count only what happened', () => {
  const s = some();
  const empty = statsOf(s, NOON);
  assert.deepEqual([empty.met, empty.recalled, empty.right, empty.today], [0, null, null, 3]);
  const after = statsOf(gradeCard(s, dueToday(s, NOON)[0], 3, NOON), NOON);
  assert.deepEqual([after.met, after.reviews, after.days.size], [1, 1, 1]);
});
test('the example grows from day to day and ends large', () => {
  const at = makeExample();
  const sizes = [1, 10, 40, 80, 120].map((d) => at(d).tiles.length);
  assert.ok(sizes.every((n, i) => !i || n > sizes[i - 1]), String(sizes));
  process.stdout.write(`example ${sizes} levels ${at(120).topics.map((t) => t.level)}\n`);
  assert.equal(viewOf(some()).topics.length, 2);
});
