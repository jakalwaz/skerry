// Decides what stands where, and draws it. What a card's tile grows depends only on how long the card has been remembered.
import { DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshDepthMaterial, MeshStandardMaterial, Quaternion, RGBADepthPacking, Vector3 } from 'three';
import { chance, key, spot } from '../core/hex.js';
import { RISE } from './glsl.js';
import { LAMP_AT, SHAPES } from './shapes.js';

const WILD = { // [the tree of this climate, its low plants, its houses]
  heather: ['thorn', 'ling', 'white'], pine: ['pine', 'grass', 'rust'], barley: ['sheaf', 'barley', 'rust'], chalk: ['oak', 'grass', 'white'], blossom: ['blossom', 'grass', 'white'], basalt: ['organ', 'grass', 'white'], dune: ['thorn', 'marram', 'rust'], birch: ['birch', 'frost', 'rust'],
};
const UP = new Vector3(0, 1, 0);
export const LANDMARKS = ['rings', 'tree', 'henge'];

/** [{ shape, x, y, z, turn, size, born, tint }] */
export function plan(view, births) {
  const out = [];
  const taken = new Set(view.ways.flatMap((w) => w.way.map((s) => key(s.q, s.r))));
  for (const t of view.tiles) {
    const topic = view.topics[t.of];
    const [x, z] = spot(t.q, t.r);
    const born = births.get(t.n) ?? -1;
    const roll = (...k) => chance(view.seed, t.q, t.r, ...k);
    const put = (shape, dx, dz, size, turn = roll(shape, dx) * 6.28) => out.push({ shape, x: x + dx, y: t.high - 0.01, z: z + dz, turn, size, born, tint: 0.88 + 0.24 * roll('tint', dx) });
    const round = (i, n, r) => { const a = (i / n) * 6.283 + roll('a') * 6.283 + roll('j', i) * 0.7; const d = r * (0.75 + 0.4 * roll('d', i)); return [Math.cos(a) * d, Math.sin(a) * d]; };
    const [tree, low, house] = WILD[topic.climate];
    const onWay = taken.has(key(t.q, t.r));
    if (t.kind === 'rock') {
      put(`light${topic.level}`, 0, 0, 1, 0);
      if (topic.level < 3) for (let i = 0; i < 3; i++) put('stone', ...round(i, 3, 0.62), 0.6 + roll('s', i) * 0.6);
      continue;
    }
    // the first tile beside a top light carries the topic's landmark
    if (topic.level === 6 && t === view.landmarks?.get(topic.id)) { put(LANDMARKS[t.of % 3], 0, 0, 0.95); continue; }
    if (t.card) {
      if (t.stage < 1) { if (!onWay) put('sprout', 0, 0, 1.35); else put('sprout', 0.5, 0.35, 1.2); } else {
        const n = onWay ? 1 : [0, 1, 2, 2, 3, 4][t.stage];
        for (let i = 0; i < n; i++) put(tree, ...(onWay ? round(0, 1, 0.66) : n === 1 ? round(0, 1, 0.12) : round(i, n, 0.5)), [0, 0.42, 0.55, 0.78, 0.95, 1.12][t.stage] * (0.85 + 0.3 * roll('z', i)));
      }
    } else if (!onWay && roll('house') < 0.13) { put(house, 0, 0, 1.05); continue; } else if (!onWay && ['chalk', 'heather', 'blossom'].includes(topic.climate) && roll('flock') < 0.22) for (let i = 0; i < 4; i++) put('sheep', ...round(i, 4, 0.42), 1.1 + roll('w', i) * 0.3);
    else if (topic.climate === 'heather' && roll('gorse') < 0.6) put('gorse', ...round(0, 1, 0.4), 1.1);
    else if (roll('stone') < 0.22) put('stone', ...round(0, 1, 0.45), 1);
    const tufts = topic.climate === 'barley' && !t.card ? 13 : topic.climate === 'basalt' ? 3 : 6;
    for (let i = 0; i < tufts; i++) { const [dx, dz] = round(i * 2.3, tufts, 0.25 + 0.55 * roll('r', i)); if (!onWay || Math.hypot(dx, dz) > 0.45) put(low, dx, dz, 0.75 + roll('g', i) * 0.6); }
  }
  for (const w of view.ways) paveWay(view, w, births, out);
  return out;
}

/** Stones on the land and a plank bridge over the water, from one light to the other. */
function paveWay(view, { way }, births, out) {
  const high = (s) => view.at.get(key(s.q, s.r))?.high ?? null;
  const born = Math.max(...[way[0], way.at(-1)].map((s) => births.get(view.at.get(key(s.q, s.r)).n) ?? -1));
  for (let i = 1; i < way.length; i++) {
    const [a, b] = [way[i - 1], way[i]];
    const [[ax, az], [bx, bz]] = [spot(a.q, a.r), spot(b.q, b.r)];
    const [ha, hb] = [high(a), high(b)];
    const turn = Math.atan2(bx - ax, bz - az);
    const deck = 0.62;
    const n = 7;
    for (let s = 0; s < n; s++) {
      const k = (s + 0.5) / n;
      if ((i === 1 && k < 0.42) || (i === way.length - 1 && k > 0.58)) continue;
      const here = k < 0.5 ? ha : hb;
      const at = { x: ax + (bx - ax) * k, z: az + (bz - az) * k, born, tint: 0.85 + 0.3 * chance('p', i, s, ax) };
      if (here !== null) out.push({ ...at, shape: 'slab', y: here - 0.02, turn: chance(i, s) * 6, size: 0.95, x: at.x + (chance('w', i, s) - 0.5) * 0.12 });
      else {
        const [from, to] = [ha === null ? deck : ha, hb === null ? deck : hb];
        const y = ha === null && hb === null ? deck : ha === null ? deck + (to - deck) * k * 0.55 : from + (deck - from) * (0.45 + 0.55 * k);
        out.push({ ...at, shape: 'plank', y: Math.min(y, 1.4) - 0.02, turn, size: 1.35 });
        if (s % 3 === 0) for (const e of [-0.2, 0.2]) out.push({ ...at, shape: 'post', x: at.x + Math.cos(turn) * e, z: at.z - Math.sin(turn) * e, y: Math.min(y, 1.4) + 0.05, turn: 0, size: 1.05 });
      }
    }
  }
}

export function lampsOf(view) {
  const lamps = view.topics.map((t) => { const [x, z] = spot(t.anchor.q, t.anchor.r); return { x, z, y: t.anchor.high + LAMP_AT[t.level], reach: [0, 2.4, 2.8, 3.4, 4, 4.8, 5.6][t.level], strength: [0, 0.7, 0.8, 0.9, 1, 1.1, 1.2][t.level], level: t.level, topic: t.id }; });
  return lamps.filter((l) => l.level > 0);
}

export function createProps(shared) {
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.85, envMapIntensity: 0.45, flatShading: false });
  const HEAD = `attribute float aGlow; attribute vec4 aBorn; varying float vGlow; varying vec3 vSpot; uniform float uTime; ${RISE}`;
  const MOVE = `vec3 transformed = position; float grow = grown(aBorn.x) * (1. - smoothstep(0., .6, flatAt(instanceMatrix[3].xz))); transformed *= max(grow, .0001);
transformed.xz += (aBorn.z > 0. ? 1. : 0.) * vec2(sin(uTime * 1.3 + aBorn.w), cos(uTime * 1.1 + aBorn.w * 1.7)) * .03 * position.y * position.y;
transformed.y -= (1. - risen(aBorn.x)) * (aBorn.y + 1.5) + flatAt(instanceMatrix[3].xz) * aBorn.y;`;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${HEAD}`).replace('#include <begin_vertex>', `${MOVE} vGlow = aGlow; vSpot = (instanceMatrix * vec4(transformed, 1.)).xyz;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow; varying vec3 vSpot; uniform float uNight; uniform vec3 uLamp; uniform sampler2D tField; uniform vec4 uFrame;')
      .replace('#include <emissivemap_fragment>', `float lamp = texture2D(tField, (vSpot.xz - uFrame.xy) * uFrame.zw).g;
totalEmissiveRadiance += diffuseColor.rgb * uLamp * lamp * uNight * 1.1 * (1. - step(.01, vGlow)) + vec3(1., .74, .36) * vGlow * (.12 + uNight * 1.5);`);
  };
  const depth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  depth.onBeforeCompile = (shader) => { Object.assign(shader.uniforms, shared); shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${HEAD}`).replace('#include <begin_vertex>', MOVE); };
  let made = [];
  const [m, q, p, s] = [new Matrix4(), new Quaternion(), new Vector3(), new Vector3()];
  const SWAY = new Set(['pine', 'oak', 'blossom', 'birch', 'thorn', 'barley', 'grass', 'marram', 'ling', 'frost']);
  const SMALL = new Set(['barley', 'grass', 'marram', 'ling', 'frost', 'slab', 'sprout']);

  function build(view, births, group) {
    for (const mesh of made) { mesh.removeFromParent(); mesh.dispose(); mesh.geometry.dispose(); }
    const sorted = new Map();
    for (const item of plan(view, births)) { if (!sorted.has(item.shape)) sorted.set(item.shape, []); sorted.get(item.shape).push(item); }
    made = [...sorted].map(([shape, items]) => {
      const mesh = new InstancedMesh(SHAPES[shape].clone(), material, items.length);
      const extra = new Float32Array(items.length * 4);
      const tint = new Float32Array(items.length * 3);
      items.forEach((t, i) => {
        mesh.setMatrixAt(i, m.compose(p.set(t.x, t.y, t.z), q.setFromAxisAngle(UP, t.turn), s.setScalar(t.size)));
        extra.set([t.born, t.y / t.size, SWAY.has(shape) ? 1 : 0, t.x * 0.6 + t.z * 0.4], i * 4);
        tint.fill(shape.startsWith('light') ? 1 : t.tint, i * 3, i * 3 + 3);
      });
      mesh.geometry.setAttribute('aBorn', new InstancedBufferAttribute(extra, 4));
      mesh.instanceColor = new InstancedBufferAttribute(tint, 3);
      mesh.customDepthMaterial = depth;
      mesh.castShadow = !SMALL.has(shape);
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      group.add(mesh);
      return mesh;
    });
  }

  // boats sail slow loops outside the shallows
  const boats = new InstancedMesh(SHAPES.sail.clone(), material, 5);
  boats.instanceMatrix.setUsage(DynamicDrawUsage);
  boats.geometry.setAttribute('aBorn', new InstancedBufferAttribute(new Float32Array(20).map((_, i) => (i % 4 === 0 ? -1 : 0)), 4));
  boats.customDepthMaterial = depth;
  boats.castShadow = true;
  boats.frustumCulled = false;
  function sail(time, reach, middle, flat) {
    for (let i = 0; i < 5; i++) {
      const way = i % 2 ? 1 : -1;
      const a = i * 1.9 + time * 0.012 * way * (1 + i * 0.12);
      const r = reach + 5 + i * 2.6;
      p.set(middle[0] + Math.cos(a) * r, -0.02 + Math.sin(time * 1.1 + i) * 0.03, middle[1] + Math.sin(a) * r * 0.86);
      boats.setMatrixAt(i, m.compose(p, q.setFromAxisAngle(UP, -a + (way > 0 ? 0 : Math.PI)), s.setScalar(Math.max(0.001, 1.15 * (1 - flat)))));
    }
    boats.instanceMatrix.needsUpdate = true;
  }
  return { build, boats, sail };
}
