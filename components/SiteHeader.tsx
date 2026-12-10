'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { LINKS, PROJECTS } from '@/lib/content';
import { OrbitMark } from './Icons';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const pathname = usePathname();
  const onHome = pathname === '/';
  const firstRow = useRef<HTMLAnchorElement>(null);
  const toggleBtn = useRef<HTMLButtonElement>(null);

  // Close on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    document.body.classList.toggle('is-locked', open);
    if (!open) return;
    firstRow.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleBtn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [open]);

  const cur = PROJECTS[hover];

  return (
    <div className={open ? 'chrome is-open' : 'chrome'}>
      <div className="scrim" aria-hidden="true" onClick={() => setOpen(false)} />

      <div id="work-index" className="sheet grid" role="dialog" aria-modal="true" aria-label="Work index" inert={!open}>
        <div className="sheet__head label">
          <span>Index</span>
          <span>Eight projects, 2023–2026</span>
        </div>
        <ul className="sheet__list has-hover">
          {PROJECTS.map((p, i) => (
            <li key={p.slug}>
              <Link
                ref={i === 0 ? firstRow : undefined}
                href={onHome ? `/#p${p.n}` : `/work/${p.slug}`}
                className={i === hover ? 'row is-active' : 'row'}
                onClick={() => setOpen(false)}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
              >
                <span className="row__in" style={{ '--i': i } as CSSProperties}>
                  <span className="label muted">({p.n})</span>
                  <span className="row__title">{p.title}</span>
                  <span className="row__kind label muted">{p.shortKind}</span>
                  <span className="row__year label muted">{p.year}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <figure className="sheet__fig" aria-hidden="true">
          <div className="tiles">
            {PROJECTS.map((p, i) => (
              <div
                key={p.slug}
                className={i === hover ? 'tile is-active' : 'tile'}
                style={{ background: p.tile.bg, color: p.tile.fg }}
              >
                {p.tile.src ? <Image src={p.tile.src} alt="" fill sizes="(max-width: 760px) 0px, 33vw" /> : null}
                {p.tile.line ? <span className="tile__line label">{p.tile.line}</span> : null}
              </div>
            ))}
          </div>
          <figcaption className="sheet__cap label">
            <span>
              Fig. {cur.n} — <b>{cur.figCaption}</b>
            </span>
            <span>{cur.year}</span>
          </figcaption>
        </figure>
      </div>

      <header className="hdr">
        <Link href="/" className="ico" aria-label="James Petry, home">
          <OrbitMark />
          <span className="tip">Home</span>
        </Link>
        <nav aria-label="Primary">
          <button
            ref={toggleBtn}
            type="button"
            className="ico"
            onClick={() => {
              setHover(0);
              setOpen((o) => !o);
            }}
            aria-expanded={open}
            aria-controls="work-index"
            aria-label={open ? 'Close work index' : 'Open work index'}
          >
            <span className="glyph" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="tip">{open ? 'Close' : 'Work'}</span>
          </button>
          <Link href="/#about" className="ico" aria-label="About">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="8.4" stroke="currentColor" strokeWidth="1.25" />
              <path d="M11 2.6a8.4 8.4 0 0 0 0 16.8z" fill="currentColor" />
            </svg>
            <span className="tip">About</span>
          </Link>
          <a href={`mailto:${LINKS.email}`} className="ico" aria-label={`Email ${LINKS.email}`}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M5.5 16.5L16.5 5.5M7.5 5.5h9v9" stroke="currentColor" strokeWidth="1.25" />
            </svg>
            <span className="tip">Contact</span>
          </a>
        </nav>
      </header>
    </div>
  );
}
