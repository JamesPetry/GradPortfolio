'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { BLUE, build, makeWorld, refreshCost, segDist, step, upgrade, worst, type World } from './congestion-model';

type Stats = { spd: number; delta: number | null; hot: number; fixes: number };

export function CongestionLive({ caption }: { caption: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const world = useRef<World | null>(null);
  const hover = useRef<{ kind: 'edge' | 'link' | null; i: number; x: number; y: number } | null>(null);
  const [gen, setGen] = useState(0);
  const redraw = useRef<() => void>(() => {});
  const [stats, setStats] = useState<Stats>({ spd: 0, delta: null, hot: 0, fixes: 0 });
  const [phone, setPhone] = useState<boolean | null>(null);

  const read = useCallback(() => {
    const w = world.current;
    if (!w) return;
    setStats({
      spd: w.spd,
      delta: w.baseline ? (w.spd - w.baseline) / w.baseline : null,
      hot: w.edges.filter((e) => e.flow / e.cap > 1).length,
      fixes: w.fixes,
    });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const set = () => setPhone(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  useEffect(() => {
    if (phone === null) return;
    const cv = canvas.current!;
    const box = wrap.current!;
    const ctx = cv.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const w = makeWorld(phone);
    world.current = w;
    refreshCost(w);
    for (let i = 0; i < 1800; i++) step(w, 1 / 30); // arrive already congested
    w.pulses = [];
    read();

    let scale = 1;
    const font = getComputedStyle(document.body).fontFamily;
    const size = () => {
      const cssW = box.clientWidth;
      scale = cssW / w.W;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cssW * dpr);
      cv.height = Math.round(w.H * scale * dpr);
      cv.style.height = `${w.H * scale}px`;
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w.W, w.H);
      const N = w.nodes;
      const lw = 1 / scale;
      // River
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      w.river.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.strokeStyle = 'rgba(62,99,221,0.1)';
      ctx.lineWidth = 34;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(62,99,221,0.22)';
      ctx.lineWidth = 1 * lw;
      ctx.stroke();
      ctx.font = `${10 * lw}px ${font}`;
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(62,99,221,0.7)';
      ctx.fillText('RIVER', w.river[3].x, w.river[3].y + 1);
      // Crossings that could be built
      ctx.setLineDash([3 * lw, 5 * lw]);
      ctx.strokeStyle = 'rgba(20,20,20,0.22)';
      ctx.lineWidth = 1 * lw;
      for (const l of w.links) {
        ctx.beginPath();
        ctx.moveTo(N[l.a].x, N[l.a].y);
        ctx.lineTo(N[l.b].x, N[l.b].y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      // Streets
      for (const e of w.edges) {
        const A = N[e.a];
        const B = N[e.b];
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.strokeStyle = e.art || e.bridge ? 'rgba(20,20,20,0.5)' : 'rgba(20,20,20,0.2)';
        ctx.lineWidth = (e.art ? 2.2 : e.bridge ? 1.8 : 1) * lw;
        ctx.stroke();
      }
      // Load: a soft halo plus a hard core, so hotspots read at a glance
      for (const e of w.edges) {
        const x = e.flow / e.cap;
        if (x < 0.55) continue;
        const a = Math.min(1, (x - 0.55) / 0.7);
        const A = N[e.a];
        const B = N[e.b];
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.strokeStyle = `rgba(229,72,77,${0.14 * a})`;
        ctx.lineWidth = (10 + 10 * Math.min(x, 2)) * lw;
        ctx.stroke();
        ctx.strokeStyle = `rgba(229,72,77,${0.35 + 0.65 * a})`;
        ctx.lineWidth = (1.5 + 2.5 * Math.min(x, 2)) * lw;
        ctx.stroke();
      }
      // Interventions
      for (const e of w.edges) {
        if (!e.up) continue;
        const A = N[e.a];
        const B = N[e.b];
        const nx = -(B.y - A.y) / e.len;
        const ny = (B.x - A.x) / e.len;
        ctx.strokeStyle = BLUE;
        ctx.lineWidth = 1.5 * lw;
        for (const o of [-3, 3]) {
          ctx.beginPath();
          ctx.moveTo(A.x + nx * o * lw, A.y + ny * o * lw);
          ctx.lineTo(B.x + nx * o * lw, B.y + ny * o * lw);
          ctx.stroke();
        }
      }
      // Trips
      ctx.fillStyle = 'rgba(20,20,20,0.78)';
      const r = 1.7 * lw;
      for (const car of w.cars) {
        const e = w.edges[car.path[car.i]];
        const f = Math.min(1, car.s / e.len);
        const A = N[car.dirs[car.i] > 0 ? e.a : e.b];
        const B = N[car.dirs[car.i] > 0 ? e.b : e.a];
        ctx.fillRect(A.x + (B.x - A.x) * f - r, A.y + (B.y - A.y) * f - r, r * 2, r * 2);
      }
      // Hubs
      ctx.font = `${10 * lw}px ${font}`;
      ctx.textBaseline = 'middle';
      w.hubs.forEach((h, i) => {
        const n = N[h];
        ctx.beginPath();
        ctx.arc(n.x, n.y, 7 * lw, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = '#141414';
        ctx.lineWidth = 1.2 * lw;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2 * lw, 0, Math.PI * 2);
        ctx.fillStyle = '#141414';
        ctx.fill();
        ctx.strokeStyle = '#f2f2f0';
        ctx.lineWidth = 4 * lw;
        ctx.lineJoin = 'round';
        ctx.strokeText(`HUB ${'ABC'[i]}`, n.x + 13 * lw, n.y - 12 * lw);
        ctx.fillText(`HUB ${'ABC'[i]}`, n.x + 13 * lw, n.y - 12 * lw);
      });
      // Pulses
      for (const p of w.pulses) {
        const k = p.t / 1.1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (8 + 70 * k) * lw, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(62,99,221,${0.8 * (1 - k)})`;
        ctx.lineWidth = 1.5 * lw;
        ctx.stroke();
      }
      // Hover readout
      const h = hover.current;
      if (h && h.kind) {
        const link = h.kind === 'link';
        const A = link ? N[w.links[h.i].a] : N[w.edges[h.i].a];
        const B = link ? N[w.links[h.i].b] : N[w.edges[h.i].b];
        const e = link ? null : w.edges[h.i];
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.strokeStyle = link || e!.up ? BLUE : '#141414';
        ctx.lineWidth = 3 * lw;
        ctx.stroke();
        const vc = e ? e.flow / e.cap : 0;
        const t1 = link ? 'NO CROSSING HERE' : `${e!.bridge ? 'BRIDGE' : 'STREET'} ${String(h.i).padStart(3, '0')} · V/C ${vc.toFixed(2)}`;
        const t2 = link ? 'CLICK TO BUILD A NEW LINK' : e!.up ? 'CAPACITY ADDED' : 'CLICK TO ADD CAPACITY';
        ctx.font = `${10.5 * lw}px ${font}`;
        const tw = Math.max(ctx.measureText(t1).width, ctx.measureText(t2).width) + 20 * lw;
        let bx = h.x + 14 * lw;
        let by = h.y + 14 * lw;
        if (bx + tw > w.W) bx = h.x - 14 * lw - tw;
        if (by + 46 * lw > w.H) by = h.y - 14 * lw - 46 * lw;
        ctx.fillStyle = '#141414';
        ctx.fillRect(bx, by, tw, 46 * lw);
        ctx.fillStyle = vc > 1 ? '#ff8a8e' : '#f4f4f2';
        ctx.fillText(t1, bx + 10 * lw, by + 15 * lw);
        ctx.fillStyle = link || e!.up ? '#9db1ff' : '#9a9a95';
        ctx.fillText(t2, bx + 10 * lw, by + 31 * lw);
      }
    };
    redraw.current = draw;

    size();
    draw();
    const ro = new ResizeObserver(() => {
      size();
      draw();
    });
    ro.observe(box);

    let raf = 0;
    let last = 0;
    let visible = false;
    let tick = 0;
    const loop = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 1 / 20) : 1 / 60;
      last = t;
      step(w, dt);
      draw();
      if ((tick += dt) > 0.25) {
        tick = 0;
        read();
      }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (reduce) return;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(box);

    // Reduced motion: settle the model instantly and draw a still.
    if (reduce) {
      redraw.current = () => {
        for (let i = 0; i < 450; i++) step(w, 1 / 30);
        w.pulses = [];
        draw();
        read();
      };
    }

    const toWorld = (ev: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      return { x: (ev.clientX - r.left) / scale, y: (ev.clientY - r.top) / scale };
    };
    const pick = (x: number, y: number): { kind: 'edge' | 'link' | null; i: number } => {
      let kind: 'edge' | 'link' | null = null;
      let best = -1;
      let bd = (phone ? 22 : 12) / scale;
      const test = (k: 'edge' | 'link', i: number, a: number, b: number) => {
        const A = w.nodes[a];
        const B = w.nodes[b];
        const d = segDist(x, y, A.x, A.y, B.x, B.y);
        if (d < bd) {
          bd = d;
          best = i;
          kind = k;
        }
      };
      w.edges.forEach((e, i) => test('edge', i, e.a, e.b));
      w.links.forEach((l, i) => test('link', i, l.a, l.b));
      return { kind, i: best };
    };
    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== 'mouse') return;
      const p = toWorld(ev);
      const hit = pick(p.x, p.y);
      hover.current = { ...hit, ...p };
      const live = hit.kind === 'link' || (hit.kind === 'edge' && !w.edges[hit.i].up);
      cv.style.cursor = live ? 'pointer' : 'default';
      if (reduce) draw();
    };
    const onLeave = () => {
      hover.current = null;
      if (reduce) draw();
    };
    const onDown = (ev: PointerEvent) => {
      const p = toWorld(ev);
      const hit = pick(p.x, p.y);
      if (hit.kind === 'edge') upgrade(w, hit.i);
      else if (hit.kind === 'link') {
        build(w, hit.i);
        hover.current = null;
      } else return;
      read();
      if (reduce) redraw.current();
    };
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', onLeave);
    cv.addEventListener('pointerdown', onDown);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onLeave);
      cv.removeEventListener('pointerdown', onDown);
    };
  }, [phone, read, gen]);

  const fixWorst = () => {
    const w = world.current;
    if (!w) return;
    const e = worst(w);
    if (e >= 0) upgrade(w, e);
    read();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) redraw.current();
  };

  // Reset rebuilds the model, since new crossings change the network itself.
  const reset = () => setGen((g) => g + 1);

  const d = stats.delta;
  return (
    <figure className="live reveal">
      <div className="live__frame" ref={wrap}>
        <canvas
          ref={canvas}
          role="img"
          aria-label="Live model of a street network split by a river with three bridges. Trips flow between three hubs; streets turn red as they pass capacity. Adding capacity to a street, or building a new crossing, re-routes traffic and changes the travel time index."
        />
        <span className="live__tag label label--xs">
          <i aria-hidden="true" /> Live model
        </span>
      </div>
      <div className="live__bar">
        <dl className="live__stats" aria-live="polite">
          <div>
            <dt className="label label--xs">Network speed</dt>
            <dd>{stats.spd ? `${Math.round(stats.spd * 100)}%` : '—'}</dd>
          </div>
          <div>
            <dt className="label label--xs">Vs baseline</dt>
            <dd className={d === null || Math.abs(d) < 0.005 ? '' : d > 0 ? 'is-good' : 'is-bad'}>
              {d === null ? '—' : `${d < 0 ? '−' : '+'}${Math.abs(d * 100).toFixed(1)}%`}
            </dd>
          </div>
          <div>
            <dt className="label label--xs">Hotspots</dt>
            <dd>{stats.hot}</dd>
          </div>
          <div>
            <dt className="label label--xs">Interventions</dt>
            <dd>{stats.fixes}</dd>
          </div>
        </dl>
        <div className="live__actions">
          <button type="button" className="live__btn label" onClick={fixWorst}>
            Fix worst hotspot
          </button>
          <button type="button" className="live__btn live__btn--ghost label" onClick={reset} disabled={!stats.fixes}>
            Reset
          </button>
        </div>
      </div>
      <figcaption className="label">{caption}</figcaption>
    </figure>
  );
}
