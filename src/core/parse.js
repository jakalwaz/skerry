// Reads cards out of text people already have. Everything that comes in is treated as plain text and nothing more.
export const CAPS = { file: 5e6, total: 2e7, files: 3000, cards: 10000 };

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', times: '×', rarr: '→', larr: '←', le: '≤', ge: '≥', ne: '≠', hellip: '…', mdash: '—', ndash: '–' };
const point = (n) => (n > 0 && n <= 0x10ffff && !(n >= 0xd800 && n <= 0xdfff) ? String.fromCodePoint(n) : '');
/** Anki's HTML as plain text, keeping line breaks and code. */
export function plain(html) {
  return html
    .replace(/<(script|style)\b[\s\S]*?(<\/\1\s*>|$)/gi, '')
    .replace(/<pre\b[^>]*>([\s\S]*?)<\/pre\s*>/gi, (_, code) => `\n\`\`\`\n${code.replace(/<\/?code\b[^>]*>/gi, '').trim()}\n\`\`\`\n`)
    .replace(/<\/?code\b[^>]*>/gi, '`')
    .replace(/<br\s*\/?>|<\/(div|p|li|tr|h\d)\s*>/gi, '\n').replace(/<li\b[^>]*>/gi, '- ')
    .replace(/<\/?[a-z][^<>]*>|<!--[\s\S]*?-->/gi, '')
    .replace(/&(#x[\da-f]{1,6}|#\d{1,7}|[a-z]+);/gi, (all, e) => (e[0] !== '#' ? NAMED[e.toLowerCase()] ?? all : point(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1)))))
    .replace(/\n{3,}/g, '\n\n').trim();
}

/** Rows and columns, with quotes that may hold separators and line breaks. */
export function rows(text, mark) {
  const out = [];
  let [row, cell, quoted, start] = [[], '', false, true];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch !== '"') cell += ch;
      else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false;
    } else if (ch === '"' && start) { quoted = true; start = false; } else if (ch === mark || ch === '\n') {
      row.push(cell); [cell, start] = ['', true];
      if (ch === '\n') { out.push(row); row = []; }
    } else { cell += ch; start = false; }
  }
  if (cell || row.length) out.push([...row, cell]);
  if (quoted) throw new Error('A quotation mark is opened and never closed, so the columns cannot be told apart. Close it, or remove it, and try again.');
  return out.filter((r) => r.some((c) => c.trim()));
}

const MARKS = { tab: '\t', comma: ',', semicolon: ';', pipe: '|', space: ' ', colon: ':' };
const LAST = (deck) => deck.split('::').at(-1).trim();

function readAnki(text, topic) {
  const heads = new Map();
  let body = text;
  for (let m; (m = /^#([a-z ]+):(.*)(\n|$)/i.exec(body)); body = body.slice(m[0].length)) heads.set(m[1].trim().toLowerCase(), m[2].trim());
  const mark = MARKS[(heads.get('separator') ?? 'tab').toLowerCase()] ?? heads.get('separator')?.[0] ?? '\t';
  const special = new Map([...heads].filter(([k]) => k.endsWith(' column')).map(([k, v]) => [Number(v) - 1, k.slice(0, -7)]));
  const read = heads.get('html') === 'false' ? (s) => s.trim() : plain;
  const links = [];
  const cards = [];
  let skipped = 0;
  for (const row of rows(body, mark)) {
    const deckAt = [...special].find(([, k]) => k === 'deck')?.[0];
    const deck = (deckAt !== undefined && row[deckAt]) || heads.get('deck') || topic;
    const [front, back] = row.filter((_, i) => !special.has(i)).map(read);
    if (!front || !back) { skipped++; continue; }
    const path = deck.split('::').map((s) => s.trim()).filter(Boolean);
    for (let i = 1; i < path.length; i++) links.push([path[i - 1], path[i]]);
    cards.push({ topic: LAST(deck) || topic, front, back });
  }
  return { cards, links, skipped };
}

const ITEM = /^\s*(?:[-*+]\s+|\d+[.)]\s+|>\s*)?/;
/** Notes: "Question :: Answer" on one line, or a line starting Q: and one starting A:. Code blocks are not searched for "::". */
function readNotes(text, topic) {
  const cards = [];
  const links = [];
  let skipped = 0;
  let open = null; // the Q:/A: card being read
  let fenced = false;
  const close = () => { if (open) { if (open.front.trim() && open.back?.trim()) cards.push({ topic, front: open.front.trim(), back: open.back.trim() }); else skipped++; } open = null; };
  for (const line of text.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n')) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    for (const m of line.matchAll(/\[\[([^[\]|#^]{1,200})[^[\]]*\]\]/g)) links.push([topic, m[1].split('/').at(-1).trim()]);
    const read = line.replace(/!?\[\[([^[\]|]*)(?:\|([^[\]]*))?\]\]/g, (_, name, shown) => shown ?? name);
    const add = (s) => { if (open.back === null) open.front += `\n${s}`; else open.back += `\n${s}`; };
    if (fenced || /^\s*```/.test(line)) { if (open) add(read); continue; }
    const bare = read.replace(ITEM, '');
    const q = /^(?:\*\*)?Q(?:uestion)?:(?:\*\*)?\s*(.*)$/i.exec(bare);
    const a = /^(?:\*\*)?A(?:nswer)?:(?:\*\*)?\s*(.*)$/i.exec(bare);
    if (q) { close(); open = { front: q[1], back: null }; continue; }
    if (a && open) { if (open.back === null) open.back = a[1]; else add(a[1]); continue; }
    const pair = /^(.*?\S)\s+:::?\s+(\S.*)$/.exec(bare);
    if (pair) { close(); cards.push({ topic, front: pair[1], back: pair[2].replace(/\s*<!--SR:.*?-->/g, '') }); continue; }
    if (open) { if (/^\s*$/.test(line) && open.back !== null) close(); else if (/^#{1,6}\s/.test(line)) close(); else add(read); }
  }
  close();
  return { cards, links: links.filter(([a, b]) => a !== b), skipped };
}

function readTable(text, topic) {
  const lines = text.split('\n').filter((l) => l.trim());
  const best = ['\t', ';', ',', '|'].map((mark) => ({ mark, n: lines.filter((l) => l.includes(mark)).length })).sort((a, b) => b.n - a.n || (a.mark === '\t' ? -1 : 0))[0];
  if (!best.n || best.n < lines.length * 0.3) return { cards: [], links: [], skipped: lines.length };
  let table = rows(text, best.mark);
  const head = table[0].map((c) => c.trim().toLowerCase());
  const col = (...names) => head.findIndex((h) => names.includes(h));
  let [f, b, t] = [col('front', 'question', 'q', 'term'), col('back', 'answer', 'a', 'definition'), col('topic', 'deck', 'category', 'subject')];
  if (f >= 0 && b >= 0) table = table.slice(1);
  else [f, b, t] = [0, 1, table.every((r) => r.length >= 3) ? 2 : -1];
  const all = table.map((r) => ({ topic: (t >= 0 && LAST(r[t] ?? '')) || topic, front: (r[f] ?? '').trim(), back: (r[b] ?? '').trim() }));
  const cards = all.filter((c) => c.front && c.back);
  return { cards, links: [], skipped: all.length - cards.length };
}

/** Works out what kind of text it is and reads it. Gives { kind, cards, links, skipped }. */
export function readText(input, topic = 'Loose cards') {
  if (typeof input !== 'string') throw new Error('That is not text.');
  if (input.length > CAPS.file) throw new Error(`That is too long to read at once. The most is ${CAPS.file / 1e6} million characters.`);
  if (input.includes('\u0000')) throw new Error('That does not look like a text file. Export it as plain text first.');
  const text = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const anki = /^#(separator|html|deck|notetype|tags|guid)[a-z ]*:/im.test(text.split('\n', 1)[0]);
  let kind = 'Anki export';
  let read = anki ? readAnki(text, topic) : null;
  if (!read) { kind = 'notes'; read = readNotes(text, topic); }
  if (!anki && !read.cards.length) { const table = readTable(text, topic); if (table.cards.length) { kind = 'table'; read = { ...table, links: read.links }; } }
  if (read.cards.length > CAPS.cards) throw new Error(`That holds ${read.cards.length.toLocaleString('en')} cards. Bring in up to ${CAPS.cards.toLocaleString('en')} at a time.`);
  return { kind, ...read };
}

/** Reads many files: [{ name, text }]. Each file is a topic, unless the file names its own. */
export function readFiles(files) {
  if (files.length > CAPS.files) throw new Error(`That is ${files.length} files. Choose a folder with up to ${CAPS.files}.`);
  const all = files.map(({ name, text }) => {
    const topic = name.split(/[\\/]/).at(-1).replace(/\.[^.]*$/, '').trim() || 'Loose cards';
    try { return { name, ...readText(text, topic) }; } catch (e) { return { name, cards: [], links: [], skipped: 0, problem: e.message }; }
  });
  const cards = all.flatMap((f) => f.cards);
  if (cards.length > CAPS.cards) throw new Error(`Those files hold ${cards.length.toLocaleString('en')} cards. Bring in up to ${CAPS.cards.toLocaleString('en')} at a time.`);
  return { kind: files.length === 1 ? all[0].kind : `${files.length} files`, cards, links: all.flatMap((f) => f.links), skipped: all.reduce((n, f) => n + f.skipped, 0), problems: all.filter((f) => f.problem).map((f) => `${f.name}: ${f.problem}`) };
}
