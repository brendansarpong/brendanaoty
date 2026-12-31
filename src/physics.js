export let WIDTH = 390;
export let FLOOR = 772;
export let SIZE = 92;
export let HALF = SIZE / 2;

const GRAVITY = 1900;
const BOUNCE = 0.42;
const STILL = { x: 0, y: 0, vx: 0, vy: 0, w: 0, im: 0, ii: 0 };
let spin = 6 / (SIZE * SIZE);

export function measure(width, floor, size) {
  WIDTH = width;
  FLOOR = floor;
  SIZE = size;
  HALF = size / 2;
  spin = 6 / (size * size);
}

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function corners(b) {
  const c = Math.cos(b.a) * HALF, s = Math.sin(b.a) * HALF;
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [b.x + i * c - j * s, b.y + i * s + j * c]);
}

function inside([px, py], b) {
  const dx = px - b.x, dy = py - b.y, c = Math.cos(b.a), s = Math.sin(b.a);
  return Math.abs(dx * c + dy * s) <= HALF + 0.5 && Math.abs(dy * c - dx * s) <= HALF + 0.5;
}

function touching(A, B) {
  if (Math.hypot(B.x - A.x, B.y - A.y) > SIZE * 1.42) return null;
  const va = corners(A), vb = corners(B);
  let depth = Infinity, nx = 0, ny = 0;
  for (const angle of [A.a, A.a + Math.PI / 2, B.a, B.a + Math.PI / 2]) {
    const x = Math.cos(angle), y = Math.sin(angle);
    const pa = va.map(p => p[0] * x + p[1] * y), pb = vb.map(p => p[0] * x + p[1] * y);
    const overlap = Math.min(Math.max(...pa), Math.max(...pb)) - Math.max(Math.min(...pa), Math.min(...pb));
    if (overlap <= 0) return null;
    if (overlap < depth) {
      const side = (B.x - A.x) * x + (B.y - A.y) * y < 0 ? -1 : 1;
      depth = overlap;
      nx = x * side;
      ny = y * side;
    }
  }
  const points = vb.filter(p => inside(p, A)).concat(va.filter(p => inside(p, B)));
  if (!points.length) points.push([(A.x + B.x) / 2, (A.y + B.y) / 2]);
  return { nx, ny, depth, points };
}

function contact(A, B, [px, py], nx, ny) {
  const ax = px - A.x, ay = py - A.y, bx = px - B.x, by = py - B.y, tx = -ny, ty = nx;
  const weight = (x, y) => {
    const ca = ax * y - ay * x, cb = bx * y - by * x;
    return A.im + B.im + A.ii * ca * ca + B.ii * cb * cb;
  };
  const along = (x, y) => (B.vx - B.w * by - A.vx + A.w * ay) * x + (B.vy + B.w * bx - A.vy - A.w * ax) * y;
  const push = (x, y, j) => {
    A.vx -= x * j * A.im; A.vy -= y * j * A.im; A.w -= (ax * y - ay * x) * j * A.ii;
    B.vx += x * j * B.im; B.vy += y * j * B.im; B.w += (bx * y - by * x) * j * B.ii;
  };
  const speed = along(nx, ny), target = speed < -90 ? -BOUNCE * speed : 0;
  const kn = weight(nx, ny), kt = weight(tx, ty);
  let pressed = 0, dragged = 0;
  return () => {
    const next = Math.max(pressed + (target - along(nx, ny)) / kn, 0);
    push(nx, ny, next - pressed);
    pressed = next;
    const slide = clamp(dragged - along(tx, ty) / kt, -0.4 * pressed, 0.4 * pressed);
    push(tx, ty, slide - dragged);
    dragged = slide;
  };
}

export function step(bodies, held, dt) {
  bodies.forEach((b, i) => {
    const grabbed = held && held.i === i;
    b.im = grabbed ? 0 : 1;
    b.ii = grabbed ? 0 : spin;
    if (grabbed) {
      b.vx = clamp((held.tx - b.x) * 30, -2200, 2200);
      b.vy = clamp((held.ty - b.y) * 30, -2200, 2200);
      b.w *= 0.9;
    } else {
      b.vy += GRAVITY * dt;
      b.vx *= 0.999;
      b.w *= 0.998;
    }
  });
  const pairs = [];
  for (let i = 0; i < bodies.length; i++) {
    for (let k = i + 1; k < bodies.length; k++) {
      const c = touching(bodies[i], bodies[k]);
      if (c) pairs.push([bodies[i], bodies[k], c]);
    }
  }
  const solve = [];
  for (const [A, B, c] of pairs) c.points.forEach(p => solve.push(contact(A, B, p, c.nx, c.ny)));
  for (const b of bodies) {
    if (!b.im) continue;
    for (const p of corners(b)) {
      if (p[1] > FLOOR - 0.6) solve.push(contact(STILL, b, p, 0, -1));
      if (p[0] < 0.6) solve.push(contact(STILL, b, p, 1, 0));
      if (p[0] > WIDTH - 0.6) solve.push(contact(STILL, b, p, -1, 0));
      if (b.entered && p[1] < 0.6) solve.push(contact(STILL, b, p, 0, 1));
    }
  }
  for (let round = 0; round < 10; round++) solve.forEach(run => run());
  for (const [A, B, c] of pairs) {
    const total = A.im + B.im;
    if (!total) continue;
    const fix = Math.max(c.depth - 0.3, 0) * 0.7 / total;
    A.x -= c.nx * fix * A.im; A.y -= c.ny * fix * A.im;
    B.x += c.nx * fix * B.im; B.y += c.ny * fix * B.im;
  }
  for (const b of bodies) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.a += b.w * dt;
    const points = corners(b);
    const top = Math.min(...points.map(p => p[1]));
    b.y -= Math.max(0, Math.max(...points.map(p => p[1])) - FLOOR);
    if (b.entered) b.y += Math.max(0, -top);
    else b.entered = top >= 0;
    b.x += Math.max(0, -Math.min(...points.map(p => p[0])));
    b.x -= Math.max(0, Math.max(...points.map(p => p[0])) - WIDTH);
  }
}

export const drop = () => Array.from({ length: 7 }, (_, i) => ({ x: (WIDTH / 7) * ((i * 3) % 7 + 0.5), y: -70 - i * 140, a: (i * 1.3) % 3 - 1.5, vx: (i % 2 ? -1 : 1) * 60, vy: 0, w: (i % 2 ? 1 : -1) * 2.5 }));
export const place = b => `translate(${b.x - HALF}px, ${b.y - HALF}px) rotate(${b.a}rad)`;
