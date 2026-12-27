// The name of each topic, on a thin line above its light. Names step up out of each other's way.
import { h } from '../ui/dom.js';
import { LEVELS } from '../core/state.js';

const SHORT = 26;
const count = (n, one) => `${n.toLocaleString('en')} ${one}${n === 1 ? '' : 's'}`;

export function createLabels(root, onOpen) {
  let tags = [];
  let was = false;
  function build(view, lampAt) {
    root.replaceChildren();
    root.classList.remove('dense');
    was = false;
    tags = view.topics.filter((t) => t.known).map((t) => {
      const line = h('i', { class: 'tag-line' });
      const el = h('button', { class: 'tag', type: 'button', onclick: () => onOpen(t.id), 'aria-label': `${t.name}. ${LEVELS[t.level]}, ${count(t.cards, 'card')}, ${count(t.days, 'day')}.` },
        h('span', { class: 'tag-name' }, t.name),
        h('span', { class: 'tag-more' }, h('span', { class: 'pips' }, ...Array.from({ length: 6 }, (_, i) => h('i', { class: i < t.level ? 'on' : '' }))), h('span', { class: 'counts' }, `${count(t.cards, 'card')}, ${count(t.days, 'day')}`)));
      root.append(line, el);
      return { t, el, line, up: SHORT, want: SHORT, at: lampAt(t), w: 0, h: 0 };
    });
    for (const g of tags) { g.w = g.el.offsetWidth; g.h = g.el.offsetHeight; }
  }
  /** toScreen gives [x, y, near] or null. small hides the second line. */
  function place(toScreen, width, height, { small, dense }, ease, roof) {
    root.classList.toggle('small', small);
    if (root.classList.toggle('dense', dense && !small) !== was) { was = !was; for (const g of tags) g.w = g.el.offsetWidth; }
    const put = [];
    const spots = tags.map((g) => ({ g, p: toScreen(...g.at) })).sort((a, b) => (b.p?.[1] ?? 0) - (a.p?.[1] ?? 0));
    for (const { g, p } of spots) {
      const tall = small ? g.h * 0.55 : dense ? g.h * 0.84 : g.h;
      const shown = p && p[0] > -40 && p[0] < width + 40 && p[1] > 0 && p[1] < height + 60;
      g.el.classList.toggle('off', !shown);
      g.line.classList.toggle('off', !shown);
      if (!shown) continue;
      const x = Math.min(Math.max(p[0], g.w / 2 + 6), width - g.w / 2 - 6);
      const hits = (up) => put.some((r) => Math.abs(r.x - x) < (r.w + g.w) / 2 + 4 && Math.abs(r.y - (p[1] - up - tall / 2)) < (r.h + tall) / 2 + 3);
      let up = SHORT;
      const most = small ? 84 : 200;
      while (hits(up) && up < most) up += 6;
      const lost = hits(up) || p[1] - up - tall < roof; // no room: it shows once you come closer
      g.el.classList.toggle('off', lost);
      g.line.classList.toggle('off', lost);
      if (lost) continue;
      g.want = up;
      g.up += (g.want - g.up) * ease;
      put.push({ x, y: p[1] - up - tall / 2, w: g.w, h: tall });
      g.el.style.transform = `translate(${x.toFixed(1)}px, ${(p[1] - g.up).toFixed(1)}px) translate(-50%, -100%)`;
      g.line.style.transform = `translate(${p[0].toFixed(1)}px, ${(p[1] - g.up).toFixed(1)}px) scaleY(${Math.max(0, g.up - 5).toFixed(1)})`;
    }
  }
  return { build, place };
}
