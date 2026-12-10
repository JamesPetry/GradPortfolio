/*
  Live figure for Congestion Intelligence.
  A simplified, illustrative model of the tool's logic: a street graph carries
  trips routed by travel time; each street slows as its load approaches
  capacity (a BPR-style curve), so congestion forms where demand concentrates.
  Adding capacity to a street re-weights routing and the network re-settles.
*/

export type Node = { x: number; y: number; adj: { to: number; e: number }[] };
export type Edge = {
  a: number;
  b: number;
  len: number;
  cap: number;
  baseCap: number;
  load: number;
  flow: number; // smoothed load, for drawing
  plan: number; // trips whose remaining route uses this street
  art: boolean;
  up: boolean;
  bridge: boolean;
};
export type Car = { path: number[]; dirs: number[]; i: number; s: number; t0: number; free: number; dest: number };
export type Pulse = { x: number; y: number; t: number };
export type World = {
  W: number;
  H: number;
  nodes: Node[];
  edges: Edge[];
  hubs: number[];
  zones: number[][];
  river: { x: number; y: number }[];
  links: { a: number; b: number }[]; // crossings that could be built
  cars: Car[];
  pulses: Pulse[];
  cost: number[];
  time: number;
  lastCost: number;
  spd: number; // network speed as a share of free flow, smoothed
  baseline: number | null;
  rate: number; // trips per second
  fixes: number;
  owed: number;
  rnd: () => number;
};

export const V0 = 95;
export const BLUE = '#3E63DD';

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Speed falls with load, but never so fast that an overloaded street carries
// fewer cars per second than a busy one, so jams clear instead of locking.
const slow = (x: number) => 1 + 1.4 * x * Math.sqrt(x) / (1 + 0.35 * Math.sqrt(x));
const speed = (e: Edge) => V0 / slow(e.load / e.cap);

export type WorldOptions = { W?: number; H?: number; seed?: number; sp?: number; rate?: number };

export function makeWorld(phone: boolean, opt: WorldOptions = {}): World {
  const W = opt.W ?? (phone ? 800 : 1600);
  const H = opt.H ?? (phone ? 1040 : 760);
  const rnd = mulberry32(opt.seed ?? (phone ? 11 : 7));
  const pad = 30;
  const sp = opt.sp ?? (phone ? 92 : 84);
  const C = Math.round((W - 2 * pad) / sp) + 1;
  const R = Math.round((H - 2 * pad) / sp) + 1;
  const sx = (W - 2 * pad) / (C - 1);
  const sy = (H - 2 * pad) / (R - 1);
  const id = (r: number, c: number) => r * C + c;

  // A river splits the network; only a few bridges cross it.
  const ry = (x: number) => H * 0.5 + Math.sin((x / W) * Math.PI * 1.8 + 0.5) * H * 0.07;
  const side = (n: Node) => Math.sign(n.y - ry(n.x)) || 1;
  const clear = sy * 0.34;

  const nodes: Node[] = [];
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      const border = r === 0 || c === 0 || r === R - 1 || c === C - 1;
      const j = border ? 0 : 0.34;
      const x = pad + c * sx + (rnd() - 0.5) * sx * j;
      let y = pad + r * sy + (rnd() - 0.5) * sy * j;
      const d = y - ry(x);
      if (Math.abs(d) < clear) y = ry(x) + (d < 0 ? -clear : clear);
      nodes.push({ x, y, adj: [] });
    }

  type Cand = { a: number; b: number; art: boolean; drop: boolean; v: boolean };
  const all: Cand[] = [];
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (c < C - 1) all.push({ a: id(r, c), b: id(r, c + 1), art: false, drop: rnd() < 0.12, v: false });
      if (r < R - 1) all.push({ a: id(r, c), b: id(r + 1, c), art: false, drop: rnd() < 0.12, v: true });
      if (r < R - 1 && c < C - 1 && rnd() < 0.09) {
        const flip = rnd() < 0.5;
        all.push({ a: id(r, flip ? c + 1 : c), b: id(r + 1, flip ? c : c + 1), art: false, drop: false, v: false });
      }
    }
  const crosses = (k: Cand) => side(nodes[k.a]) !== side(nodes[k.b]);
  const land = all.filter((k) => !crosses(k));
  const spans = all.filter((k) => crosses(k) && k.v).sort((p, q) => nodes[p.a].x - nodes[q.a].x);

  const at = (f: number) => spans.reduce((b, k) => (Math.abs(nodes[k.a].x - f * W) < Math.abs(nodes[b.a].x - f * W) ? k : b));
  const bridges = [at(0.14), at(0.5), at(0.85)];
  const links = spans.filter((k) => !bridges.includes(k)).map(({ a, b }) => ({ a, b }));
  const mid = bridges[1];
  const ac = Math.round((nodes[mid.a].x - pad) / sx);
  land.forEach((k) => {
    if (k.v && k.a % C === ac && k.b % C === ac) {
      k.art = true;
      k.drop = false;
    }
  });

  // Keep each bank connected: dropped streets come back where they join parts.
  const parent = nodes.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const keep: Cand[] = [...land.filter((k) => !k.drop), ...bridges.map((k) => ({ ...k, art: k === mid }))];
  keep.forEach((k) => (parent[find(k.a)] = find(k.b)));
  land
    .filter((k) => k.drop)
    .forEach((k) => {
      if (find(k.a) !== find(k.b)) {
        parent[find(k.a)] = find(k.b);
        keep.push(k);
      }
    });

  const bridgeSet = new Set(bridges.map((k) => `${k.a}-${k.b}`));
  const edges: Edge[] = keep.map((k) => {
    const A = nodes[k.a];
    const B = nodes[k.b];
    const len = Math.hypot(A.x - B.x, A.y - B.y);
    const bridge = bridgeSet.has(`${k.a}-${k.b}`);
    const cap = (len / sp) * (k.art ? 12 : 5.5) * (bridge ? 1.4 : 1);
    return { a: k.a, b: k.b, len, cap, baseCap: cap, load: 0, flow: 0, plan: 0, art: k.art, up: false, bridge };
  });
  edges.forEach((e, i) => {
    nodes[e.a].adj.push({ to: e.b, e: i });
    nodes[e.b].adj.push({ to: e.a, e: i });
  });

  const near = (fx: number, fy: number) => {
    let best = 0;
    let bd = Infinity;
    nodes.forEach((n, i) => {
      const d = Math.hypot(n.x - fx * W, n.y - fy * H);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  };
  const hubs = phone
    ? [near(0.62, 0.2), near(0.25, 0.8), near(0.76, 0.84)]
    : [near(0.64, 0.2), near(0.2, 0.8), near(0.82, 0.8)];
  const zones = hubs.map((h) =>
    nodes.map((n, i) => i).filter((i) => side(nodes[i]) === side(nodes[h]) && Math.hypot(nodes[i].x - nodes[h].x, nodes[i].y - nodes[h].y) < sp * 1.7),
  );
  const river: { x: number; y: number }[] = [];
  for (let x = -20; x <= W + 20; x += 20) river.push({ x, y: ry(x) });

  return {
    W,
    H,
    nodes,
    edges,
    hubs,
    zones,
    river,
    links,
    cars: [],
    pulses: [],
    cost: edges.map(() => 0),
    time: 0,
    lastCost: -1,
    spd: 0,
    baseline: null,
    rate: opt.rate ?? (phone ? 23 : 22),
    owed: 0,
    fixes: 0,
    rnd,
  };
}

// Build a new crossing where none was.
export function build(w: World, li: number) {
  const { a, b } = w.links[li];
  const A = w.nodes[a];
  const B = w.nodes[b];
  const len = Math.hypot(A.x - B.x, A.y - B.y);
  const cap = (len / 84) * 5.5 * 2.4;
  if (w.baseline === null) w.baseline = w.spd;
  w.fixes++;
  const i = w.edges.push({ a, b, len, cap, baseCap: cap, load: 0, flow: 0, plan: 0, art: false, up: true, bridge: true }) - 1;
  A.adj.push({ to: b, e: i });
  B.adj.push({ to: a, e: i });
  w.cost.push(0);
  w.links.splice(li, 1);
  w.pulses.push({ x: (A.x + B.x) / 2, y: (A.y + B.y) / 2, t: 0 });
  refreshCost(w);
}

export function refreshCost(w: World) {
  w.edges.forEach((e, i) => {
    // Route on what is coming, not only what is there, so drivers don't all pick
    // the same clear-looking bridge.
    w.cost[i] = (e.len / V0) * slow(Math.max(e.load, 0.45 * e.plan) / e.cap);
  });
}

// Dijkstra over the street graph with a small binary heap.
function route(w: World, from: number, to: number): number[] | null {
  const n = w.nodes.length;
  const dist = new Float64Array(n).fill(Infinity);
  const via = new Int32Array(n).fill(-1);
  const heap: [number, number][] = [[0, from]];
  dist[from] = 0;
  const push = (item: [number, number]) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  while (heap.length) {
    const [d, u] = pop();
    if (u === to) break;
    if (d > dist[u]) continue;
    for (const { to: v, e } of w.nodes[u].adj) {
      // Drivers misjudge a little, so a newly freed street doesn't take everyone at once.
      const nd = d + w.cost[e] * (0.8 + 0.4 * w.rnd());
      if (nd < dist[v]) {
        dist[v] = nd;
        via[v] = e;
        push([nd, v]);
      }
    }
  }
  if (via[to] < 0) return null;
  const path: number[] = [];
  let u = to;
  while (u !== from) {
    const e = via[u];
    path.push(e);
    const E = w.edges[e];
    u = E.a === u ? E.b : E.a;
  }
  return path.reverse();
}

function trace(w: World, from: number, path: number[]) {
  const dirs: number[] = [];
  let u = from;
  let free = 0;
  for (const e of path) {
    const E = w.edges[e];
    dirs.push(E.a === u ? 1 : -1);
    free += E.len / V0;
    u = E.a === u ? E.b : E.a;
  }
  return { dirs, free };
}

function spawn(w: World) {
  const n = w.nodes.length;
  const pick = () => Math.floor(w.rnd() * n);
  const zone = () => {
    const z = w.zones[Math.floor(w.rnd() * w.zones.length)];
    return z[Math.floor(w.rnd() * z.length)];
  };
  let from = w.rnd() < 0.2 ? zone() : pick();
  let to = w.rnd() < 0.62 ? zone() : pick();
  if (w.rnd() < 0.5) [from, to] = [to, from];
  if (from === to) return;
  const path = route(w, from, to);
  if (!path || path.length < 3) return;
  const { dirs, free } = trace(w, from, path);
  w.edges[path[0]].load++;
  for (const e of path) w.edges[e].plan++;
  w.cars.push({ path, dirs, i: 0, s: 0, t0: w.time, free, dest: to });
}

export function step(w: World, dt: number) {
  w.time += dt;
  if (w.time - w.lastCost > 0.3) {
    refreshCost(w);
    w.lastCost = w.time;
  }
  w.owed += w.rate * dt;
  while (w.owed >= 1) {
    w.owed--;
    if (w.cars.length < w.rate * 40) spawn(w);
  }

  const k = 1 - Math.exp(-dt * 2.5);
  w.edges.forEach((e) => (e.flow += (e.load - e.flow) * k));

  for (let c = w.cars.length - 1; c >= 0; c--) {
    const car = w.cars[c];
    let e = w.edges[car.path[car.i]];
    car.s += speed(e) * dt;
    while (car.s >= e.len) {
      car.s -= e.len;
      e.load--;
      e.plan--;
      car.i++;
      if (car.i >= car.path.length) {
        w.cars.splice(c, 1);
        break;
      }
      // Drivers reconsider at junctions, so the network answers a change quickly.
      if (w.rnd() < 0.1) {
        const prev = w.edges[car.path[car.i - 1]];
        const u = car.dirs[car.i - 1] > 0 ? prev.b : prev.a;
        const next = route(w, u, car.dest);
        if (next && next.length) {
          for (let j = car.i; j < car.path.length; j++) w.edges[car.path[j]].plan--;
          for (const e of next) w.edges[e].plan++;
          const before = car.path.slice(0, car.i);
          car.path = before.concat(next);
          car.dirs = car.dirs.slice(0, car.i).concat(trace(w, u, next).dirs);
        }
      }
      e = w.edges[car.path[car.i]];
      e.load++;
    }
  }
  w.pulses = w.pulses.filter((p) => (p.t += dt) < 1.1);
  // Network speed, measured now: how fast the traffic on the network is moving
  // as a share of free flow, weighted by where the traffic is.
  let num = 0;
  let den = 0;
  for (const e of w.edges) {
    num += e.load / slow(e.load / e.cap);
    den += e.load;
  }
  const now = den ? num / den : 1;
  w.spd = w.spd ? w.spd + (now - w.spd) * (1 - Math.exp(-dt / 1.5)) : now;
}

// An intervention treats the corridor: the chosen street and any congested
// street meeting it, so the bottleneck doesn't simply move one block along.
export function upgrade(w: World, i: number) {
  const e = w.edges[i];
  if (e.up) return;
  if (w.baseline === null) w.baseline = w.spd;
  w.fixes++;
  const lift = (E: Edge) => {
    E.up = true;
    E.cap = E.baseCap * 3;
  };
  lift(e);
  for (const end of [e.a, e.b])
    for (const { e: j } of w.nodes[end].adj) {
      const E = w.edges[j];
      if (!E.up && E.flow / E.cap > 0.85) lift(E);
    }
  const A = w.nodes[e.a];
  const B = w.nodes[e.b];
  w.pulses.push({ x: (A.x + B.x) / 2, y: (A.y + B.y) / 2, t: 0 });
  refreshCost(w);
}

export function worst(w: World) {
  let best = -1;
  let r = 0;
  w.edges.forEach((e, i) => {
    const x = e.flow / e.cap;
    if (!e.up && x > r) {
      r = x;
      best = i;
    }
  });
  return best;
}

export function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

