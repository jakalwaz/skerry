// The turning light of each lighthouse: a beam in the air and the bright path it draws on the sea.
import { AdditiveBlending, BufferAttribute, BufferGeometry, ConeGeometry, DoubleSide, InstancedMesh, Matrix4, Quaternion, ShaderMaterial, Vector3 } from 'three';

const REACH = [0, 0, 5, 9, 14, 20, 27];
const MOST = 60;
const LOOK = /* glsl */`varying vec2 vWay; varying float vRim; uniform float uPower; uniform vec3 uTint;`;

export function createBeams() {
  const u = { uPower: { value: 1 }, uTint: { value: null } };
  const cone = new ConeGeometry(1, 1, 20, 1, true).rotateZ(Math.PI / 2).translate(0.5, 0, 0); // narrow end at the lamp, pointing along x
  const wedge = new BufferGeometry();
  wedge.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, -1, 1, 0, 1]), 3));
  wedge.setAttribute('normal', new BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0]), 3));
  const make = (geometry, fade) => {
    const mesh = new InstancedMesh(geometry, new ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
      vertexShader: `${LOOK} void main() { vWay = vec2(position.x, position.z / max(position.x, .001)); vec4 at = modelViewMatrix * instanceMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * (normal / vec3(1., 1., 1.))); vRim = abs(dot(n, normalize(at.xyz))); gl_Position = projectionMatrix * at; }`,
      fragmentShader: `${LOOK} void main() { ${fade} gl_FragColor = vec4(uTint * a * uPower, 1.); }`,
    }), MOST * 2);
    mesh.frustumCulled = false;
    mesh.renderOrder = 4;
    mesh.count = 0;
    return mesh;
  };
  const air = make(cone, 'float a = pow(max(0., 1. - vWay.x), 1.6) * smoothstep(0., .75, vRim) * .42 + pow(max(0., 1. - vWay.x * 9.), 2.) * .5;');
  const sea = make(wedge, 'float a = pow(max(0., 1. - vWay.x), 1.3) * smoothstep(.0, .1, vWay.x) * pow(max(0., 1. - abs(vWay.y)), 1.4) * .3;');
  const [m, q, p, s, up] = [new Matrix4(), new Quaternion(), new Vector3(), new Vector3(), new Vector3(0, 1, 0)];
  function turn(lamps, time, show) {
    let n = 0;
    lamps.slice(0, MOST).forEach((l, i) => {
      const reach = REACH[l.level] * show;
      for (let side = 0; side < (l.level > 3 ? 2 : 1); side++) {
        const a = time * (0.22 + (i % 3) * 0.035) * (i % 2 ? 1 : -1) + i * 2.1 + side * Math.PI;
        q.setFromAxisAngle(up, a);
        const wide = 0.055 + l.level * 0.006;
        air.setMatrixAt(n, m.compose(p.set(l.x, l.y + 0.08, l.z), q, s.set(Math.max(reach, 0.001), Math.max(reach * wide, 0.001), Math.max(reach * wide, 0.001))));
        sea.setMatrixAt(n, m.compose(p.set(l.x, 0.07, l.z), q, s.set(Math.max(reach * 1.15, 0.001), 1, Math.max(reach * 0.19, 0.001))));
        n++;
      }
    });
    for (const mesh of [air, sea]) { mesh.count = n; mesh.instanceMatrix.needsUpdate = true; }
  }
  return { air, sea, u, turn };
}
