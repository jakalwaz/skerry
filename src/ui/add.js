// The panel for getting cards in: write them, paste them, choose files, or take a starter deck.
import { CAPS, readFiles, readText } from '../core/parse.js';
import { DECKS } from '../core/decks.js';
import { addCards } from '../core/state.js';
import { brief } from '../core/text.js';
import { cardForm } from './edit.js';
import { h } from './dom.js';

const WAYS = [['write', 'Write'], ['paste', 'Paste'], ['files', 'Files'], ['decks', 'Starter decks']];
const cards = (n) => `${n.toLocaleString('en')} card${n === 1 ? '' : 's'}`;

export function addPanel(app, way = 'write', topicName = '') {
  const body = h('div', { class: 'way' });
  const tabs = WAYS.map(([id, name]) => h('button', { type: 'button', 'data-way': id, onclick: () => open(id) }, name));
  function take(list, links) {
    const before = app.state;
    const { state, added, skipped } = addCards(app.state, list, links, Date.now());
    const extra = skipped ? ` ${cards(skipped)} left out, because ${skipped === 1 ? 'it was' : 'they were'} already here or had a side missing.` : '';
    if (!added) { app.toast(`No cards added.${extra}`); return false; }
    app.commit(state);
    app.toast(`${cards(added)} added.${extra}`, 'Undo', () => { if (app.state === state) { app.commit(before); app.toast('Taken out again.'); } else app.toast('These cards can no longer be taken out together. Delete them from their topic.'); });
    return true;
  }
  /** Shows what was found in some text or files, before anything is added. */
  function preview(into, read) {
    const topics = [...new Set(read.cards.map((c) => c.topic))];
    into.replaceChildren(...(read.cards.length ? [
      h('p', {}, h('strong', {}, `${cards(read.cards.length)} found`), topics.length > 1 ? ` in ${topics.length} topics.` : ` for ${topics[0]}.`, read.skipped ? ` ${read.skipped} line${read.skipped === 1 ? '' : 's'} skipped, because a side was missing.` : ''),
      h('ul', { class: 'peek' }, ...read.cards.slice(0, 3).map((c) => h('li', {}, h('b', {}, brief(c.front)), h('span', {}, brief(c.back))))),
    ] : [h('p', {}, 'No cards found yet. Put one card on each line: the question, then a tab, comma or " :: ", then the answer.')]),
    ...(read.problems ?? []).slice(0, 5).map((p) => h('p', { class: 'problem' }, p)));
  }
  const makers = {
    write() {
      const form = cardForm({ topic: topicName, topics: app.state.topics, button: 'Add card', onSave: (c) => { if (take([c], [])) form.clear(); } });
      queueMicrotask(form.focus);
      return [form.form, h('p', { class: 'quiet' }, 'Ctrl + Enter adds the card and starts the next one.')];
    },
    paste() {
      const [text, topic, found] = [h('textarea', { rows: 6, id: 'paste-text', spellcheck: 'false' }), h('input', { value: topicName, maxlength: 80, placeholder: 'For lines that do not name one' }), h('div', { class: 'found', 'aria-live': 'polite' })];
      let read = null;
      const button = h('button', { type: 'button', class: 'main', disabled: true, onclick: () => { try { if (take(read.cards, read.links)) { text.value = ''; look(); } } catch (e) { found.replaceChildren(h('p', { class: 'problem' }, e.message)); } } }, 'Add these cards');
      const look = () => {
        read = null;
        found.replaceChildren();
        if (text.value.trim()) try { read = readText(text.value, topic.value.trim() || undefined); preview(found, read); } catch (e) { found.replaceChildren(h('p', { class: 'problem' }, e.message)); }
        button.disabled = !read?.cards.length;
      };
      let timer;
      for (const el of [text, topic]) el.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(look, 200); });
      return [h('label', { class: 'field' }, h('span', {}, 'Text, CSV, TSV or an Anki export'), text), h('label', { class: 'field' }, h('span', {}, 'Topic'), topic), found, h('div', { class: 'row' }, button)];
    },
    files() {
      const found = h('div', { class: 'found', 'aria-live': 'polite' });
      const button = h('button', { type: 'button', class: 'main', hidden: true }, 'Add these cards');
      async function read(files) {
        button.hidden = true;
        try {
          const wanted = [...files].filter((f) => /\.(md|markdown|txt|csv|tsv)$/i.test(f.name) && !/(^|\/)\./.test(f.webkitRelativePath || f.name));
          if (!wanted.length) throw new Error('None of those are text files. Skerry reads .md, .txt, .csv and .tsv.');
          if (wanted.length > CAPS.files) throw new Error(`That is ${wanted.length} files. Choose a folder with up to ${CAPS.files}.`);
          if (wanted.reduce((n, f) => n + f.size, 0) > CAPS.total) throw new Error('Those files are more than 20 MB together. Choose fewer.');
          found.replaceChildren(h('p', {}, `Reading ${wanted.length} file${wanted.length === 1 ? '' : 's'}…`));
          const got = readFiles(await Promise.all(wanted.map(async (f) => ({ name: f.webkitRelativePath || f.name, text: await f.text() }))));
          preview(found, got);
          button.hidden = !got.cards.length;
          button.onclick = () => { try { if (take(got.cards, got.links)) { found.replaceChildren(); button.hidden = true; } } catch (e) { found.replaceChildren(h('p', { class: 'problem' }, e.message)); } };
        } catch (e) { found.replaceChildren(h('p', { class: 'problem' }, e.message)); }
      }
      const pick = (label, props) => { const input = h('input', { type: 'file', class: 'unseen', multiple: true, ...props, onchange: () => { read(input.files); input.value = ''; } }); return h('label', { class: 'pick' }, input, label); };
      const zone = h('div', { class: 'drop', ondragover: (e) => { e.preventDefault(); zone.classList.add('over'); }, ondragleave: () => zone.classList.remove('over'), ondrop: (e) => { e.preventDefault(); zone.classList.remove('over'); read(e.dataTransfer.files); } },
        pick('Choose files', { accept: '.md,.markdown,.txt,.csv,.tsv', id: 'files-in' }), pick('Choose a folder', { webkitdirectory: true, id: 'folder-in' }), h('p', { class: 'quiet' }, 'Or drop files here.'));
      return [zone, found, button, h('h3', {}, 'What Skerry can read'),
        h('p', {}, 'Obsidian notes: each note is a topic. Write cards as ', h('code', {}, 'Question :: Answer'), ', or as a line starting with ', h('code', {}, 'Q:'), ' and one starting with ', h('code', {}, 'A:'), '. Where one note links to another, the island gets a path between them.'),
        h('p', {}, 'Anki: choose Export, then "Notes in Plain Text". Tables: CSV or TSV with a question, an answer, and a topic if you like.')];
    },
    decks: () => DECKS.map((d) => h('article', { class: 'deck' }, h('h3', {}, d.name), h('p', {}, d.about, ' ', [...new Set(d.cards.map((c) => c.topic))].join(', '), '.'), h('button', { type: 'button', onclick: () => take(d.cards, d.links) }, `Add ${cards(d.cards.length)}`))),
  };
  function open(id) {
    for (const t of tabs) t.setAttribute('aria-pressed', String(t.dataset.way === id));
    body.replaceChildren(...makers[id]());
  }
  open(way);
  return { title: 'Add cards', content: [h('div', { class: 'tabs', role: 'group', 'aria-label': 'Way to add cards' }, ...tabs), body] };
}
