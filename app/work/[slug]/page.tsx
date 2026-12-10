import type { Metadata } from 'next';
import type React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contact } from '@/components/Contact';
import { FrameworkDiagram } from '@/components/FrameworkDiagram';
import { Lockup } from '@/components/Panels';
import { CongestionStory } from '@/components/live/CongestionStory';
import { storyData } from '@/components/live/story-data';
import { FRAMEWORK_STAGES, FRAMEWORK_STEPS, PROJECTS, projectBySlug, type Img, type Step } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  const image = p.page.hero?.src ?? p.panel?.src ?? p.tile.src;
  return {
    title: p.title,
    description: p.line,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.line, images: image ? [{ url: image }] : undefined },
  };
}

function Figure({ img, n, wide, night }: { img: Img; n: string; wide?: boolean; night?: boolean }) {
  return (
    <figure className={`fig reveal${wide ? ' fig--wide' : ''}`}>
      <div className={`frame${night ? ' frame--night' : ''}`}>
        <Image
          src={img.src}
          alt={img.alt}
          width={img.w}
          height={img.h}
          sizes={wide ? '(max-width: 760px) 100vw, 92vw' : '(max-width: 760px) 100vw, 46vw'}
        />
      </div>
      {img.caption ? (
        <figcaption className="label">
          Fig. {n} — <b>{img.caption}</b>
        </figcaption>
      ) : null}
    </figure>
  );
}

function Steps({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <section className="pp__section grid reveal" aria-label={label}>
      <h2 className="label">{label}</h2>
      <ol className={`steps${steps.length === 4 ? ' steps--4' : ''}`}>
        {steps.map((s) => (
          <li className="step" key={s.n}>
            <span className="label label--xs">{s.n}</span>
            <span className="step__title">{s.title}</span>
            <span className="step__body">{s.body}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();

  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const { page } = p;
  const isFramework = p.variant === 'framework';

  // Gallery: landscape images span the full width; the rest pair up, and if one
  // would be left over, the first of them spans the width instead.
  const isWide = (g: Img) => g.wide ?? g.w / g.h > 1.6;
  const paired = (page.gallery ?? []).filter((g) => !isWide(g));
  const gallery = (page.gallery ?? []).map((img) => ({
    img,
    wide: isWide(img) || (paired.length % 2 === 1 && img === paired[0]),
  }));

  // Sections render in order; the framework diagram and steps sit after the first two.
  const [first, second, ...rest] = page.sections;

  return (
    <>
      <article className="pp grid wrap" aria-labelledby="pp-title">
        <div className="pp__meta meta label fade">
          <span className="meta__l">
            <Link href={`/#p${p.n}`}>← Index</Link>
            <span>({p.n})</span>
            <span>{p.kind}</span>
            <span>{p.year}</span>
          </span>
          {p.lockup ? <Lockup l={p.lockup} /> : <span className="meta__r">{p.note}</span>}
        </div>

        <h1 id="pp-title" className="pp__title display">
          <span className="mask">
            <span className="in" style={{ animationDelay: '120ms' }}>
              {p.lines[0]}
            </span>
          </span>
          {p.lines[1] ? (
            <span className="mask">
              <span className="in" style={{ animationDelay: '220ms' }}>
                {p.lines[1]}
              </span>
            </span>
          ) : null}
        </h1>

        <p className="pp__lead serif-lead fade" style={{ animationDelay: '420ms' }}>
          {page.lead}
        </p>
        <dl className="pp__facts fade" style={{ animationDelay: '520ms' }}>
          {page.facts.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <dt className="label label--xs">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        {page.hero ? (
          <div
            className="pp__hero fade"
            style={{ animationDelay: '640ms', '--ar': page.hero.w / page.hero.h } as React.CSSProperties}
          >
            <Figure img={page.hero} n={`${p.n}.1`} wide />
          </div>
        ) : null}

        {page.live?.kind === 'congestion' ? <CongestionStory data={storyData()} caption={page.live.caption} /> : null}

        {isFramework ? (
          <div className="pp__night on-night grid reveal">
            <figure className="fw-fig">
              <FrameworkDiagram id="fw-page" animate={false} />
              <figcaption className="label">{p.figCaption}</figcaption>
            </figure>
          </div>
        ) : null}

        {[first, second].filter(Boolean).map((s) => (
          <section className="pp__section grid reveal" key={s.label}>
            <h2 className="label">{s.label}</h2>
            <div className="pp__section-body">
              {s.body.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </section>
        ))}

        {page.studies ? (
          <section className="pp__section grid reveal" aria-label={page.studies.label}>
            <h2 className="label">{page.studies.label}</h2>
            <div className="studies">
              {page.studies.items.map((img) => (
                <figure className="fig" key={img.src}>
                  <div className="frame frame--white">
                    <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 760px) 50vw, 23vw" />
                  </div>
                  <figcaption className="label">{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {isFramework ? (
          <>
            <Steps steps={FRAMEWORK_STEPS} label="Where correction happens" />
            <Steps steps={FRAMEWORK_STAGES} label="The pattern" />
          </>
        ) : null}

        {page.video ? (
          <figure className="fig reveal" style={{ gridColumn: '1 / -1' }}>
            <div className="frame">
              <video
                src={page.video.src}
                width={page.video.w}
                height={page.video.h}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <figcaption className="label">{page.video.caption}</figcaption>
          </figure>
        ) : null}

        {gallery.length ? (
          <div className="gallery">
            {gallery.map(({ img, wide }, gi) => (
              <Figure key={img.src} img={img} n={`${p.n}.${gi + 2}`} wide={wide} />
            ))}
          </div>
        ) : null}

        {rest.map((s) => (
          <section className="pp__section grid reveal" key={s.label}>
            <h2 className="label">{s.label}</h2>
            <div className="pp__section-body">
              {s.body.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </section>
        ))}

        {page.quote ? (
          <blockquote className="pp__quote serif-lead reveal">
            <p>{page.quote}</p>
          </blockquote>
        ) : null}

        {p.variant === 'statement' ? (
          <p className="pp__note">Images to come. The original 2023 renders are being recovered from the archive.</p>
        ) : null}

        <Link className="next reveal" href={`/work/${next.slug}`}>
          <span className="label">Next project ({next.n})</span>
          <span className="next__title display">{next.title} →</span>
        </Link>
      </article>
      <Contact />
    </>
  );
}
