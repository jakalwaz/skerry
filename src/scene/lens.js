// The camera's lens: the scene is drawn once, then given contact shadows, a glow round lights, and the shallow focus of a photographed model.
import { DepthTexture, GLSL3, HalfFloatType, LinearFilter, Matrix4, Mesh, NearestFilter, NoBlending, OrthographicCamera, PlaneGeometry, RawShaderMaterial, Scene, UnsignedIntType, Vector2, WebGLRenderTarget } from 'three';

const VERT = 'precision highp float; in vec3 position; out vec2 at; void main() { at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const HEAD = 'precision highp float; precision highp int; in vec2 at; out vec4 ink; uniform sampler2D tMap, tDepth, tShade, tGlow; uniform vec2 texel; uniform mat4 unproject; uniform float focus, blur, glow, shade, time, flatness;\n#define tap(map, spot) textureLod(map, spot, 0.)\n';
const VIEW = 'vec3 view(vec2 p) { vec4 v = unproject * vec4(vec3(p, tap(tDepth, p).r) * 2. - 1., 1.); return v.xyz / v.w; }\n';

// Contact shadows: how much of the space just above each point is filled by something else.
const AO = `${VIEW}
void main() {
  vec3 p = view(at); if (-p.z > 700.) { ink = vec4(1.); return; }
  vec3 l = view(at - vec2(texel.x, 0.)), r = view(at + vec2(texel.x, 0.)), d = view(at - vec2(0., texel.y)), u = view(at + vec2(0., texel.y));
  vec3 x = abs(l.z - p.z) < abs(r.z - p.z) ? p - l : r - p, y = abs(d.z - p.z) < abs(u.z - p.z) ? p - d : u - p;
  vec3 n = normalize(cross(x, y)); float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, sum = 0.;
  float reach = clamp(.9 / -p.z * 2.2, 3. * texel.y, .09);
  for (int i = 0; i < 12; i++) {
    float a = spin + float(i) * 2.39996, s = sqrt((float(i) + .5) / 12.) * reach;
    vec3 v = view(at + vec2(cos(a) * texel.x / texel.y, sin(a)) * s) - p; float q = dot(v, v);
    sum += max(0., dot(v, n) - .03) / (q + .05) * smoothstep(1.6, .3, q);
  }
  ink = vec4(clamp(1. - sum * .13, 0., 1.), 0., 0., 1.);
}`;
const BRIGHT = 'void main() { vec3 c = min(tap(tMap, at).rgb, vec3(6.)); float m = max(c.r, max(c.g, c.b)); ink = vec4(c * smoothstep(1.35, 2.6, m), 1.); }';
const SOFTEN = 'void main() { vec2 h = texel * .75; ink = .25 * (tap(tMap, at + h) + tap(tMap, at - h) + tap(tMap, at + vec2(h.x, -h.y)) + tap(tMap, at + vec2(-h.x, h.y))); }';
const SPREAD = 'void main() { vec2 h = texel; vec4 c = tap(tMap, at) * 4.; for (int i = 0; i < 4; i++) { vec2 e = i == 0 ? vec2(h.x, 0.) : i == 1 ? vec2(-h.x, 0.) : i == 2 ? vec2(0., h.y) : vec2(0., -h.y); c += tap(tMap, at + e) * 2. + tap(tMap, at + e + e.yx) ; } ink = c / 16. + tap(tGlow, at); }';
const LENS = `${VIEW}
float zone(float z) { return clamp(abs(z - focus) / focus * 2.6 - .34, 0., 1.); }
void main() {
  float z = -view(at).z; float own = zone(z); vec3 c = tap(tMap, at).rgb; float all = 1.;
#ifdef FINE
  float dark = 0., weight = 0.;
  for (int i = 0; i < 16; i++) { vec2 e = at + (vec2(i % 4, i / 4) - 1.5) * texel * 2.; float w = 1. / (1. + abs(-view(e).z - z) * 4.); dark += tap(tShade, e).r * w; weight += w; }
  float hold = mix(1., dark / weight, shade);
  if (blur > .5) for (int i = 0; i < 22; i++) {
    float a = float(i) * 2.39996, s = sqrt((float(i) + .5) / 22.); vec2 e = at + vec2(cos(a), sin(a)) * s * blur * texel;
    float ez = -view(e).z, wide = ez > z ? min(own, zone(ez)) : zone(ez); float w = smoothstep(s - .12, s + .12, wide);
    c += min(tap(tMap, e).rgb, vec3(4.)) * w; all += w;
  }
  c = c / all * hold;
#endif
  c += tap(tGlow, at).rgb * glow;
  float edge = length((at - .5) * vec2(1.1, 1.)); vec3 film = max(c, 0.) * .66 * (1. - .4 * smoothstep(.36, .84, edge));
  film = clamp(film * (2.51 * film + .03) / (film * (2.43 * film + .59) + .14), 0., 1.); // rolls whites off like film
  film = mix(vec3(dot(film, vec3(.25, .65, .1))), film, .93);
  c = mix(film, c, flatness);
  c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
  ink = vec4(c + (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)) + time)) - .5) / 255., 1.);
}`;

export function createLens(renderer, scene, camera) {
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const stage = new Scene();
  const uniforms = Object.fromEntries(['tMap', 'tDepth', 'tShade', 'tGlow'].map((k) => [k, { value: null }]));
  Object.assign(uniforms, { texel: { value: new Vector2() }, unproject: { value: new Matrix4() }, focus: { value: 100 }, blur: { value: 9 }, glow: { value: 0.5 }, shade: { value: 1 }, time: { value: 0 }, flatness: { value: 0 } });
  const make = (body, defines = {}) => new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: HEAD + body, uniforms, defines, depthTest: false, depthWrite: false, blending: NoBlending });
  const looks = { ao: make(AO), bright: make(BRIGHT), soften: make(SOFTEN), spread: make(SPREAD), lens: make(LENS, { FINE: '' }), plain: make(LENS) };
  const sheet = new Mesh(new PlaneGeometry(2, 2), looks.plain);
  sheet.frustumCulled = false;
  stage.add(sheet);
  const soft = { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false };
  const main = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 });
  main.depthTexture = new DepthTexture(4, 4, UnsignedIntType);
  main.depthTexture.minFilter = main.depthTexture.magFilter = NearestFilter;
  const dark = new WebGLRenderTarget(4, 4, soft);
  const down = Array.from({ length: 5 }, () => new WebGLRenderTarget(4, 4, soft));
  const up = Array.from({ length: 4 }, () => new WebGLRenderTarget(4, 4, soft));
  let fine = true;

  function pass(look, target, from) {
    sheet.material = look;
    uniforms.tMap.value = from.texture;
    uniforms.texel.value.set(1 / from.width, 1 / from.height);
    renderer.setRenderTarget(target);
    renderer.render(stage, flat);
  }
  return {
    uniforms,
    set fine(on) { fine = on; },
    resize(width, height) {
      const [w, h] = [Math.max(4, Math.round(width)), Math.max(4, Math.round(height))];
      main.setSize(w, h);
      dark.setSize(w >> 1, h >> 1);
      down.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
      up.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
    },
    render() {
      renderer.setRenderTarget(main);
      renderer.render(scene, camera);
      uniforms.tDepth.value = main.depthTexture;
      uniforms.unproject.value.copy(camera.projectionMatrixInverse);
      if (fine) pass(looks.ao, dark, main);
      pass(looks.bright, down[0], main);
      for (let i = 1; i < down.length; i++) pass(looks.soften, down[i], down[i - 1]);
      for (let i = up.length - 1; i >= 0; i--) { uniforms.tGlow.value = down[i].texture; pass(looks.spread, up[i], up[i + 1] ?? down[i + 1]); }
      uniforms.tShade.value = dark.texture;
      uniforms.tGlow.value = up[0].texture;
      pass(fine ? looks.lens : looks.plain, null, main);
    },
  };
}
