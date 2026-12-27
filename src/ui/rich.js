import { pieces } from '../core/text.js';
import { h } from './dom.js';

/** A card's text as elements. */
export const rich = (text) => pieces(text).map((p) => (p.kind === 'block' ? h('pre', {}, h('code', {}, p.text)) : p.kind === 'text' ? p.text : h(p.kind, {}, p.text)));
