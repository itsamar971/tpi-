import { useRef } from 'react';
import { SERVICES, type Service } from '@/data/site';
import { SERVICE_COPY } from '@/data/content';
import { Iso } from '@/components/iso';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { TLink } from '@/components/layout/PageTransition';
import { Arrow } from '@/components/ui/Button';
import { gsap, ScrollTrigger, useGsap } from '@/lib/gsap';

export function ServiceCard({ s, index }: { s: Service; index: number }) {
  return (
    <li data-card="" className="sweep lift h-full overflow-hidden rounded-brand bg-white shadow-soft">
      <TLink to={`/services/${s.slug}`} className="flex h-full flex-col p-6 outline-none">
        <div className="flex items-start justify-between">
          <span className="relative grid h-24 w-28 place-items-center overflow-hidden rounded-[12px] border border-ink/10 bg-[#f7f7f5] p-2">
            <Iso name={s.iso} compact className="sweep-icon relative h-full w-full" />
          </span>
          <span className="font-display text-[12px] font-semibold text-steel-300">{String(index + 1).padStart(2, '0')}</span>
        </div>
        {s.featured && <span className="mt-5 w-fit font-display text-[13px] font-medium text-royal">Featured</span>}
        <h3 className={`${s.featured ? 'mt-2' : 'mt-5'} font-display text-[17px] font-semibold leading-snug text-navy-900`}>{s.title}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.short}</p>
        {SERVICE_COPY[s.slug] && <p className="mt-3 flex-1 border-t border-ink/10 pt-3 text-[13px] leading-snug text-ink/70">{SERVICE_COPY[s.slug].use}</p>}
        <span className="mt-5 inline-flex items-center gap-2 font-display text-[13px] font-semibold text-royal">
          View service <Arrow />
        </span>
      </TLink>
    </li>
  );
}

/** SERVICES — cards batch in with ScrollTrigger.batch; hover = slight lift and a blue border ring (CSS). */
export function ServicesGrid({
  variant = 'steel',
  divider = 'rule',
  from,
  eyebrow = 'What we do',
  title = 'Inspection services built around your ITP',
  intro = 'Eight services, one standard: qualified people, impartial findings and clear reports.',
}: {
  variant?: Variant;
  divider?: DividerType;
  from?: Variant;
  eyebrow?: string;
  title?: string;
  intro?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const cards = ref.current!.querySelectorAll('[data-card]');
    gsap.set(cards, { opacity: 0, y: reduced ? 0 : desktop ? 60 : 30 });
    const batch = ScrollTrigger.batch(cards, {
      start: 'top 90%',
      once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: reduced ? 0.6 : 0.8, stagger: 0.09, ease: reduced ? 'none' : 'power3.out', overwrite: true }),
    });
    return () => batch.forEach((t) => t.kill());
  });

  return (
    <Section ref={ref} variant={variant} divider={divider} from={from} aria-labelledby="services-title">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader id="services-title" eyebrow={eyebrow} title={title} intro={intro} />
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.slug} s={s} index={i} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
