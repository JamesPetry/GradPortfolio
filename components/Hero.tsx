import { LOGOS } from '@/lib/content';
import { Logo } from './Logo';

const d = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section id="top" className="hero grid wrap" aria-label="Introduction">
      <div className="hero__name drift-1">
        <span className="hero__eyebrow label fade">2026 Portfolio</span>
        <h1>
          <span className="mask">
            <span className="in" style={d(160)}>
              James
            </span>
          </span>
          <span className="mask">
            <span className="in" style={d(260)}>
              Petry.
            </span>
          </span>
        </h1>
      </div>

      <div className="creds-wrap drift-2">
        <ul className="creds" aria-label="Recognition">
          <li className="cred fade" style={d(560)}>
            <span className="cred__top">
              <span className="lockup-text lockup-text--hanken">Featured in</span>
              <Logo logo={LOGOS.dezeen} />
            </span>
            <span className="cred__cap label label--xs">Congestion Intelligence, 2026</span>
          </li>
          <li className="cred-sep fade" style={d(620)} aria-hidden="true" />
          <li className="cred fade" style={d(680)}>
            <span className="cred__top">
              <Logo logo={LOGOS.unsw} />
              <span className="lockup-text lockup-text--schibsted">BE GradEx 2026</span>
            </span>
            <span className="cred__cap label label--xs">Computational Design Award, winner</span>
          </li>
          <li className="cred-sep fade" style={d(740)} aria-hidden="true" />
          <li className="cred cred--with fade" style={d(800)}>
            <span className="cred__slot lockup-text lockup-text--hanken">Worked with</span>
            <span className="cred__slot">
              <Logo logo={LOGOS.hdr} />
            </span>
            <span className="cred__slot">
              <Logo logo={LOGOS.cox} />
            </span>
            <span />
            <span className="cred__cap label label--xs">Graduate project</span>
            <span className="cred__cap label label--xs">Product database</span>
          </li>
        </ul>
      </div>

      <div className="hero__foot label fade">
        <span className="cue">
          <span className="cue__line" aria-hidden="true">
            <span />
          </span>
          Scroll
        </span>
        <span className="hero__degree">
          <Logo logo={LOGOS.unsw} width={52} height={22} />
          <span>BDes Computational Design, with Distinction</span>
        </span>
      </div>
    </section>
  );
}
