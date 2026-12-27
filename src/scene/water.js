import { Color, Mesh, MeshStandardMaterial, PlaneGeometry } from 'three';
import { FAR } from './field.js';
import { SEA } from './sea-inks.js';
import { NOISE, SWEEP } from './glsl.js';

/** The sea: clear over the shelf, dark over the deep, with slow swell and lines of foam that walk in to the shore. */
export function createWater(shared) {
  const u = { ...shared, uShallow: { value: new Color() }, uDeep: { value: new Color() }, uPaper: { value: new Color(SEA.deep) }, uBands: { value: SEA.bands.map(([, c]) => new Color(c)).reverse() }, uGlint: { value: 1 } };
  const material = new MeshStandardMaterial({ roughness: 0.22, metalness: 0, transparent: true, envMapIntensity: 0.35 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = (modelMatrix * vec4(position, 1.)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform sampler2D tField; uniform vec4 uFrame; uniform float uTime, uFlat, uNight, uGlint; uniform vec3 uShallow, uDeep, uPaper, uLamp, uBands[3], uSweep;
${NOISE}
${SWEEP}
vec2 field(vec2 p) { vec2 q = (p - uFrame.xy) * uFrame.zw; vec2 e = clamp(q, 0., 1.); vec2 f = texture2D(tField, e).rg; return e == q ? f : vec2(${FAR.toFixed(1)}, 0.); }
float swell(vec2 p) { p = vec2(p.x * .8 + p.y * .6, p.y * .8 - p.x * .6) * vec2(.55, 1.2); return fog2(p * .32 + vec2(uTime * .07, uTime * .035)) * 1.1 + fog2(p * 1.05 - vec2(uTime * .13, -uTime * .1)) * .42 + fog2(p * 3.1 + vec2(uTime * .22, 0.)) * .13; }`)
      .replace('#include <color_fragment>', `vec2 here = field(vAt.xz); float wob = fog2(vAt.xz * .7) * .9; float d = here.x;
float deep = smoothstep(.1, 6.8, d + wob - .3); deep = mix(deep, smoothstep(0., 1., deep), .5);
vec3 sea = mix(uShallow, uDeep, deep); sea *= .93 + .14 * fog2(vAt.xz * .06 + uTime * .01);
float line = d + (fog2(vAt.xz * 1.7 + uTime * .06) - .5) * .5;
float walk = fract(line * .62 + uTime * .075); float ring = smoothstep(.8, .97, walk) * (1. - smoothstep(.97, 1., walk)) * smoothstep(3.1, .5, line);
float torn = smoothstep(.34, .62, fog2(vAt.xz * 3.6 + uTime * .05));
float lap = smoothstep(.26 + .1 * sin(uTime * .5 + vAt.x), .02, line); float foam = clamp(ring * torn * .75 + lap * (.35 + .65 * torn), 0., 1.) * smoothstep(-.35, -.05, d);
diffuseColor.rgb = mix(sea, vec3(.93, .96, .94), foam);
diffuseColor.a = mix(mix(.6, 1., smoothstep(.2, 4.6, d + wob * .6)), 1., max(foam, flatAt(vAt.xz)));`)
      .replace('#include <normal_fragment_maps>', `float far = smoothstep(200., 30., length(vViewPosition)); float s0 = swell(vAt.xz), e = .09;
vec3 slope = normalize(vec3(-(swell(vAt.xz + vec2(e, 0.)) - s0) / e * .23 * far, 1., -(swell(vAt.xz + vec2(0., e)) - s0) / e * .23 * far));
normal = normalize((viewMatrix * vec4(slope, 0.)).xyz);`)
      .replace('#include <emissivemap_fragment>', `float bob = .55 + .9 * smoothstep(.35, .75, swell(vAt.xz * vec2(1.4, 1.)) * .8); totalEmissiveRadiance += uLamp * here.y * uNight * .3 * bob * (1. - flatAt(vAt.xz));`)
      .replace('#include <opaque_fragment>', `vec3 shine = min(reflectedLight.directSpecular, vec3(.42)) * uGlint; outgoingLight = totalDiffuse + shine + reflectedLight.indirectSpecular + totalEmissiveRadiance;
outgoingLight = mix(outgoingLight, d < 1.1 ? uBands[0] : d < 2.7 ? uBands[1] : d < 4.6 ? uBands[2] : uPaper, flatAt(vAt.xz));
#include <opaque_fragment>`);
  };
  const mesh = new Mesh(new PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2), material);
  mesh.receiveShadow = true;
  mesh.renderOrder = 2;
  return { mesh, u };
}
