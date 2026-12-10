import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { LOGOS, type Lockup as LockupT, type Project } from '@/lib/content';
import { FrameworkDiagram } from './FrameworkDiagram';
import { Logo } from './Logo';

type PanelProps = { p: Project; next: string };

/** view-timeline names drive the scroll animation: --pn for this panel, --pNN so the previous one can recede. */
const timeline = (n: string) => ({ viewTimelineName: `--pn, --p${n}`, viewTimelineAxis: 'block, block' }) as CSSProperties;
const recede = (next: string) => ({ animationTimeline: next }) as CSSProperties;

export function Lockup({ l }: { l: LockupT }) {
  return (
    <span className="meta__r">
      {l.lead ? <span className="lockup-text lockup-text--hanken">{l.lead}</span> : null}
      <Logo logo={l.logo} />
      {l.name ? <span className={`lockup-text lockup-text--${l.nameFont ?? 'hanken'}`}>{l.name}</span> : null}
      {l.detail ? <span className="label">{l.detail}</span> : null}
    </span>
  );
}

function Meta({ p }: { p: Project }) {
  return (
    <div className="meta label s s-meta">
      <span className="meta__l">
        <span>({p.n})</span>
        <span>{p.kind}</span>
        <span>{p.year}</span>
      </span>
      {p.lockup ? <Lockup l={p.lockup} /> : <span className="meta__r">{p.note}</span>}
    </div>
  );
}

function Title({ lines, className }: { lines: Project['lines']; className?: string }) {
  return (
    <h2 className={`display ${className ?? ''}`.trim()}>
      <span className="mask">
        <span className="s s-l1">{lines[0]}</span>
      </span>
      {lines[1] ? (
        <span className="mask">
          <span className="s s-l2">{lines[1]}</span>
        </span>
      ) : null}
    </h2>
  );
}

export function FrameworkPanel({ p, next }: PanelProps) {
  return (
    <section id={`p${p.n}`} className="panel panel--night on-night" style={timeline(p.n)} aria-label={`${p.n} ${p.title}`}>
      <div className="panel__in recede grid wrap" style={recede(next)}>
        <Meta p={p} />
        <div className="fw-body grid" style={{ gridColumn: '1 / -1' }}>
          <div className="fw-text">
            <p className="serif-lead s s-t1">{p.line}</p>
            <span className="presented s s-t2">
              <span className="lockup-text lockup-text--hanken">Presented at</span>
              <Logo logo={LOGOS.ptw} />
            </span>
          </div>
          <figure className="fw-fig">
            <FrameworkDiagram id="fw-home" />
            <figcaption className="label s s-cap">{p.figCaption}</figcaption>
          </figure>
        </div>
        <div className="titlerow">
          <Title lines={p.lines} />
          <span className="titlerow__side label s s-cap">
            <span>Propose · Resolve · Check · Commit</span>
            <Link href={`/work/${p.slug}`}>View project →</Link>
          </span>
        </div>
      </div>
      <div className="panel__veil" style={recede(next)} aria-hidden="true" />
    </section>
  );
}

export function ImagePanel({ p, next }: PanelProps) {
  if (!p.panel) return null;
  return (
    <section id={`p${p.n}`} className={`panel panel--${p.side ?? 'L'}`} style={timeline(p.n)} aria-label={`${p.n} ${p.title}`}>
      <div className="panel__in recede grid wrap" style={recede(next)}>
        <Meta p={p} />
        <div className="panel__body grid">
          <div className="plate s s-plate">
            <Image
              className="s s-zoom"
              src={p.panel.src}
              alt={p.panel.alt}
              fill
              sizes="(max-width: 760px) 100vw, 58vw"
              style={{ objectPosition: p.panel.focus ?? '50% 50%' }}
            />
          </div>
          <div className="panel__text">
            <div className="panel__head">
              <Title lines={p.lines} className="ptitle" />
              <p className="serif-lead s s-t1">{p.line}</p>
            </div>
            <dl className="facts s s-t2">
              <dt className="label label--xs">Tools</dt>
              <dd>{p.tools}</dd>
              <dt className="label label--xs">Context</dt>
              <dd>{p.context}</dd>
            </dl>
            <Link className="link-under label s s-t3" href={`/work/${p.slug}`}>
              View project →
            </Link>
            {p.extras?.length ? (
              <div className="extras s s-t3">
                {p.extras.map((x) => (
                  <figure key={x.src}>
                    <a href={x.src} target="_blank" rel="noopener">
                      <Image src={x.src} alt={x.alt} fill sizes="(max-width: 760px) 50vw, 15vw" />
                    </a>
                    <figcaption className="label label--xs muted">{x.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        <div className="panel__foot label s s-cap">
          <span>
            Fig. {p.n} — <b>{p.figCaption}</b>
          </span>
          <span>{p.n} / 08</span>
        </div>
      </div>
      <div className="panel__veil" style={recede(next)} aria-hidden="true" />
    </section>
  );
}

export function StatementPanel({ p, next }: PanelProps) {
  return (
    <section id={`p${p.n}`} className="panel" style={timeline(p.n)} aria-label={`${p.n} ${p.title}`}>
      <div className="panel__in recede grid wrap" style={recede(next)}>
        <Meta p={p} />
        <p className="statement serif-lead s s-t1">{p.line}</p>
        <div className="titlerow">
          <Title lines={p.lines} />
          <span className="titlerow__side label s s-cap">
            <span>{p.context}</span>
            <Link href={`/work/${p.slug}`}>View project →</Link>
          </span>
        </div>
      </div>
      <div className="panel__veil" style={recede(next)} aria-hidden="true" />
    </section>
  );
}
