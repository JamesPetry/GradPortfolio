import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { FrameworkPanel, ImagePanel, StatementPanel } from '@/components/Panels';
import { PROJECTS } from '@/lib/content';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="work" id="work">
        {PROJECTS.map((p, i) => {
          const next = PROJECTS[i + 1] ? `--p${PROJECTS[i + 1].n}` : '--pend';
          if (p.variant === 'framework') return <FrameworkPanel key={p.slug} p={p} next={next} />;
          if (p.variant === 'statement') return <StatementPanel key={p.slug} p={p} next={next} />;
          return <ImagePanel key={p.slug} p={p} next={next} />;
        })}
        <About />
        <Contact />
      </div>
    </>
  );
}
