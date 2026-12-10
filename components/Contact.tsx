import type { CSSProperties } from 'react';
import { LINKS } from '@/lib/content';
import { BrandIcon } from './Icons';
import { SOCIAL } from './Social';

export function Contact() {
  return (
    <footer
      id="contact"
      className="contact grid wrap"
      style={{ viewTimelineName: '--pn', viewTimelineAxis: 'block' } as CSSProperties}
    >
      <div className="contact__top label s s-meta">
        <span>(Contact)</span>
        <ul className="contact__icons">
          {SOCIAL.map((s) => (
            <li key={s.name}>
              <a
                className="ico"
                href={s.href}
                aria-label={s.aria}
                {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <BrandIcon name={s.name} size={20} />
                <span className="tip">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="contact__main">
        <span className="label muted s s-t1">Let’s build a tool that fits the work</span>
        <a className="mail" href={`mailto:${LINKS.email}`}>
          <span className="mask">
            <span className="s s-l1">{LINKS.email}</span>
          </span>
        </a>
      </div>
      <div className="contact__base label s s-cap">
        <p className="ack">
          I live and work on the lands of the Gadigal people of the Eora Nation and acknowledge their continuing
          connection to land, water and community. Sovereignty was never ceded.
        </p>
        <span>© 2026 James Petry</span>
      </div>
    </footer>
  );
}
