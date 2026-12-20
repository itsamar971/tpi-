import { useRef } from 'react';
import { getService, SERVICE_FAMILIES } from '@/data/site';
import { FAMILY_CHOOSE, SERVICES_FAQ } from '@/data/content';
import { Faq } from '@/components/layout/Faq';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { TLink } from '@/components/layout/PageTransition';
import { ServiceCard } from '@/components/home/ServicesGrid';
import { Arrow } from '@/components/ui/Button';
import { gsap, ScrollTrigger, useGsap } from '@/lib/gsap';

/** Services grouped by what the buyer needs: inspection, supply chain, people. */
function Families() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const cards = ref.current!.querySelectorAll('[data-card]');
    gsap.set(cards, { opacity: 0, y: reduced ? 0 : desktop ? 50 : 24 });
    const batch = ScrollTrigger.batch(cards, {
      start: 'top 90%',
      once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: reduced ? 0.6 : 0.8, stagger: 0.09, ease: reduced ? 'none' : 'power3.out', overwrite: true }),
    });
    return () => batch.forEach((t) => t.kill());
  });

  return (
    <Section ref={ref} variant="light" aria-label="Services by group">
      <div className="shell space-y-20">
        {SERVICE_FAMILIES.map((f, fi) => (
          <div key={f.title} className="grid gap-8 lg:grid-cols-[280px_1fr]">
            <div>
              <p className="font-mono text-[12px] text-muted">{String(fi + 1).padStart(2, '0')}</p>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight text-navy-900">{f.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.text}</p>
              {FAMILY_CHOOSE[f.title] && <p className="mt-4 border-t border-ink/10 pt-4 text-[14px] leading-relaxed text-ink/80">{FAMILY_CHOOSE[f.title]}</p>}
            </div>
            <ul className="grid gap-5 sm:grid-cols-2">
              {f.slugs.map((slug, i) => (
                <ServiceCard key={slug} s={getService(slug)!} index={i} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** One line pointing to the shared workflow, which now lives on its own page. */
function WorkflowLink() {
  return (
    <Section variant="steel" divider="rule" aria-labelledby="wf-title">
      <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 id="wf-title" className="font-display text-h3 font-semibold text-navy-900">Every service runs on the same workflow</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-muted">An agreed ITP, inspection at the right points, a factual report and a release note only when the item is accepted.</p>
          <p className="mt-2 text-[16px] leading-relaxed text-muted">Most orders combine services: vendor assessment before the order, stage inspection during it and pre-shipment release at the end.</p>
        </div>
        <TLink to="/how-we-work" className="group inline-flex items-center gap-2 font-display text-[14px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
          See how we work <Arrow />
        </TLink>
      </div>
    </Section>
  );
}

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Inspection, expediting & QA/QC services"
        intro="Order one service or combine them into one programme. Each is delivered by qualified inspectors against your purchase order and ITP."
        iso="factory"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />
      <Families />
      <WorkflowLink />
      <Faq items={SERVICES_FAQ} title="Questions before you order" />
      <CtaBand />
    </>
  );
}
