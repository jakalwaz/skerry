// Runs the island and the chart as one picture: draws, resizes, moves between them, and keeps to a speed the computer can hold.
import { createWorld } from '../scene/world.js';
import { createLabels } from '../scene/labels.js';
import { LAMP_AT } from '../scene/shapes.js';
import { LIGHTS } from '../scene/sky.js';
import { spot } from '../core/hex.js';
import { createChart } from './chart.js';
import { $, calm } from './dom.js';

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

export function createStage({ onTopic, clear }) {
  const canvas = $('sea');
  const box = $('chart');
  const chart = createChart(box, { onOpen: onTopic });
  let world = null;
  try { world = createWorld(canvas); } catch { canvas.hidden = true; }
  const labels = createLabels($('labels'), onTopic);
  let [view, shown, awake, busy, circle] = [null, 'island', 0, 0, { x: 0, z: 0, r: 5 }];
  let [w, h, last] = [1, 1, performance.now()];
  const wake = (ms = 1500) => { awake = Math.max(awake, performance.now() + ms); };

  const steps = [1.75, 1.25, 1, 0.8];
  let [step, slow, frames] = [0, 0, 0];
  function resize() {
    [w, h] = [innerWidth, innerHeight];
    world?.resize(w, h, Math.min(devicePixelRatio, steps[step]));
    chart.resize(w, h);
    wake();
  }
  /** Drops detail when most of a second's frames come too late. */
  function pace(ms) {
    if (ms > 200) return;
    frames++;
    if (ms > 25) slow++;
    if (frames < 60) return;
    if (slow > 36 && step < steps.length - 1) { step++; if (step > 1) world.lens.fine = false; resize(); }
    [slow, frames] = [0, 0];
  }
  function loop(now) {
    requestAnimationFrame(loop);
    const ms = now - last;
    last = now;
    const still = calm();
    if ((shown === 'chart' && !busy) || (still && now > awake && !world.flying)) return;
    if (!still && !busy) pace(ms);
    world.tick(Math.min(0.05, ms / 1000), still);
    if (view) labels.place(world.toScreen, w, h, { small: view.topics.length > 14 || (w < 700 && view.topics.length > 3) || h < 480, dense: view.topics.length > 5 && world.scale < 17 }, still ? 1 : Math.min(1, ms * 0.009), w < 760 && h > 480 ? 92 : h < 480 ? 46 : 60);
  }

  function show(next, births = new Map()) {
    view = next;
    const pts = view.tiles.map((t) => spot(t.q, t.r));
    const mid = (k) => (pts.length ? (Math.min(...pts.map((p) => p[k])) + Math.max(...pts.map((p) => p[k]))) / 2 : 0);
    const [x, z] = [mid(0), mid(1)];
    circle = { x, z, r: Math.max(5, ...pts.map((p) => Math.hypot(p[0] - x, p[1] - z) + 1.6)), points: view.tiles.flatMap((t, i) => (t.inland > 1 ? [] : [[pts[i][0], t.high + (t.kind === 'rock' ? 3 : 0), pts[i][1] - 1], [pts[i][0] - 1, 0, pts[i][1] + 1], [pts[i][0] + 1, 0, pts[i][1] + 1]])) };
    world?.show(view, calm() ? new Map() : births);
    labels.build(view, (t) => { const [a, b] = spot(t.anchor.q, t.anchor.r); return [a, t.anchor.high + LAMP_AT[t.level] + 0.35, b]; });
    if (shown === 'chart' || !world) chart.draw(view);
    wake(4000);
  }
  function setLight(mode) {
    const d = new Date();
    world?.setHour(mode === 'clock' ? d.getHours() + d.getMinutes() / 60 : LIGHTS[mode]);
    wake();
  }
  const pace2 = (seconds) => (calm() ? 0 : seconds);
  /** Goes to a circle of ground, or to the whole island. */
  function go(to = circle, seconds = 1.7, look = w < 760 && h > 480 ? { tilt: 0.74 } : {}) {
    wake();
    if (shown === 'chart' || !world) { chart.setFrame(chart.fit(to, clear())); return Promise.resolve(); }
    return world.fly(world.aim(to, clear(), look), pace2(seconds));
  }
  const goTile = (tile, r = 7, seconds = 1.6) => { const [x, z] = spot(tile.q, tile.r); return go({ x, z, r, y: tile.high + 1 }, seconds, { tilt: 1.02 }); };

  function flatten(from, to, seconds) {
    if (seconds <= 0) { world.setFlat(to); return Promise.resolve(); }
    return new Promise((done) => {
      const start = performance.now();
      const run = (now) => { const t = Math.min(1, Math.max(0, (now - start) / 1000 / seconds)); world.setFlat(from + (to - from) * t * t * (3 - 2 * t)); if (t < 1) requestAnimationFrame(run); else done(); };
      requestAnimationFrame(run);
    });
  }
  /** The camera climbs until it looks straight down, the land sinks into flat colour, and the chart is lettered over it. And back. */
  async function turnTo(which) {
    if (which === shown || busy || !world) return;
    busy++;
    shown = which;
    document.body.classList.toggle('charted', which === 'chart');
    world.controls.enabled = false;
    wake(5000);
    if (which === 'chart') {
      chart.draw(view);
      const frame = chart.fit(circle, clear());
      const climb = world.fly({ x: frame.x, z: frame.z, far: world.heightFor(frame.scale), tilt: 0.0005, turn: 0 }, pace2(1.9));
      await wait(pace2(600));
      await Promise.all([climb, flatten(0, 1, pace2(1.3))]);
      chart.setFrame(frame);
      box.hidden = false;
      await wait(20);
      box.classList.add('on');
      await wait(pace2(700));
    } else {
      const f = chart.frame;
      await world.fly({ x: f.x, z: f.z, far: world.heightFor(f.scale), tilt: 0.0005, turn: 0 }, 0);
      box.classList.remove('on');
      await wait(pace2(260));
      const dive = world.fly(world.aim(circle, clear(), w < 760 && h > 480 ? { tilt: 0.74 } : {}), pace2(2));
      await Promise.all([dive, flatten(1, 0, pace2(1.3))]);
      box.hidden = true;
      world.controls.enabled = true;
    }
    busy--;
    wake();
  }

  addEventListener('resize', resize);
  if (world) {
    world.controls.addEventListener('change', () => wake());
    canvas.addEventListener('pointermove', () => wake());
    resize();
    requestAnimationFrame(loop);
  } else { shown = 'chart'; document.body.classList.add('charted', 'flat'); box.hidden = false; box.classList.add('on'); resize(); }
  return {
    show, setLight, go, goTile, turnTo, chart, canvas,
    pick: (x, y) => world?.pick(x, y) ?? null, mark: (t) => { world?.mark(t); wake(); },
    zoom: (by) => { if (shown === 'chart') chart.zoom(1 / by); else world.zoom(by); wake(); },
    get which() { return shown; }, get solid() { return Boolean(world); }, get busy() { return busy > 0; },
  };
}
