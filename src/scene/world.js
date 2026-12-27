// Puts the sea, the land and the light together, and moves the camera.
import { Color, DirectionalLight, Fog, Group, HemisphereLight, PCFShadowMap, PerspectiveCamera, Plane, PMREMGenerator, Raycaster, Scene, Vector2, Vector3, WebGLRenderer } from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { key, spot, under } from '../core/hex.js';
import { createBeams } from './beams.js';
import { createField } from './field.js';
import { createLand } from './land.js';
import { createLens } from './lens.js';
import { createProps, lampsOf } from './props.js';
import { skyAt } from './sky.js';
import { createWater } from './water.js';

const LENS = 24;
const HALF = Math.tan((LENS / 2) * (Math.PI / 180));
export const HOME = { tilt: 0.99, turn: -0.5 }; // how far the camera leans from straight above, and which way it faces
const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10);

export function createWorld(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  scene.background = new Color();
  scene.fog = new Fog(0, 90, 420);
  const rooms = new PMREMGenerator(renderer);
  scene.environment = rooms.fromScene(new RoomEnvironment(), 0.04).texture;
  rooms.dispose();
  const camera = new PerspectiveCamera(LENS, 1, 1, 1400);
  const sun = new DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.05;
  sun.shadow.radius = 3;
  const fill = new HemisphereLight(0xffffff, 0x888888, 1);
  scene.add(sun, sun.target, fill);

  const field = createField();
  const shared = { ...field.uniforms, uNow: { value: 0 }, uTime: { value: 0 }, uFlat: { value: 0 }, uNight: { value: 0 }, uLamp: { value: new Color('#ffb765') }, uPick: { value: new Vector3() }, uSweep: { value: new Vector3(0, 0, 10) } };
  const [land, water, props, beams, lens] = [createLand(shared), createWater(shared), createProps(shared), createBeams(), createLens(renderer, scene, camera)];
  beams.u.uTint.value = new Color('#ffdf9e');
  const things = new Group();
  scene.add(water.mesh, things, props.boats, beams.air, beams.sea);

  const controls = new MapControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.09, minDistance: 9, maxDistance: 700, maxPolarAngle: 1.32, zoomToCursor: true, rotateSpeed: 0.6, keyPanSpeed: 22 });

  let [w, h, view, lamps, middle, radius, clock, flight, sky] = [1, 1, null, [], [0, 0], 4, 0, null, skyAt(12)];

  function show(next, births = new Map()) {
    view = next;
    for (const [n, at] of births) births.set(n, clock + at);
    lamps = lampsOf(view);
    field.draw(view.tiles, lamps);
    things.clear();
    if (view.tiles.length) { things.add(land.build(view, births)); props.build(view, births, things); }
    const places = view.tiles.map((t) => spot(t.q, t.r));
    const [xs, zs] = [places.map((p) => p[0]), places.map((p) => p[1])];
    middle = places.length ? [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2] : [0, 0];
    radius = Math.max(4.5, ...places.map(([x, z]) => Math.hypot(x - middle[0], z - middle[1]) + 1.6));
    shared.uSweep.value.set(middle[0], middle[1], radius);
    light();
  }
  function light() {
    const reach = Math.min(radius + 8, 110);
    sun.position.copy(sky.sun).multiplyScalar(reach * 2.4).add(sun.target.position.set(middle[0], 0, middle[1]));
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: reach * 5 });
    sun.shadow.camera.updateProjectionMatrix();
  }
  function setHour(hour) {
    sky = skyAt(hour);
    sun.color.copy(sky.color); sun.intensity = sky.strength;
    fill.color.copy(sky.above); fill.groundColor.copy(sky.below); fill.intensity = sky.fill;
    water.u.uShallow.value.copy(sky.shallow); water.u.uDeep.value.copy(sky.deep);
    scene.background.copy(sky.distance); scene.fog.color.copy(sky.distance);
    scene.environmentIntensity = 0.9 - 0.74 * sky.night;
    shared.uNight.value = sky.night;
    water.u.uGlint.value = 1 - 0.45 * sky.night;
    lens.uniforms.glow.value = 0.35 + 0.35 * sky.night;
    light();
  }
  function setFlat(k) { shared.uFlat.value = k; lens.uniforms.flatness.value = k; }

  // --- the camera ---
  const probe = new Vector3();
  let shift = [0, 0]; // pixels between the middle of the screen and what the camera looks at
  const stand = (c) => [c.x + Math.sin(c.turn) * Math.sin(c.tilt) * c.far, Math.cos(c.tilt) * c.far, c.z + Math.cos(c.turn) * Math.sin(c.tilt) * c.far];
  const place = (c) => {
    controls.target.set(c.x, 0, c.z);
    camera.position.set(...stand(c));
    shift = [c.ox ?? 0, c.oy ?? 0];
    camera.setViewOffset(w, h, -shift[0], -shift[1], w, h);
    camera.lookAt(controls.target);
  };
  function stance() {
    const d = camera.position.clone().sub(controls.target);
    const far = d.length();
    return { x: controls.target.x, z: controls.target.z, far, tilt: Math.max(0.0005, Math.acos(Math.min(1, d.y / far))), turn: Math.atan2(d.x, d.z), ox: shift[0], oy: shift[1] };
  }
  const eye = new PerspectiveCamera(LENS, 1, 1, 1400);
  /** Where to stand to see a circle of ground, or the points given with it, inside the free part of the screen. clear: { left, right, top, bottom } in pixels. */
  function aim(circle, clear = {}, { tilt = HOME.tilt, turn = HOME.turn } = {}) {
    const { left = 0, right = 0, top = 0, bottom = 0 } = clear;
    const [fw, fh] = [Math.max(120, w - left - right), Math.max(100, h - top - bottom)];
    const to = { x: circle.x, z: circle.z, tilt, turn, far: h / (2 * HALF * Math.min(fw / 2 / circle.r, fh / 2 / (circle.r * (Math.cos(tilt) * 0.85 + 0.24)))), ox: (left - right) / 2, oy: (top - bottom) / 2 };
    if (!circle.points) return { ...to, oy: to.oy + ((circle.y ?? 0) * Math.sin(tilt) * h) / (2 * to.far * HALF) }; // y is how high the thing looked at stands
    eye.aspect = w / h;
    eye.updateProjectionMatrix();
    for (let i = 0; i < 6; i++) { // closer or further until the land itself just fits
      eye.position.set(...stand(to));
      eye.lookAt(to.x, 0, to.z);
      eye.updateMatrixWorld();
      const box = [1e9, -1e9, 1e9, -1e9];
      for (const p of circle.points) { probe.set(...p).project(eye); const [x, y] = [probe.x * 0.5 * w, -probe.y * 0.5 * h]; box[0] = Math.min(box[0], x); box[1] = Math.max(box[1], x); box[2] = Math.min(box[2], y); box[3] = Math.max(box[3], y); }
      to.far = Math.min(700, Math.max(34, to.far / Math.min(fw / (box[1] - box[0]), fh / (box[3] - box[2]))));
      to.ox = (left - right) / 2 - (box[0] + box[1]) / 2;
      to.oy = (top - bottom) / 2 - (box[2] + box[3]) / 2;
    }
    return to;
  }
  function fly(to, seconds = 1.7) {
    if (seconds <= 0) { place(to); flight = null; return Promise.resolve(); }
    const from = stance();
    [to.ox, to.oy] = [to.ox ?? 0, to.oy ?? 0];
    from.turn = to.turn + Math.atan2(Math.sin(from.turn - to.turn), Math.cos(from.turn - to.turn));
    return new Promise((done) => { flight?.done(); flight = { from, to, t: 0, seconds, done }; });
  }
  controls.addEventListener('start', () => { flight?.done(); flight = null; });
  function zoom(by) { const c = stance(); fly({ ...c, far: Math.min(700, Math.max(9, c.far * by)) }, 0.35); }

  function resize(width, height, ratio) {
    [w, h] = [width, height];
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    lens.resize(w * ratio, h * ratio);
    lens.uniforms.blur.value = Math.min(w, h) * ratio * 0.0095;
    camera.aspect = w / h;
    camera.setViewOffset(w, h, -shift[0], -shift[1], w, h);
  }
  function tick(dt, still) {
    clock += dt;
    if (flight) {
      flight.t = Math.min(1, flight.t + dt / flight.seconds);
      const k = smooth(flight.t);
      const { from, to } = flight;
      const mix = (n) => from[n] + (to[n] - from[n]) * k;
      place({ x: mix('x'), z: mix('z'), far: Math.exp(Math.log(from.far) + (Math.log(to.far) - Math.log(from.far)) * k), tilt: mix('tilt'), turn: mix('turn'), ox: mix('ox'), oy: mix('oy') });
      if (flight.t >= 1) { const { done } = flight; flight = null; done(); }
    } else if (controls.enabled) {
      controls.update();
      const t = controls.target;
      const out = Math.hypot(t.x - middle[0], t.z - middle[1]) - radius - 12;
      if (out > 0) { const back = Math.min(1, dt * 5); const [dx, dz] = [((middle[0] - t.x) * out * back) / (out + radius + 12), ((middle[1] - t.z) * out * back) / (out + radius + 12)]; t.x += dx; t.z += dz; camera.position.x += dx; camera.position.z += dz; }
    }
    const far = camera.position.distanceTo(controls.target);
    camera.near = Math.max(0.5, far * 0.08);
    camera.far = far * 5 + 300;
    camera.updateProjectionMatrix();
    scene.fog.near = far * 1.5 + 20;
    scene.fog.far = far * 3.6 + 160;
    const flat = shared.uFlat.value;
    shared.uNow.value = clock;
    if (!still) shared.uTime.value += dt;
    lens.uniforms.time.value = still ? 0 : clock % 7;
    lens.uniforms.focus.value = far;
    lens.uniforms.shade.value = 1 - flat;
    beams.turn(lamps, shared.uTime.value, Math.max(0, 1 - flat * 2.5) * Math.min(1, 0.25 + sky.night));
    beams.u.uPower.value = (0.06 + 0.94 * sky.night) * (1 - flat);
    props.sail(shared.uTime.value, radius, middle, flat);
    lens.render();
  }

  const [ray, ground, at, hit] = [new Raycaster(), new Plane(new Vector3(0, 1, 0), 0), new Vector2(), new Vector3()];
  /** The tile under a point of the screen: the first one its line of sight enters, highest ground first. */
  function pick(px, py) {
    if (!view?.tiles.length) return null;
    ray.setFromCamera(at.set((px / w) * 2 - 1, 1 - (py / h) * 2), camera);
    for (let y = 3.6; y >= 0; y -= 0.12) {
      ground.constant = -y;
      if (!ray.ray.intersectPlane(ground, hit)) return null;
      const t = view.at.get(key(...under(hit.x, hit.z)));
      if (t && t.high >= y - 0.06) return t;
    }
    return null;
  }
  function mark(tile) { const [x, z] = tile ? spot(tile.q, tile.r) : [0, 0]; shared.uPick.value.set(x, z, tile ? 1 : 0); }
  function toScreen(x, y, z) { probe.set(x, y, z).project(camera); return probe.z < 1 ? [(probe.x * 0.5 + 0.5) * w, (0.5 - probe.y * 0.5) * h] : null; }
  return {
    controls, show, setHour, setFlat, resize, tick, pick, mark, toScreen, aim, fly, stance, zoom,
    get circle() { return { x: middle[0], z: middle[1], r: radius }; }, get flying() { return Boolean(flight); },
    /** The height above the ground at which one unit of land is this many pixels wide, seen from straight above. */
    heightFor: (scale) => h / (2 * scale * HALF), get scale() { return h / (2 * camera.position.distanceTo(controls.target) * HALF); },
    renderer, lens,
  };
}
