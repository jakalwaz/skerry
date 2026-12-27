// The land itself: one bevelled hexagonal column, drawn once per tile. The rock is jointed like basalt, because that is where hexagons come out of the sea by themselves.
import { BufferAttribute, BufferGeometry, Color, InstancedBufferAttribute, InstancedMesh, MeshDepthMaterial, MeshStandardMaterial, RGBADepthPacking } from 'three';
import { beside, chance, corner, key, spot } from '../core/hex.js';
import { NOISE, RISE, SWEEP } from './glsl.js';

export const GROUND = { // [turf, second turf, rock, pattern]
  heather: ['#80607a', '#5f6a40', '#5b5558', 0], pine: ['#48663f', '#66794a', '#675d50', 0], barley: ['#c49d52', '#a98b4a', '#85694c', 1], chalk: ['#7a9455', '#94a566', '#dcd6c6', 0],
  blossom: ['#849c5e', '#a0ae70', '#74665c', 0], basalt: ['#5f7549', '#474c4d', '#3b4046', 2], dune: ['#e0c68d', '#cfae72', '#bf9c69', 3], birch: ['#d3dcdc', '#a9b5aa', '#77838d', 0],
};
export const climates = Object.keys(GROUND);

function column() {
  const [p, n, part] = [[], [], []];
  const tri = (a, b, c, normal) => { for (const [x, z, k] of [a, b, c]) { p.push(x, 0, z); part.push(k); n.push(...normal); } };
  for (let i = 0; i < 6; i++) {
    const [ax, az] = corner(i, 0.985); const [bx, bz] = corner(i + 1, 0.985);
    const [cx, cz] = corner(i, 0.93); const [dx, dz] = corner(i + 1, 0.93);
    const [mx, mz] = [(ax + bx) / 1.7, (az + bz) / 1.7];
    tri([0, 0, 2], [dx, dz, 2], [cx, cz, 2], [0, 1, 0]);
    for (const [q, k] of [[[[cx, cz, 2], [dx, dz, 2], [bx, bz, 1], [ax, az, 1]], 0.75], [[[ax, az, 1], [bx, bz, 1], [bx, bz, 0], [ax, az, 0]], 0]]) {
      tri(q[0], q[1], q[2], [mx, k, mz]); tri(q[0], q[2], q[3], [mx, k, mz]);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(n), 3));
  g.setAttribute('aPart', new BufferAttribute(new Float32Array(part), 1));
  return g;
}
const SHAPE = `attribute float aPart; attribute vec4 aTile; ${RISE}
float topOf() { float up = risen(aTile.w); return mix(mix(-1.5, aTile.x, up), aTile.x < 0. ? -3. : .04, flatAt(instanceMatrix[3].xz)); }`;
const PLACE = 'vec3 transformed = position; float top = topOf(); transformed.y = aPart > 1.5 ? top : aPart > .5 ? top - .055 : -3.4; transformed.xz *= mix(1., 1.05, flatAt(instanceMatrix[3].xz));';

export function createLand(shared) {
  const geometry = column();
  const material = new MeshStandardMaterial({ roughness: 0.92, envMapIntensity: 0.5 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${SHAPE}\nattribute vec3 aTurf, aTurf2, aRock, aInk; varying vec3 vTurf, vTurf2, vRock, vInk, vAt; varying vec4 vTile; varying float vTop; varying vec3 vN; varying vec2 vMid;`)
      .replace('#include <begin_vertex>', `${PLACE} vTurf = aTurf; vTurf2 = aTurf2; vRock = aRock; vInk = aInk; vTile = aTile; vTop = top; vN = normal; vMid = instanceMatrix[3].xz; vAt = (instanceMatrix * vec4(transformed, 1.)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vTurf, vTurf2, vRock, vInk, vAt; varying vec4 vTile; varying float vTop; varying vec3 vN; varying vec2 vMid; uniform sampler2D tField; uniform vec4 uFrame; uniform float uFlat, uNight, uTime, uNow; uniform vec3 uLamp; uniform vec3 uPick, uSweep;\n${NOISE}
${SWEEP}`)
      .replace('#include <color_fragment>', `float side = 1. - smoothstep(.3, .6, vN.y); float under = vTop - vAt.y; float round = atan(vN.x, vN.z); vec2 wall = vec2(dot(vAt.xz, vec2(vN.z, -vN.x)), vAt.y);
float patchy = fog2(vAt.xz * 1.15 + 4.); vec3 turf = mix(vTurf, vTurf2, smoothstep(.38, .66, patchy)); float grain = fog2(vAt.xz * 9.);
turf *= .84 + .32 * grain;
if (vTile.y > .5 && vTile.y < 1.5) turf *= .86 + .2 * smoothstep(.2, .6, abs(fract((vAt.x * .5 + vAt.z * .87) * 3.6 + grain * .1) - .5) * 2.);
if (vTile.y > 1.5 && vTile.y < 2.5) turf = mix(turf, vRock * 1.35, smoothstep(.45, .6, fog2(vAt.xz * 2.3)) * .8);
if (vTile.y > 2.5) turf *= .93 + .12 * sin((vAt.x * .8 + vAt.z * .4 + patchy * 1.6) * 13.);
turf *= .94 + .12 * vTile.z;
float joint = fract(vAt.y * 1.55 + vTile.z * 7. + floor(wall.x * 2.02 + 40.) * .37); float block = hash2(vec2(floor(vAt.y * 1.55 + vTile.z * 7. + floor(wall.x * 2.02 + 40.) * .37), vTile.z * 91. + floor(wall.x * 2.02 + 40.)));
vec3 rock = vRock * (.72 + .42 * block) * (.86 + .28 * fog2(vec2(wall.x * 5. + vTile.z * 30., vAt.y * 3.)));
rock *= mix(.55, 1., smoothstep(0., .09, joint) * smoothstep(1., .94, joint)); rock *= mix(.62, 1., smoothstep(.0, .12, abs(fract(wall.x * 2.02) - .5) * 2. > .88 ? 0. : 1.));
rock = mix(rock * vec3(.42, .5, .46), rock, smoothstep(.02, .34, vAt.y + .12 * fog2(wall * 5.)));
float lip = .1 + .15 * fog2(vec2(wall.x * 4.2 + round * 3., vTile.z * 20.)); vec3 body = mix(rock, turf * .82, smoothstep(lip + .03, lip - .02, under));
diffuseColor.rgb = vTile.x < 0. ? vRock * (.8 + .4 * patchy) : mix(turf, body, side);
vec2 lampAt = (vAt.xz - uFrame.xy) * uFrame.zw; float lamp = texture2D(tField, lampAt).g;`)
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance += diffuseColor.rgb * uLamp * lamp * uNight * 1.5;
float age = uNow - vTile.w; if (vTile.w >= 0.) totalEmissiveRadiance += (diffuseColor.rgb + .12) * vec3(1., .8, .45) * smoothstep(.9, 1.5, age) * smoothstep(8., 3.5, age) * .55; // new ground glows for a while
totalEmissiveRadiance += vec3(.9, .82, .5) * .3 * step(distance(vMid, uPick.xy), .1) * uPick.z;`)
      .replace('#include <opaque_fragment>', `outgoingLight = mix(outgoingLight, vInk, flatAt(vMid));\n#include <opaque_fragment>`);
  };
  const depth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  depth.onBeforeCompile = (shader) => { Object.assign(shader.uniforms, shared); shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${SHAPE}`).replace('#include <begin_vertex>', PLACE); };

  let mesh = null;
  /** births: moment each tile starts to rise, by tile number; missing means it is already up. */
  function build(view, births) {
    const shelf = shelfOf(view);
    const all = [...view.tiles, ...shelf];
    mesh?.dispose();
    mesh?.removeFromParent();
    mesh = new InstancedMesh(geometry.clone(), material, all.length);
    mesh.customDepthMaterial = depth;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    const put = { aTile: new Float32Array(all.length * 4), aTurf: new Float32Array(all.length * 3), aTurf2: new Float32Array(all.length * 3), aRock: new Float32Array(all.length * 3), aInk: new Float32Array(all.length * 3) };
    const c = new Color();
    all.forEach((t, i) => {
      const [x, z] = spot(t.q, t.r);
      mesh.instanceMatrix.array.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, 0, z, 1], i * 16);
      const topic = view.topics[t.of];
      const [turf, turf2, rock, pattern] = t.depth ? ['#b9a878', '#b9a878', t.depth > 1 ? '#5f8f86' : '#a59f78', 0] : GROUND[topic.climate];
      const bare = t.kind === 'rock' && topic.tiles === 1;
      put.aTile.set([t.high, pattern, chance('shade', t.q, t.r), births.get(t.n) ?? -1], i * 4);
      [[put.aTurf, bare ? '#7d8272' : turf], [put.aTurf2, bare ? '#5c615c' : turf2], [put.aRock, bare ? '#565c60' : rock], [put.aInk, t.depth ? '#c0dbe0' : topic.ink]].forEach(([into, hex]) => c.set(hex).toArray(into, i * 3));
    });
    for (const [name, array] of Object.entries(put)) mesh.geometry.setAttribute(name, new InstancedBufferAttribute(array, name === 'aTile' ? 4 : 3));
    return mesh;
  }
  return { build };
}

/** Drowned columns round the shore, seen through the shallow water. */
function shelfOf(view) {
  const seen = new Set(view.at.keys());
  let ring = view.tiles;
  const out = [];
  for (let depth = 1; depth <= 3; depth++) {
    const next = [];
    for (const t of ring) for (const [q, r] of beside(t.q, t.r)) {
      const id = key(q, r);
      if (seen.has(id)) continue;
      seen.add(id);
      next.push({ q, r, of: t.of, depth, high: 0.05 - depth * 0.42 - chance('shelf', q, r) * 0.42 });
    }
    out.push(...next);
    ring = next;
  }
  return out;
}
