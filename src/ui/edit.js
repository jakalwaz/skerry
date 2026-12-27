// The form for one card, used for writing a new one and for changing an old one.
import { LIMITS } from '../core/state.js';
import { $, h } from './dom.js';

export function cardForm({ topic = '', front = '', back = '', topics, button, onSave, extra = [] }) {
  const field = (name, label, el) => h('label', { class: 'field' }, h('span', {}, label), el);
  const list = h('datalist', { id: 'topic-names' }, ...topics.map((t) => h('option', { value: t.name })));
  const [inTopic, inFront, inBack] = [h('input', { value: topic, maxlength: LIMITS.name, list: 'topic-names', autocomplete: 'off', required: true, placeholder: 'For example, Graph theory' }), h('textarea', { rows: 3, maxlength: LIMITS.field, required: true, value: front }), h('textarea', { rows: 4, maxlength: LIMITS.field, required: true, value: back })];
  const problem = h('p', { class: 'problem', role: 'alert' });
  const form = h('form', { class: 'card-form', onsubmit: async (e) => {
    e.preventDefault();
    problem.textContent = '';
    try { await onSave({ topic: inTopic.value, front: inFront.value, back: inBack.value }); } catch (err) { problem.textContent = err.message; }
  } }, list, field('topic', 'Topic', inTopic), field('front', 'Question', inFront), field('back', 'Answer', inBack),
  h('p', { class: 'quiet' }, 'Put `code` between backticks, or a block between lines of three. **Two stars** make text strong.'), problem, h('div', { class: 'row' }, h('button', { class: 'main' }, button), ...extra));
  form.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); } });
  return { form, clear() { inFront.value = ''; inBack.value = ''; inFront.focus(); }, focus: () => (inTopic.value ? inFront : inTopic).focus() };
}
export function openDialog(title, ...content) {
  const box = $('dialog');
  box.replaceChildren(h('h2', {}, title), ...content);
  if (!box.open) box.showModal();
  return () => box.close();
}
/** Asks before something that cannot be taken back. */
export function confirmFirst(title, text, button, act) {
  const close = openDialog(title, h('p', {}, text), h('div', { class: 'row' }, h('button', { type: 'button', class: 'main', onclick: () => { close(); act(); } }, button), h('button', { type: 'button', onclick: () => close() }, 'Cancel')));
}
