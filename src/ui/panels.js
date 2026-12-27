// The panels beside the island: one topic, the logbook, and settings.
import { LEVELS, STAGES, editCard, groupCards, isLinked, link, removeCard, renameTopic, setSetting, stageOf, unlink } from '../core/state.js';
import { dayOf, dueToday, span } from '../core/schedule.js';
import { statsOf } from '../core/view.js';
import { readBackup, writeBackup } from '../core/backup.js';
import { brief } from '../core/text.js';
import { cardForm, confirmFirst, openDialog } from './edit.js';
import { h } from './dom.js';

const num = (n) => n.toLocaleString('en');
const some = (n, one) => `${num(n)} ${one}${n === 1 ? '' : 's'}`;
const PAGE = 60;

export function editOne(app, id, done = () => {}) {
  const c = app.state.cards.get(id);
  const topic = app.state.topics.find((t) => t.id === c.topic);
  const form = cardForm({ topic: topic.name, front: c.front, back: c.back, topics: app.state.topics, button: 'Save card', onSave: (v) => { app.commit(editCard(app.state, id, v, Date.now())); close(); app.toast('Card saved.'); done(); },
    extra: [h('button', { type: 'button', onclick: () => close() }, 'Cancel'), h('button', { type: 'button', class: 'away', onclick: () => { const before = app.state; const after = removeCard(app.state, id); app.commit(after); close(); app.toast('Card deleted. Its ground stays.', 'Undo', () => { if (app.state === after) app.commit(before); }); done(); } }, 'Delete card')] });
  const close = openDialog('Edit card', form.form);
}

export function topicPanel(app, id) {
  const { state } = app;
  const topic = state.topics.find((t) => t.id === id);
  if (!topic) return null;
  const seen = app.view.topics.find((t) => t.id === id);
  const cards = (groupCards(state).get(id) ?? []).sort((a, b) => stageOf(b) - stageOf(a));
  const due = dueToday(state, Date.now(), id).length;
  const mean = cards.length ? cards.reduce((n, c) => n + Math.min(c.best, 60), 0) / cards.length : 0;
  const name = h('input', { class: 'title-in', value: topic.name, maxlength: 80, 'aria-label': 'Topic name', onchange: () => { try { app.commit(renameTopic(app.state, id, name.value)); } catch (e) { name.value = topic.name; app.toast(e.message); } } });
  const linked = state.topics.filter((t) => isLinked(state, id, t.id));
  const free = state.topics.filter((t) => t.id !== id && !linked.includes(t));
  const add = h('select', { 'aria-label': 'Link to another topic', onchange: () => { if (add.value) { app.commit(link(app.state, id, add.value)); app.openPanel('topic', id); } } }, h('option', { value: '' }, 'Link to…'), ...free.map((t) => h('option', { value: t.id }, t.name)));
  const list = h('ul', { class: 'cards' });
  const more = h('button', { type: 'button', onclick: () => show(list.children.length + PAGE) }, 'Show more');
  let found = cards;
  const show = (n) => {
    list.replaceChildren(...found.slice(0, n).map((c) => h('li', {}, h('button', { type: 'button', 'data-card': c.id, onclick: () => editOne(app, c.id, () => app.openPanel('topic', id)) }, h('span', {}, brief(c.front, 120)), h('em', {}, c.sched ? STAGES[stageOf(c)] : 'Not studied yet')))));
    more.hidden = found.length <= n;
  };
  show(PAGE);
  const search = h('input', { type: 'search', placeholder: 'Find a card', 'aria-label': 'Find a card', oninput: () => { const q = search.value.toLowerCase(); found = cards.filter((c) => `${c.front}\n${c.back}`.toLowerCase().includes(q)); show(PAGE); } });
  return { title: name, content: [
    h('p', { class: 'level' }, h('strong', {}, LEVELS[topic.peak]), topic.peak === 0 ? '. Study its first card to light it.' : `. Its cards have been remembered over gaps of ${mean < 1 ? 'less than a day' : some(Math.round(mean), 'day')} on average.${topic.peak < 6 ? ' Longer gaps make the light grow.' : ' This is as far as a light can reach.'}`),
    h('p', {}, `${some(cards.length, 'card')} and ${some(seen?.tiles ?? 0, 'tile')} of land.`),
    h('div', { class: 'row' }, h('button', { type: 'button', class: 'main', disabled: !due, onclick: () => app.startStudy(id) }, due ? `Study ${some(due, 'card')}` : 'Nothing due here today'), h('button', { type: 'button', onclick: () => app.openPanel('add', 'write', topic.name) }, 'Add cards')),
    h('h3', {}, 'Paths'),
    linked.length ? h('ul', { class: 'paths' }, ...linked.map((t) => h('li', {}, h('button', { type: 'button', onclick: () => app.openPanel('topic', t.id) }, t.name), h('button', { type: 'button', class: 'away', 'aria-label': `Remove the path to ${t.name}`, onclick: () => { app.commit(unlink(app.state, id, t.id)); app.openPanel('topic', id); } }, 'Remove')))) : h('p', { class: 'quiet' }, 'Link this topic to one it builds on, and a path joins their lights.'),
    free.length ? add : null,
    h('h3', {}, 'Cards'), cards.length > 8 ? search : null, list, more,
  ] };
}

function calendar(days, now) {
  const WEEKS = 20;
  const today = new Date(now - 4 * 36e5);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7) - (WEEKS - 1) * 7, 12);
  const cells = [];
  for (let i = 0; i < WEEKS * 7; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i, 12);
    if (d > today && dayOf(d.getTime()) !== dayOf(now)) break;
    const n = days.get(dayOf(d.getTime())) ?? 0;
    const label = `${d.toLocaleDateString('en-CA', { day: 'numeric', month: 'long' })}: ${n ? some(n, 'review') : 'no reviews'}`;
    cells.push(h('i', { class: n ? `on n${Math.min(4, 1 + Math.floor(n / 15))}` : '', title: label }));
  }
  return h('div', { class: 'calendar', role: 'img', 'aria-label': `The last ${WEEKS} weeks. You studied on ${some(cells.filter((c) => c.className).length, 'day')}.` }, ...cells);
}

export function logPanel(app) {
  const now = Date.now();
  const s = statsOf(app.state, now);
  if (!s.cards) return { title: 'Logbook', content: [h('p', {}, 'Nothing to log yet. Add some cards and study them, and this page fills in.'), h('button', { type: 'button', class: 'main', onclick: () => app.openPanel('add') }, 'Add cards')] };
  const most = Math.max(1, ...s.week);
  const dayName = (i) => (i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : new Date(now - 4 * 36e5 + i * 864e5).toLocaleDateString('en-CA', { weekday: 'long' }));
  const row = (label, value, note) => [h('dt', {}, label), h('dd', {}, value, note ? h('small', {}, note) : null)];
  return { title: 'Logbook', content: [
    h('dl', { class: 'facts' },
      row('Due today', some(s.today, 'card')),
      row('Studied so far', `${num(s.met)} of ${some(s.cards, 'card')}`),
      row('Remembered right now', s.recalled === null ? 'Not known yet' : `About ${Math.round(s.recalled * 100)}%`, s.recalled === null ? null : 'An estimate from your answers, over the cards you have studied.'),
      row('Right answers', s.right === null ? 'Not known yet' : `${Math.round(s.right * 100)}%`, s.right === null ? 'Shown after your first reviews of cards you had already learned.' : `Of ${some(s.asked, 'review')} in the last 30 days.`),
      row('Days studied', num(s.days.size))),
    h('h3', {}, 'The last 20 weeks'), calendar(s.days, now),
    h('h3', {}, 'Reviews coming up'), h('ul', { class: 'week' }, ...s.week.map((n, i) => h('li', {}, h('span', {}, dayName(i)), h('i', { style: `width:${((n / most) * 100).toFixed(1)}%` }), h('b', {}, num(n))))),
    h('p', { class: 'quiet' }, 'New cards are not counted here. If you miss a day, its reviews wait for you.'),
  ] };
}

export function settingsPanel(app) {
  const { settings } = app.state;
  const perDay = h('input', { type: 'number', min: 0, max: 500, value: settings.perDay, onchange: () => { const n = Math.min(500, Math.max(0, Math.round(Number(perDay.value) || 0))); perDay.value = n; app.commit(setSetting(app.state, 'perDay', n)); } });
  const light = h('select', { onchange: () => app.commit(setSetting(app.state, 'light', light.value)) }, ...[['clock', 'Follows your clock'], ['day', 'Day'], ['dusk', 'Dusk'], ['night', 'Night']].map(([v, name]) => h('option', { value: v, selected: v === settings.light }, name)));
  const save = () => {
    const url = URL.createObjectURL(new Blob([writeBackup(app.state, Date.now())], { type: 'application/json' }));
    h('a', { href: url, download: `skerry-${dayOf(Date.now())}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1e4);
    app.toast('Backup saved to your downloads.');
  };
  const file = h('input', { type: 'file', class: 'unseen', accept: '.json,application/json', id: 'restore-in', onchange: async () => {
    const [chosen] = file.files;
    if (!chosen) return;
    try {
      const next = readBackup(await chosen.text());
      const put = () => { app.commit(next); app.toast('Island restored.'); app.closePanel(); app.home(); };
      if (app.state.cards.size) confirmFirst('Replace your island?', `The backup holds ${some(next.cards.size, 'card')} and ${some(next.land.length, 'tile')}. It takes the place of the ${some(app.state.cards.size, 'card')} and ${some(app.state.land.length, 'tile')} here now, and that cannot be undone. Save a backup first if you want to keep them.`, 'Replace my island', put);
      else put();
    } catch (e) { app.toast(e.message); }
    file.value = '';
  } });
  const keys = [['Space', 'Show the answer'], ['1 2 3 4', 'Again, Hard, Good, Easy'], ['U', 'Undo the last answer'], ['E', 'Edit this card'], ['S', 'Start studying'], ['C', 'Switch between island and chart'], ['Esc', 'Close, or stop studying']];
  return { title: 'Settings', content: [
    h('label', { class: 'field side' }, h('span', {}, 'New cards a day'), perDay), h('label', { class: 'field side' }, h('span', {}, 'Light over the sea'), light),
    h('h3', {}, 'Backup'), h('p', {}, 'Your cards and island are kept in this browser and nowhere else. If you clear its data, they are gone, so save a backup now and then.'),
    h('div', { class: 'row' }, h('button', { type: 'button', onclick: save, id: 'backup' }, 'Save a backup'), h('label', { class: 'pick' }, file, 'Restore a backup')),
    h('h3', {}, 'Example'), h('p', {}, 'See how an island grows over 120 days. It is made up, and kept apart from yours.'), h('button', { type: 'button', onclick: () => app.openExample() }, 'Open the example island'),
    h('h3', {}, 'Keys'), h('dl', { class: 'keys' }, ...keys.flatMap(([k, what]) => [h('dt', {}, ...k.split(' ').map((x) => h('kbd', {}, x))), h('dd', {}, what)])),
  ] };
}
