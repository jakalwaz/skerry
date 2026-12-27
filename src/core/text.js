// Simple formatting for cards: ``` blocks, `code`, **strong**. Gives a list of pieces; the page turns them into elements, never into HTML.
export function pieces(text) {
  const out = [];
  const blocks = text.split(/^```[^\n`]*\n([\s\S]*?)\n?```[ \t]*$/m);
  blocks.forEach((part, i) => {
    if (i % 2) { out.push({ kind: 'block', text: part }); return; }
    const trimmed = part.replace(/^\n|\n$/g, '');
    for (const bit of trimmed.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/)) {
      if (!bit) continue;
      if (/^`[^`]+`$/.test(bit)) out.push({ kind: 'code', text: bit.slice(1, -1) });
      else if (/^\*\*[^*]+\*\*$/.test(bit)) out.push({ kind: 'strong', text: bit.slice(2, -2) });
      else out.push({ kind: 'text', text: bit });
    }
  });
  return out;
}
/** One short line for tags and lists. */
export const brief = (text, most = 90) => { const s = text.replace(/```[^\n]*|`|\*\*/g, '').replace(/\s+/g, ' ').trim(); return s.length > most ? `${s.slice(0, most - 1).trimEnd()}…` : s; };
