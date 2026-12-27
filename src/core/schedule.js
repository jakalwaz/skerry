// The one place that talks to ts-fsrs. Cards keep plain numbers, so they can be stored and backed up as they are.
import { DefaultScheduler } from 'ts-fsrs';

export const GRADES = [1, 2, 3, 4];
const DAY = 864e5;
const AHEAD = 20 * 6e4; // a card due within this time is shown again in the same sitting
// FSRS-6 is the model with the longest record in real use. A year is the longest gap a card is ever given.
const fsrs = await DefaultScheduler({ version: 'FSRS-6', desiredRetention: 0.9, learningSteps: ['1m', '10m'], relearningSteps: ['10m'], maximumInterval: 365, enableFuzz: false });

const STATUS = ['new', 'learning', 'review', 'learning'];
const unpack = (s, now) => (s
  ? { stability: s.stability, difficulty: s.difficulty, state: s.state, scheduleStatus: STATUS[s.state], dueAt: new Date(s.due), lastReviewAt: new Date(s.last), reps: s.reps, lapses: s.lapses, scheduledDays: s.days, learningStep: s.step, cardId: 'c' }
  : fsrs.newCard({ now: new Date(now), cardId: 'c' }));
const pack = (c) => ({ stability: c.stability, difficulty: c.difficulty, state: c.state, due: c.dueAt.getTime(), last: c.lastReviewAt.getTime(), reps: c.reps, lapses: c.lapses, days: c.scheduledDays, step: c.learningStep });

/** The schedule after a grade. Never changes the one given. */
export const review = (sched, grade, now) => pack(fsrs.review({ card: unpack(sched, now), grade, now: new Date(now) }).card);
/** How long until the card returns, in milliseconds, for each grade. */
export const preview = (sched, now) => GRADES.map((g) => review(sched, g, now).due - now);
/** The chance, 0 to 1, that the card is remembered now. */
export const recall = (sched, now) => (sched ? fsrs.model.forgettingCurve({ stability: sched.stability, difficulty: sched.difficulty }, Math.max(0, now - sched.last) / DAY) : 0);

/** The day a moment belongs to, as 2026-12-26. Studying until 4 in the morning still counts for the evening before. */
export function dayOf(time) {
  const d = new Date(time - 4 * 36e5);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function endOfDay(now) { const d = new Date(now - 4 * 36e5); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 4).getTime(); }

/** What there is to study today: reviews first by due time, with new cards spread between them. */
export function dueToday(state, now, topic = null) {
  const end = endOfDay(now);
  const today = dayOf(now);
  const fresh = [];
  const back = [];
  let begun = 0;
  for (const c of state.cards.values()) {
    if (c.sched && c.first === today) begun++;
    if (topic && c.topic !== topic) continue;
    if (!c.sched) fresh.push(c);
    else if (c.sched.due < end) back.push(c);
  }
  back.sort((a, b) => a.sched.due - b.sched.due);
  const some = fresh.slice(0, Math.max(0, state.settings.perDay - begun));
  const every = Math.max(1, Math.floor(back.length / (some.length + 1)));
  const queue = [];
  while (back.length || some.length) { queue.push(...back.splice(0, every)); if (some.length) queue.push(some.shift()); }
  return queue.map((c) => c.id);
}

/** The next card of a sitting: one whose short wait is over, then the queue, then short waits early rather than stopping. */
export function nextCard(state, queue, waiting, now) {
  const waits = waiting.map((id) => state.cards.get(id)).filter(Boolean).sort((a, b) => a.sched.due - b.sched.due);
  if (waits[0] && waits[0].sched.due <= now) return waits[0].id;
  return queue.find((id) => state.cards.has(id)) ?? waits[0]?.id ?? null;
}
export const returnsSoon = (sched, now) => sched.due - now <= AHEAD;

/** "10 min", "3 days", "2 months" */
export function span(ms) {
  const [m, h, d] = [ms / 6e4, ms / 36e5, ms / DAY];
  const say = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
  if (m < 59.5) return `${Math.max(1, Math.round(m))} min`;
  if (h < 23) return say(Math.round(h), 'hour');
  if (d < 45) return say(Math.max(1, Math.round(d)), 'day');
  return d < 350 ? say(Math.round(d / 30.4), 'month') : say(Math.round(d / 365) || 1, 'year');
}
