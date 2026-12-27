export const NOISE = /* glsl */`
float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float soft2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash2(i), hash2(i + vec2(1., 0.)), f.x), mix(hash2(i + vec2(0., 1.)), hash2(i + 1.), f.x), f.y); }
float fog2(vec2 p) { return soft2(p) * .62 + soft2(p * 2.13 + 7.1) * .38; }`;
/** The change to a chart spreads outward from the middle of the island: how flat a spot is by now, 0 to 1. */
export const SWEEP = 'float flatAt(vec2 p) { float d = distance(p, uSweep.xy); return smoothstep(0., .03, uFlat * 1.03 - d / (d + uSweep.z)); }';
/** How new land comes up: born is the moment it starts, negative for land that has always been there. up runs from 0 to 1 and a little past. */
export const RISE = /* glsl */`
uniform float uNow, uFlat; uniform vec3 uSweep;
${SWEEP}
float risen(float born) { if (born < 0.) return 1.; float t = clamp((uNow - born) / 1.5, 0., 1.) - 1.; return 1. + 2.2 * t * t * t + 1.2 * t * t; }
float grown(float born) { if (born < 0.) return 1.; float t = clamp((uNow - born - 1.1) / .8, 0., 1.) - 1.; return max(0., 1. + 2.7 * t * t * t + 1.7 * t * t); }`;
