import { makeWorld, refreshCost, step, upgrade, type World } from './congestion-model';

/*
  Build-time data for the Congestion Intelligence scroll story.
  Runs the traffic model on the server, picks the hotspots the "agent" will
  identify, and tests the two fixes the brief proposes, so the numbers in the
  mock summary come from the same simulation the map shows.
*/

export type Hot = { id: string; x: number; y: number; ax: number; ay: number; bx: number; by: number; vc: number };

export type StoryData = {
  W: number;
  H: number;
  river: string;
  streets: string;
  majors: string;
  hubs: { x: number; y: number; label: string }[];
  hot: Hot[];
  over: number;
  spd0: number;
  spd1: number;
  p1: string;
  p2: string;
};

const r1 = (n: number) => Math.round(n * 10) / 10;

function where(w: World, i: number) {
  const e = w.edges[i];
  const A = w.nodes[e.a];
  const B = w.nodes[e.b];
  const x = (A.x + B.x) / 2;
  const y = (A.y + B.y) / 2;
  const third = x < w.W / 3 ? 'west' : x > (2 * w.W) / 3 ? 'east' : 'central';
  if (e.bridge) return `the ${third} river crossing`;
  let hub = -1;
  let bd = 190;
  w.hubs.forEach((h, k) => {
    const d = Math.hypot(w.nodes[h].x - x, w.nodes[h].y - y);
    if (d < bd) {
      bd = d;
      hub = k;
    }
  });
  if (hub >= 0) return `the approach to Hub ${'ABC'[hub]}`;
  return `a ${third} street ${y < w.H / 2 ? 'north' : 'south'} of the river`;
}

let cache: StoryData | null = null;

export function storyData(): StoryData {
  if (cache) return cache;
  const w = makeWorld(false, { W: 1000, H: 860, seed: 7, sp: 84, rate: 34 });
  refreshCost(w);
  const run = (s: number) => {
    for (let i = 0; i < s * 30; i++) step(w, 1 / 30);
  };
  run(90);

  const mid = (i: number) => {
    const e = w.edges[i];
    return { x: (w.nodes[e.a].x + w.nodes[e.b].x) / 2, y: (w.nodes[e.a].y + w.nodes[e.b].y) / 2 };
  };
  const ranked = w.edges
    .map((e, i) => ({ i, vc: e.flow / e.cap }))
    .filter((x) => x.vc > 1)
    .sort((a, b) => b.vc - a.vc);
  const picks: typeof ranked = [];
  for (const r of ranked) {
    const m = mid(r.i);
    if (picks.every((p) => Math.hypot(mid(p.i).x - m.x, mid(p.i).y - m.y) > 110)) picks.push(r);
    if (picks.length === 6) break;
  }

  const hot: Hot[] = picks.map((p, k) => {
    const e = w.edges[p.i];
    const A = w.nodes[e.a];
    const B = w.nodes[e.b];
    const m = mid(p.i);
    return { id: `H${k + 1}`, x: r1(m.x), y: r1(m.y), ax: r1(A.x), ay: r1(A.y), bx: r1(B.x), by: r1(B.y), vc: Math.round(p.vc * 100) / 100 };
  });

  const line = (i: number) => {
    const e = w.edges[i];
    return `M${r1(w.nodes[e.a].x)} ${r1(w.nodes[e.a].y)}L${r1(w.nodes[e.b].x)} ${r1(w.nodes[e.b].y)}`;
  };
  const streets = w.edges.map((e, i) => (e.art || e.bridge ? '' : line(i))).join('');
  const majors = w.edges.map((e, i) => (e.art || e.bridge ? line(i) : '')).join('');
  const river = w.river.map((p, i) => `${i ? 'L' : 'M'}${r1(p.x)} ${r1(p.y)}`).join('');
  const hubs = w.hubs.map((h, k) => ({ x: r1(w.nodes[h].x), y: r1(w.nodes[h].y), label: `Hub ${'ABC'[k]}` }));

  const spd0 = Math.round(w.spd * 100);
  const placeA = where(w, picks[0].i);
  const placeB = where(w, picks[1].i);
  upgrade(w, picks[0].i);
  upgrade(w, picks[1].i);
  run(40);
  const spd1 = Math.round(w.spd * 100);

  const p1 = `Congestion concentrates at ${placeA} and ${placeB}. ${ranked.length} links are running above capacity; the worst, H1, carries ${picks[0].vc.toFixed(1)}× its design flow.`;
  const p2 = `Proposed: add capacity at H1 and H2. In simulation, network speed rises from ${spd0}% to ${spd1}% of free flow. Nothing changes until you approve.`;

  cache = { W: w.W, H: w.H, river, streets, majors, hubs, hot, over: ranked.length, spd0, spd1, p1, p2 };
  return cache;
}
