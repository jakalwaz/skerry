import test from 'node:test';
import assert from 'node:assert/strict';
import { CAPS, plain, readFiles, readText, rows } from '../src/core/parse.js';
import { brief, pieces } from '../src/core/text.js';
import { addCards, emptyState } from '../src/core/state.js';

const pairs = (r) => r.cards.map((c) => [c.front, c.back]);

test('CSV with quotes, separators and line breaks inside', () => {
  const r = readText('front,back,topic\n"What is ""O(1)""?","Constant, always\nsecond line",Complexity\nb,c,\n', 'Mine');
  assert.deepEqual(r.cards, [{ topic: 'Complexity', front: 'What is "O(1)"?', back: 'Constant, always\nsecond line' }, { topic: 'Mine', front: 'b', back: 'c' }]);
});
test('TSV keeps commas; rows with a side missing are skipped and counted', () => {
  const r = readText('a, b\tc\nonly\t\n\nd\te', 'T');
  assert.deepEqual(pairs(r), [['a, b', 'c'], ['d', 'e']]);
  assert.equal(r.skipped, 1);
});
test('an open quotation mark is explained', () => assert.throws(() => readText('a,"b\nc,d'), /never closed/));
test('an Anki export with a deck column, HTML and tags', () => {
  const r = readText('#separator:tab\n#html:true\n#guid column:1\n#notetype column:2\n#deck column:3\n#tags column:6\nx1\tBasic\tCS::Graphs\tWhat is <b>BFS</b>?<br>In short\t"Uses a <code>queue</code> &amp; visits by layers&nbsp;&#955;"\ttag\nx2\tBasic\tCS::Trees\tq\ta\t\n');
  assert.equal(r.kind, 'Anki export');
  assert.deepEqual(r.cards, [{ topic: 'Graphs', front: 'What is BFS?\nIn short', back: 'Uses a `queue` & visits by layers λ' }, { topic: 'Trees', front: 'q', back: 'a' }]);
  assert.deepEqual(r.links[0], ['CS', 'Graphs']);
});
test('HTML becomes plain text and cannot smuggle a script', () => {
  assert.equal(plain('<img src=x onerror=alert(1)>hi<script>alert(2)</script>'), 'hi');
  assert.equal(plain('if a < b and c > d'), 'if a < b and c > d');
  assert.equal(plain('&#99999999;&#xD800;&bogus;'), '&#99999999;&bogus;');
  assert.equal(plain('x<pre><code>a\nb</code></pre>'), 'x\n```\na\nb\n```');
});
test('Obsidian notes: one-line cards, Q and A, links, code and properties', () => {
  const note = '---\ntags: x :: y\n---\n# Heaps\nSee [[Trees|binary trees]] and [[notes/Sorting#Heapsort]].\n- What is a heap? :: A tree where [[Trees|each parent]] is not smaller than its children\nstd::vector is not a card\n```\na :: b\n```\nQ: How long does push take?\nA: `O(log n)`\nbecause it climbs the tree\n\nAfter\nQ: no answer\n';
  const r = readFiles([{ name: 'cs/Heaps.md', text: note }, { name: 'cs/Trees.md', text: 'Root? ::: The top' }]);
  assert.deepEqual(r.cards.map((c) => [c.topic, c.front, c.back]), [['Heaps', 'What is a heap?', 'A tree where each parent is not smaller than its children'], ['Heaps', 'How long does push take?', '`O(log n)`\nbecause it climbs the tree'], ['Trees', 'Root?', 'The top']]);
  assert.equal(r.skipped, 1);
  const { state } = addCards(emptyState('s'), r.cards, r.links, 1);
  assert.equal(state.links.length, 1); // Sorting has no note here, so no topic and no link
});
test('a code block inside an answer stays whole', () => {
  const [c] = readText('Q: Loop?\nA: Like this\n```js\nfor (;;) {}\n```\n', 'T').cards;
  assert.equal(c.back, 'Like this\n```js\nfor (;;) {}\n```');
});
test('text that holds no cards, is not text, or is too long', () => {
  assert.equal(readText('Just a paragraph, with a comma.\nAnd more prose\nand more\nand more').cards.length, 0);
  assert.equal(readText('').cards.length, 0);
  assert.throws(() => readText('PK\u0003\u0000'), /text file/);
  assert.throws(() => readText('x'.repeat(CAPS.file + 1)), /too long/);
  assert.throws(() => readText(null), /not text/);
  assert.throws(() => readText('a\tb\n'.repeat(CAPS.cards + 1)), /at a time/);
  assert.match(readFiles([{ name: 'a.txt', text: '\u0000' }]).problems[0], /a\.txt/);
});
test('the same card is not added twice, and long fields are cut', () => {
  const one = addCards(emptyState('s'), [{ topic: 'A', front: 'x'.repeat(9000), back: 'y' }, { topic: 'a', front: 'q', back: 'r' }], [], 1);
  assert.equal(one.state.topics.length, 1);
  assert.equal([...one.state.cards.values()][0].front.length, 4000);
  assert.equal(addCards(one.state, [{ topic: 'A', front: 'Q', back: 'z' }], [], 1).added, 0);
});
test('rows survive odd endings', () => { assert.deepEqual(rows('a,b', ','), [['a', 'b']]); assert.deepEqual(rows('a,\n', ','), [['a', '']]); });
test('formatting is split into plain pieces', () => {
  assert.deepEqual(pieces('Use `a<b>` and **this**\n```c\nint x;\n```\nend').map((p) => [p.kind, p.text]), [['text', 'Use '], ['code', 'a<b>'], ['text', ' and '], ['strong', 'this'], ['block', 'int x;'], ['text', 'end']]);
  assert.equal(brief('a `b`\nc **d**'), 'a b c d');
});
