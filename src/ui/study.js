// One sitting: show a card, turn it, grade it, and bring forgotten ones back before the end.
import { gradeCard } from '../core/state.js';
import { dueToday, nextCard, preview, returnsSoon, span } from '../core/schedule.js';
import { rich } from './rich.js';
import { editOne } from './panels.js';
import { $, h } from './dom.js';

const NAMES = ['Again', 'Hard', 'Good', 'Easy'];

export function createStudy(app) {
  const root = $('study');
  let sit = null;
  const active = () => Boolean(sit);

  function start(topic = null, extra = 0) {
    let queue = dueToday(app.state, Date.now(), topic);
    if (!queue.length && extra) queue = [...app.state.cards.values()].filter((c) => !c.sched && (!topic || c.topic === topic)).slice(0, extra).map((c) => c.id);
    if (!queue.length) return false;
    sit = { queue, waiting: [], id: null, turned: false, past: [], done: 0 };
    root.hidden = false;
    document.body.classList.add('studying');
    next();
    return true;
  }
  function next() {
    const id = nextCard(app.state, sit.queue, sit.waiting, Date.now());
    if (!id) { finish(); return; }
    sit = { ...sit, id, turned: false };
    draw();
    app.lookAt(id);
  }
  function turn() { sit = { ...sit, turned: true }; draw(); }
  function grade(g) {
    if (!sit?.turned) return;
    const now = Date.now();
    const { id } = sit;
    const before = { state: app.state, sit };
    const state = gradeCard(app.state, id, g, now);
    const rest = (list) => list.filter((x) => x !== id);
    sit = { ...sit, queue: rest(sit.queue), waiting: returnsSoon(state.cards.get(id).sched, now) ? [...rest(sit.waiting), id] : rest(sit.waiting), past: [...sit.past, before], done: sit.done + 1 };
    app.keep(state);
    next();
  }
  function undo() {
    const last = sit?.past.at(-1);
    if (!last) return;
    sit = last.sit;
    app.keep(last.state);
    draw();
    app.lookAt(sit.id);
  }
  function edit() { const was = sit.turned; editOne(app, sit.id, () => { if (!sit) return; sit = { ...sit, past: [] }; if (app.state.cards.has(sit.id)) { sit.turned = was; draw(); } else { const gone = sit.id; sit = { ...sit, queue: sit.queue.filter((x) => x !== gone), waiting: sit.waiting.filter((x) => x !== gone) }; next(); } }); }
  function close() { sit = null; root.hidden = true; root.replaceChildren(); document.body.classList.remove('studying'); }
  function finish() { const { done } = sit; close(); app.landfall(done); }

  function draw() {
    const card = app.state.cards.get(sit.id);
    const topic = app.state.topics.find((t) => t.id === card.topic);
    const left = new Set([...sit.queue, ...sit.waiting]).size;
    const waits = sit.turned ? preview(card.sched, Date.now()) : [];
    const short = card.front.length < 90 && !card.front.includes('```');
    const sheet = h('div', { class: `sheet-card${sit.turned ? ' turned' : ''}`, onclick: () => { if (!sit.turned && !String(getSelection())) turn(); } },
      h('p', { class: 'of' }, topic.name), h('div', { class: `front${short ? ' big' : ''}` }, ...rich(card.front)), sit.turned ? h('div', { class: 'back' }, ...rich(card.back)) : null);
    root.replaceChildren(
      h('div', { class: 'study-top' }, h('p', { 'aria-live': 'polite' }, left === 1 ? 'Last card' : `${left} cards left`), h('div', { class: 'row' }, h('button', { type: 'button', disabled: !sit.past.length, onclick: undo }, 'Undo'), h('button', { type: 'button', onclick: edit }, 'Edit'), h('button', { type: 'button', onclick: finish }, 'Stop'))),
      h('div', { class: 'meter', 'aria-hidden': 'true' }, h('i', { style: `width:${((sit.done / (sit.done + left)) * 100).toFixed(1)}%` })),
      sheet,
      sit.turned ? h('div', { class: 'grades' }, ...NAMES.map((name, i) => h('button', { type: 'button', class: `g${i + 1}`, 'aria-label': `${name}, returns in ${span(waits[i])}`, onclick: () => grade(i + 1) }, h('b', {}, name), h('span', {}, span(waits[i])))))
        : h('div', { class: 'grades one' }, h('button', { type: 'button', class: 'main', onclick: turn }, 'Show answer')));
    (sit.turned ? root.querySelector('.g3') : root.querySelector('.grades button')).focus({ preventScroll: true });
  }
  function key(e) {
    if (e.key === ' ' || e.key === 'Enter') { if (!sit.turned) { e.preventDefault(); turn(); } else if (e.key === ' ' && !e.target.closest?.('.study-top')) { e.preventDefault(); grade(3); } } else if (/^[1-4]$/.test(e.key)) { if (sit.turned) grade(Number(e.key)); } else if (e.key === 'u' || (e.key === 'z' && (e.ctrlKey || e.metaKey))) undo();
    else if (e.key === 'e') { e.preventDefault(); edit(); } else if (e.key === 'Escape') finish();
  }
  return { start, active, key, stop: close };
}
