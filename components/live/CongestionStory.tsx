'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { StoryData } from './story-data';

/*
  Scroll story for Congestion Intelligence.
  1. The statement writes itself in, word by word.
  2. It slides aside and the street network comes in.
  3. A scan crosses the map; each hotspot pings and is boxed as identified.
  4. The agent's planning brief pops up, waiting on the planner.
  The section is tall and its stage sticks, so scroll position drives it all.
*/

const LINE_A = 'Network analysis isn’t new.';
const LINE_B = 'Integrating agentic systems into it, while keeping the planner in control, is.';

// Where each beat sits along the section's scroll, 0 to 1.
const WORDS = [0.03, 0.3];
const SLIDE = [0.33, 0.46];
const SCAN = [0.48, 0.74];
const CARD = 0.77;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function CongestionStory({ data, caption }: { data: StoryData; caption: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const pings = useRef<(HTMLDivElement | null)[]>([]);
  const edges = useRef<(SVGLineElement | null)[]>([]);
  const [card, setCard] = useState(false);
  const [typed, setTyped] = useState(0);
  const [still, setStill] = useState(false);

  const wordsA = LINE_A.split(' ');
  const wordsB = LINE_B.split(' ');
  const total = wordsA.length + wordsB.length;
  const at = (k: number) => WORDS[0] + ((WORDS[1] - WORDS[0]) * k) / total;
  const brief = `${data.p1}\n${data.p2}`;

  useEffect(() => {
    const el = root.current!;
    const st = stage.current!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStill(true);
      setCard(true);
      setTyped(Infinity);
      return;
    }

    // How far the text must travel to sit centred before it slides aside.
    const measure = () => {
      const s = st.getBoundingClientRect();
      const b = box.current!.getBoundingClientRect();
      const t = text.current!;
      const left = b.left - s.left + t.offsetLeft;
      const top = b.top - s.top + t.offsetTop;
      st.style.setProperty('--cx', `${(s.width - t.offsetWidth) / 2 - left}px`);
      st.style.setProperty('--cy', `${(s.height - t.offsetHeight) / 2 - top}px`);
    };

    let raf = 0;
    let lastCard = false;
    const order = data.hot.map((h) => h.x / data.W);
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - window.innerHeight));
      const slide = ease(clamp((p - SLIDE[0]) / (SLIDE[1] - SLIDE[0])));
      const scan = clamp((p - SCAN[0]) / (SCAN[1] - SCAN[0]));
      st.style.setProperty('--p', p.toFixed(4));
      st.style.setProperty('--slide', slide.toFixed(4));
      st.style.setProperty('--scan', scan.toFixed(4));
      st.classList.toggle('is-b', p > at(wordsA.length));
      st.classList.toggle('is-scanning', scan > 0 && scan < 1);
      order.forEach((x, k) => {
        const on = scan >= x;
        pings.current[k]?.classList.toggle('is-on', on);
        edges.current[k]?.classList.toggle('is-on', on);
      });
      const c = p >= CARD;
      if (c !== lastCard) {
        lastCard = c;
        setCard(c);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
    // The layout constants above never change; data is fixed at build time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The brief types itself out when it appears, and clears when scrolled back.
  useEffect(() => {
    if (still) return;
    if (!card) {
      setTyped(0);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const n = Math.floor(((t - t0) / 1700) * brief.length);
      setTyped(n);
      if (n < brief.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [card, still, brief.length]);

  const shown = brief.slice(0, typed);
  const [s1, s2 = ''] = shown.split('\n');
  const done = typed >= brief.length;
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;

  let k = 0;
  return (
    <figure className={`story${still ? ' story--still' : ''}`} ref={root}>
      <div className="story__stage" ref={stage}>
        <div className="story__textbox" ref={box}>
          <p className="story__text" ref={text}>
            <span className="story__a">
              {wordsA.map((w, i) => (
                <span key={i} className="story__w" style={{ '--s': at(k++) } as CSSProperties}>
                  {w}{' '}
                </span>
              ))}
            </span>
            <span className="story__b">
              {wordsB.map((w, i) => (
                <span key={i} className="story__w" style={{ '--s': at(k++) } as CSSProperties}>
                  {w}{' '}
                </span>
              ))}
            </span>
          </p>
        </div>

        <div className="story__map">
          <div className="story__mapbox" style={{ '--ar': data.W / data.H } as CSSProperties}>
            <svg viewBox={`0 0 ${data.W} ${data.H}`} aria-hidden="true">
              <path d={data.river} className="story__river" />
              <path d={data.river} className="story__river-line" />
              <path d={data.streets} className="story__streets" />
              <path d={data.majors} className="story__majors" />
              {data.hot.map((h, i) => (
                <line
                  key={h.id}
                  ref={(n) => {
                    edges.current[i] = n;
                  }}
                  className="story__hot"
                  x1={h.ax}
                  y1={h.ay}
                  x2={h.bx}
                  y2={h.by}
                />
              ))}
            </svg>
            {data.hubs.map((h) => (
              <span key={h.label} className="story__hub label label--xs" style={{ left: pct(h.x, data.W), top: pct(h.y, data.H) }}>
                <i aria-hidden="true" />
                {h.label}
              </span>
            ))}
            <span className="story__scan" aria-hidden="true" />
            {data.hot.map((h, i) => (
              <div
                key={h.id}
                ref={(n) => {
                  pings.current[i] = n;
                }}
                className={h.x > data.W * 0.68 ? 'story__ping story__ping--l' : 'story__ping'}
                style={{ left: pct(h.x, data.W), top: pct(h.y, data.H) }}
                aria-hidden="true"
              >
                <i className="story__ring" />
                <i className="story__dot" />
                <i className="story__box" />
                <span className="story__tag label label--xs">
                  {h.id} · v/c {h.vc.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className={`story__card${card ? ' is-on' : ''}`} role="group" aria-label="Planning brief, drafted by the agent">
            <div className="story__card-head">
              <span>
                <b className="label">Planning brief</b>
                <span className="label label--xs">Drafted by the agent · for review</span>
              </span>
              <span className="story__agent label label--xs">
                <i aria-hidden="true" /> Agent
              </span>
            </div>
            <div className="story__chips">
              <span className="story__chip story__chip--red">● Hotspots {data.over}</span>
              <span className="story__chip story__chip--red">▼ Network speed {data.spd0}%</span>
              <span className="story__chip story__chip--green">▲ With fixes {data.spd1}%</span>
            </div>
            <p className="sr-only">
              {data.p1} {data.p2}
            </p>
            <div className="story__brief" aria-hidden="true">
              <p>
                {s1}
                {!s2 && !done ? <span className="story__caret" /> : null}
              </p>
              <p>
                {s2}
                {s2 && !done ? <span className="story__caret" /> : null}
              </p>
            </div>
            <div className={`story__actions${done ? ' is-on' : ''}`} aria-hidden="true">
              <span className="story__btn story__btn--solid label">Approve</span>
              <span className="story__btn label">Edit</span>
              <span className="story__btn story__btn--ghost label">Dismiss</span>
              <span className="story__wait label label--xs">Awaiting your review</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="story__caption label">{caption}</figcaption>
    </figure>
  );
}
