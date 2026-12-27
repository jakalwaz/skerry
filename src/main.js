// Ties the state, the island and the panels together.
import { emptyState, settle, STAGES } from './core/state.js';
import { dueToday, span } from './core/schedule.js';
import { statsOf, viewOf } from './core/view.js';
import { DAYS, makeExample } from './core/example.js';
import { brief } from './core/text.js';
import { openStore } from './store.js';
import { addPanel } from './ui/add.js';
import { $, calm, h } from './ui/dom.js';
import { logPanel, settingsPanel, topicPanel } from './ui/panels.js';
import { createStage } from './ui/stage.js';
import { createStudy } from './ui/study.js';

const PANELS = { add: addPanel, log: logPanel, settings: settingsPanel, topic: topicPanel };
const app = { state: null, view: null, commit, keep, toast, openPanel, closePanel, startStudy, lookAt, landfall, home, openExample };
let [store, example, panel, opener] = [null, null, null, null];
let marked = null;

const narrow = () => innerWidth < 760 && innerHeight > 480;
/** The part of the screen that panels leave free, so the island is never hidden behind them. */
function clear() {
  const top = innerHeight < 480 ? 44 : innerWidth < 760 ? 150 : 104;
  const wide = innerWidth < 760 ? innerWidth * 0.56 : 420;
  if (study.active()) return narrow() ? { left: 0, right: 0, top: 10, bottom: innerHeight * 0.66 } : { left: 0, right: Math.min(innerWidth * 0.56, 680), top: 20, bottom: 20 };
  if (panel) return narrow() ? { left: 0, right: 0, top: 50, bottom: innerHeight * 0.62 } : { left: 0, right: wide, top, bottom: 40 };
  if (!$('welcome').hidden && !$('welcome').matches('.aside')) return narrow() ? { left: 10, right: 10, top: 110, bottom: innerHeight * 0.44 } : { left: Math.min(innerWidth * 0.36, 480), right: 30, top, bottom: 60 };
  if (stage.which === 'chart') return narrow() ? { left: 18, right: 18, top: 104, bottom: example ? 330 : 310 } : { left: innerHeight < 480 ? 230 : 300, right: 50, top: top - 20, bottom: 50 };
  return { left: 26, right: 26, top, bottom: innerHeight < 480 ? 40 : 110 };
}
const stage = createStage({ clear, onTopic: (id) => { if (example) { const t = app.view.topics.find((x) => x.id === id); if (t) { explore(true); stage.goTile(t.anchor, 9); } } else openPanel('topic', id); } });
const study = createStudy(app);

// --- keeping ---
function keep(state) {
  app.state = state;
  store.save(state).catch((e) => toast(`Your last change could not be saved in this browser (${e?.message ?? 'unknown reason'}). Save a backup from Settings.`));
}
function commit(state, births) {
  const began = state.topics.length > 0 && (example || app.state.topics.length !== state.topics.length);
  if (state.topics.length) example = null;
  keep(state);
  refresh(births);
  if (began && !study.active()) stage.go();
}
function refresh(births) {
  if (!example) { app.view = viewOf(app.state); stage.show(app.view, births); }
  stage.setLight(app.state.settings.light);
  dock();
  legend();
}

// --- what is on screen ---
function dock() {
  const { state } = app;
  const own = !example && state.topics.length > 0;
  $('welcome').hidden = own || Boolean(panel);
  $('days').hidden = !example;
  $('leave-example').hidden = !state.topics.length;
  $('dock').hidden = !own || study.active();
  document.body.classList.toggle('example', Boolean(example));
  if (!own) return;
  const due = dueToday(state, Date.now()).length;
  const fresh = [...state.cards.values()].filter((c) => !c.sched).length;
  const { next } = statsOf(state, Date.now());
  $('go').textContent = due ? `Study ${due} card${due === 1 ? '' : 's'}` : fresh ? 'Study 5 new cards' : 'Add cards';
  $('go').onclick = () => { if (due || fresh) startStudy(null, 5); else openPanel('add'); };
  $('says').textContent = due ? '' : next ? `Nothing is due. The next review is in ${span(Math.max(6e4, next - Date.now()))}.` : fresh ? '' : 'Your island has no cards yet.';
}
function legend() {
  const { view } = app;
  const box = $('legend');
  box.hidden = stage.which !== 'chart' || study.active() || !view?.tiles.length;
  if (box.hidden) return;
  const all = view.tiles.length;
  const share = (n) => `${((n / all) * 100).toFixed(n / all < 0.1 ? 1 : 0)}%`;
  box.replaceChildren(h('h2', {}, `${all.toLocaleString('en')} tile${all === 1 ? '' : 's'} of land`), h('ul', {}, ...view.topics.filter((t) => t.known).sort((a, b) => b.tiles - a.tiles).map((t) => h('li', {}, h('button', { type: 'button', onpointerenter: () => stage.chart.light(t.id), onpointerleave: () => stage.chart.light(null), onfocus: () => stage.chart.light(t.id), onblur: () => stage.chart.light(null), onclick: () => { if (example) stage.goTile(t.anchor, 9); else openPanel('topic', t.id); } },
    h('i', { style: `background:${t.ink}` }), h('span', {}, t.name), h('b', {}, t.tiles.toLocaleString('en')), h('small', {}, share(t.tiles)))))));
}
async function switchView(which) {
  if (stage.busy || !stage.solid) return;
  closePanel(false);
  const going = stage.turnTo(which);
  $('view-island').setAttribute('aria-pressed', String(which === 'island'));
  $('view-chart').setAttribute('aria-pressed', String(which === 'chart'));
  legend();
  await going;
}
/** Someone looking round the example wants the view, not the words over it. */
const explore = (on) => $('welcome').classList.toggle('aside', on);
function home(seconds) { explore(false); stage.mark(null); return stage.go(undefined, seconds); }

function openPanel(name, ...args) {
  if (study.active() || (example && name === 'topic')) return;
  if (example && app.state.topics.length) leaveExample();
  const made = PANELS[name](app, ...args);
  if (!made) return;
  const box = $('panel');
  if (!panel) opener = document.activeElement;
  const [was, top] = [panel, box.scrollTop];
  panel = { name, id: args[0] };
  box.className = name;
  box.replaceChildren(h('div', { class: 'panel-head' }, typeof made.title === 'string' ? h('h2', {}, made.title) : made.title, h('button', { type: 'button', onclick: () => closePanel() }, 'Close')), ...made.content.filter(Boolean));
  box.hidden = false;
  document.body.classList.add('paneled');
  box.scrollTop = was?.name === name && was.id === args[0] ? top : 0;
  if (!was) box.focus({ preventScroll: true });
  dock();
  for (const b of document.querySelectorAll('[data-panel]')) b.setAttribute('aria-expanded', String(b.dataset.panel === name));
  const tile = name === 'topic' && app.view.topics.find((t) => t.id === args[0])?.anchor;
  if (tile) stage.goTile(tile, 8);
  else if (!was) stage.go();
}
function closePanel(move = true) {
  if (!panel) return;
  panel = null;
  $('panel').hidden = true;
  document.body.classList.remove('paneled');
  for (const b of document.querySelectorAll('[data-panel]')) b.setAttribute('aria-expanded', 'false');
  if (opener?.isConnected) opener.focus({ preventScroll: true });
  dock();
  if (move) home();
}
let quiet;
function toast(text, action, act) {
  const box = $('toast');
  box.replaceChildren(h('span', {}, text), ...(action ? [h('button', { type: 'button', onclick: () => { box.hidden = true; act(); } }, action)] : []));
  box.hidden = false;
  clearTimeout(quiet);
  quiet = setTimeout(() => { box.hidden = true; }, action ? 9000 : 6000);
}

// --- studying ---
async function startStudy(topic = null, extra = 0) {
  if (example) leaveExample();
  if (stage.which === 'chart' && stage.solid) await switchView('island');
  closePanel(false);
  $('landfall').hidden = true;
  $('toast').hidden = true;
  if (!study.start(topic, extra)) toast('Nothing is due right now.');
  dock(); legend();
}
/** Looks at the ground of the card being studied; a card without ground yet shows its topic's light. */
function lookAt(id) {
  const card = app.state.cards.get(id);
  const tile = app.view.tiles.find((t) => t.card === id);
  const anchor = app.view.topics.find((t) => t.id === card.topic)?.anchor;
  stage.mark(tile ?? null);
  if (anchor && marked !== anchor.topic) { marked = anchor.topic; stage.goTile(anchor, narrow() ? 5 : 6.5, 2.2); }
}
/** After a sitting: new ground comes up out of the sea, tile by tile, and the camera shows where. */
async function landfall(done) {
  marked = null;
  stage.mark(null);
  const old = app.state;
  const next = settle(old);
  const fresh = next.land.slice(old.land.length);
  const births = new Map(fresh.map((_, i) => [old.land.length + i, 1.3 + Math.min(i * 0.16, (i / fresh.length) * 5)]));
  if (next !== old) commit(next, births); else refresh();
  const brighter = next.topics.filter((t) => t.peak > (old.topics.find((o) => o.id === t.id)?.peak ?? 0));
  if (!done) { home(); return; }
  const names = [...new Set(fresh.map((e) => next.topics.find((t) => t.id === e.t).name))];
  const listed = (l) => (l.length < 3 ? l.join(' and ') : `${l.slice(0, 2).join(', ')} and ${l.length - 2} more`);
  const box = $('landfall');
  box.replaceChildren(h('h2', {}, fresh.length ? `${fresh.length} new tile${fresh.length === 1 ? '' : 's'} of land` : `${done} answer${done === 1 ? '' : 's'} given`),
    h('p', {}, fresh.length ? `Rising on ${listed(names)}.` : 'Today\'s land for these topics is already up. Their plants grow as you remember them longer.', brighter.length ? ` The light on ${listed(brighter.map((t) => t.name))} grew.` : ''), h('button', { type: 'button', onclick: () => { box.hidden = true; home(); } }, 'Done'));
  box.hidden = false;
  const risen = app.view.tiles.slice(old.land.length);
  if (!risen.length) { home(); return; }
  await stage.go(around(risen), 1.6);
  if (!calm()) setTimeout(() => { if (!study.active() && !panel) home(2.6); }, 1400 + Math.max(...births.values()) * 1000);
}
function around(tiles) {
  const at = tiles.map((t) => [Math.sqrt(3) * (t.q + t.r / 2), 1.5 * t.r]);
  const [x, z] = [0, 1].map((k) => (Math.min(...at.map((p) => p[k])) + Math.max(...at.map((p) => p[k]))) / 2);
  return { x, z, r: Math.max(7, ...at.map((p) => Math.hypot(p[0] - x, p[1] - z) + 3)) };
}

// --- the example ---
function openExample(first = false) {
  closePanel(false);
  example = makeExample();
  setDay(Number($('day').value));
  stage.go(undefined, first ? 0 : 1.7);
}
function setDay(day) {
  const before = app.view?.tiles.length ?? 0;
  app.view = example(day);
  $('day-says').textContent = `after ${day} of ${DAYS} days`;
  stage.show(app.view, app.view.tiles.length - before > 0 && app.view.tiles.length - before < 60 ? new Map(app.view.tiles.slice(before).map((t, i) => [t.n, i * 0.02])) : undefined);
  stage.setLight(app.state.settings.light);
  dock(); legend();
}
function leaveExample() { example = null; refresh(); stage.go(undefined, 0); }

// --- hands ---
let from = null;
stage.canvas.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; explore(true); });
stage.canvas.addEventListener('wheel', () => explore(true), { passive: true });
stage.canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !e.buttons && !study.active()) point(e.clientX, e.clientY); });
stage.canvas.addEventListener('pointerleave', () => { $('hint').hidden = true; if (!study.active()) stage.mark(null); });
stage.canvas.addEventListener('click', (e) => {
  if (!from || Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 6 || study.active()) return;
  const tile = stage.pick(e.clientX, e.clientY);
  if (tile && !example) openPanel('topic', tile.topic); else if (tile) point(e.clientX, e.clientY);
});
function point(x, y) {
  const tile = stage.pick(x, y);
  const hint = $('hint');
  hint.hidden = !tile;
  stage.mark(tile);
  if (!tile) return;
  const topic = app.view.topics[tile.of];
  const card = !example && tile.card && app.state.cards.get(tile.card);
  hint.replaceChildren(h('b', {}, card ? brief(card.front) : topic.name), h('span', {}, tile.card ? `${STAGES[tile.stage]}${card ? `, ${topic.name}` : ''}` : tile.kind === 'rock' ? 'Where this topic began' : `Laid on ${new Date(`${tile.day}T12:00`).toLocaleDateString('en-CA', { day: 'numeric', month: 'long' })}`));
  hint.style.transform = `translate(${Math.min(x + 14, innerWidth - 270)}px, ${Math.min(y + 16, innerHeight - 70)}px)`;
}
addEventListener('keydown', (e) => {
  if ($('dialog').open || !app.state) return;
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  if (study.active()) { study.key(e); return; }
  if (e.key === 'Escape') { if (!$('landfall').hidden) $('landfall').hidden = true; else closePanel(); }
  if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 's' && app.state.topics.length) startStudy(null, 5);
  if (e.key === 'c') switchView(stage.which === 'chart' ? 'island' : 'chart');
  if (e.key === '+' || e.key === '=') stage.zoom(0.75);
  if (e.key === '-') stage.zoom(1.33);
});
for (const b of document.querySelectorAll('[data-panel]')) b.addEventListener('click', () => (panel?.name === b.dataset.panel ? closePanel() : openPanel(b.dataset.panel)));
$('view-island').addEventListener('click', () => switchView('island'));
$('view-chart').addEventListener('click', () => switchView('chart'));
$('closer').addEventListener('click', () => { explore(true); stage.zoom(0.7); });
$('wider').addEventListener('click', () => stage.zoom(1.43));
$('whole').addEventListener('click', () => home());
$('begin').addEventListener('click', () => openPanel('add', 'decks'));
$('leave-example').addEventListener('click', () => leaveExample());
$('day').addEventListener('input', () => setDay(Number($('day').value)));
let turned;
addEventListener('resize', () => { clearTimeout(turned); turned = setTimeout(() => { if (app.state && !study.active()) stage.go(undefined, 0.4); }, 250); });
setInterval(() => { if (app.state && !study.active()) { stage.setLight(app.state.settings.light); if (!example) dock(); } }, 6e4);

async function begin() {
  try {
    store = await openStore((state) => {
      if (!state) return;
      const stopped = study.active();
      if (stopped) study.stop();
      app.state = state;
      refresh();
      if (stopped) toast('Skerry was changed in another tab, so this sitting stopped here. Your answers are saved.');
    });
    app.state = (await store.load()) ?? emptyState();
  } catch (e) {
    app.state = emptyState();
    store = { save: async () => {} };
    toast(`This browser will not let Skerry keep anything (${e?.message ?? 'storage is off'}). You can look around, but cards will be gone when you close the page.`);
  }
  if (app.state.topics.length) {
    const now = settle(app.state);
    if (now !== app.state) keep(now);
    refresh();
    stage.go(undefined, 0);
  } else openExample(true);
  if (!stage.solid) toast('This browser cannot draw in 3D, so your island is shown as a chart. Everything else works.');
  document.body.classList.add('ready');
}
begin();
