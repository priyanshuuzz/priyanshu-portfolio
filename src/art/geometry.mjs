import { Vector3 as V, Euler } from "three";

const { sin, cos, PI, pow, max } = Math;
const TAU = PI * 2;
const path = (u, kind) => {
  if (kind === 1) {
    const r = 2 + 0.55 * cos(5 * u);
    return new V(r * cos(u), r * sin(u), 1.1 * sin(5 * u));
  }
  if (kind === 2) return new V(2.5 * cos(u), 1.15 * sin(2 * u), sin(3 * u));
  return new V(sin(u) + 2 * sin(2 * u), cos(u) - 2 * cos(2 * u), -1.24 * sin(3 * u));
};

// One deterministic point surface for both the HTML poster and the live WebGL scene.
export function sculpture(kind = 0) {
  let seed = 137;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const samples = kind === 0 ? 1140 : 900;
  const threads = 128;
  const count = samples * threads;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const tilt = [new Euler(-.33, .31, -.46), new Euler(.62, -.1, -.35), new Euler(.25, .1, .45)][kind];
  const light = new V(-.55, .77, .35).normalize();
  const n = new V(), p = new V();
  for (let i = 0; i < samples; i++) {
    const u = TAU * i / samples;
    const center = path(u, kind).applyEuler(tilt);
    const tangent = path(u + 0.0001, kind).applyEuler(tilt).sub(center).normalize();
    const right = new V().crossVectors(tangent, new V(0,0,1)).normalize();
    const up = new V().crossVectors(right, tangent);
    for (let j = 0; j < threads; j++) {
      const idx = i * threads + j;
      const v = TAU * j / threads;
      const layer = sin(v * 6 + 3 * u + .8 * sin(6 * u)) * .5 + .5;
      const a = v + 2 * u + .42 * sin(u * 3);
      const dust = random() < .075;
      const spread = dust ? pow(random(), 3) * 1.05 : (random() - .5) * .009;
      const width = (.79 + .12 * sin(3 * u + .6) + .112 * sin(3 * a + 2 * u) + .055 * layer);
      n.copy(right).multiplyScalar(cos(a)).addScaledVector(up, sin(a));
      p.copy(center).addScaledVector(n, width + spread);
      const z = p.z;
      const scale = [0.244, 0.264, 0.27][kind] * (1 + .053 * z);
      p.multiplyScalar(scale);
      p.toArray(positions, idx * 3);

      const lit = max(0,n.dot(light));
      const rim = pow(1 - Math.abs(n.z), 3);
      const gleam = pow(lit, 6) * .8 + rim * .47 + pow(layer, 7) * .34;
      const depth = max(.15, .65 + z * .26);
      const value = (.33 + .67 * layer) * (dust ? random() * .7 : .65 + random() * .55) * depth;
      const c = idx * 3;
      colors[c] = (.025 + .25 * gleam) * value;
      colors[c+1] = (.79 + .48 * gleam) * value;
      colors[c+2] = (.96 + .54 * gleam) * value;
      sizes[idx] = (dust ? random() * 2.3 + .6 : 1.45 + random() * .7);
    }
  }
  return { positions, colors, sizes };
}
