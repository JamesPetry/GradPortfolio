import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ABOUT, RECORD } from '@/lib/content';
import { BrandIcon } from './Icons';
import { Logo } from './Logo';
import { SOCIAL } from './Social';

export function About() {
  return (
    <section
      id="about"
      className="about grid wrap"
      aria-labelledby="about-h"
      style={{ viewTimelineName: '--pn, --pend', viewTimelineAxis: 'block, block' } as CSSProperties}
    >
      <div className="meta label s s-meta">
        <h2 id="about-h">(About)</h2>
        <span>Sydney, Australia</span>
      </div>

      <div className="photos">
        {[
          { img: ABOUT.portrait, ratio: '4 / 5', fig: 'A', sizes: '(max-width: 760px) 60vw, 25vw' },
          { img: ABOUT.atWork, ratio: '3 / 4', fig: 'B', sizes: '(max-width: 760px) 40vw, 17vw' },
        ].map(({ img, ratio, fig, sizes }) => (
          <figure className="photo" key={fig}>
            <div className="photo__frame s s-plate" style={{ aspectRatio: ratio }}>
              <Image className="s s-zoom" src={img.src} alt={img.alt} fill sizes={sizes} />
            </div>
            <figcaption className="label label--xs">
              Fig. {fig} — <b>{img.caption}</b>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="about__r">
        <p className="serif-lead s s-t1">{ABOUT.statement}</p>
        <dl className="about-facts s s-t2">
          {ABOUT.now ? (
            <>
              <dt className="label label--xs">Now</dt>
              <dd>
                <p className={ABOUT.nowIsPlaceholder ? 'now--placeholder' : undefined}>{ABOUT.now}</p>
              </dd>
            </>
          ) : null}
          <dt className="label label--xs">Toolkit</dt>
          <dd>{ABOUT.toolkit}</dd>
          <dt className="label label--xs dt--social">Elsewhere</dt>
          <dd>
            <ul className="socials">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a
                    className="soc"
                    href={s.href}
                    aria-label={s.aria}
                    {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="soc__c">
                      <BrandIcon name={s.name} />
                    </span>
                    <span className="label label--xs">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </dd>
        </dl>
      </div>

      <div className="record s s-cap">
        <div className="record__head label">
          <span>Record</span>
          <span className="hide-m">Recognition, practice, exhibitions</span>
        </div>
        <ul aria-label="Record">
          {RECORD.map((r) => {
            const inner = (
              <>
                <span className="rec__logo">
                  <Logo logo={r.logo} />
                </span>
                <span className="rec__what">
                  {r.what}
                  <span className="rec__sub label label--xs">{r.project}</span>
                </span>
                <span className="rec__proj label">{r.project}</span>
                <span className="rec__year label">{r.year}</span>
              </>
            );
            return (
              <li key={`${r.what}-${r.project}`}>
                {r.href ? (
                  <Link className="rec" href={r.href}>
                    {inner}
                  </Link>
                ) : (
                  <div className="rec">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
