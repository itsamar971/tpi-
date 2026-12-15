import { useRef } from 'react';
import { SERVICES, type Service } from '@/data/site';
import { Iso } from '@/components/iso';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { TLink } from '@/components/layout/PageTransition';
import { Arrow } from '@/components/ui/Button';
import { gsap, ScrollTrigger, useGsap } from '@/lib/gsap';

export function ServiceCard({ s, index }: { s: Service; index: number }) {
  return (
    <li data-card="" className="sweep lift h-full overflow-hidden rounded-brand bg-white shadow-soft">
      <span className="sweep-edge sweep-t" aria-hidden="true" />
      <span className="sweep-edge sweep-r" aria-hidden="true" />
      <span className="sweep-edge sweep-b" aria-hidden="true" />
      <span className="sweep-edge sweep-l" aria-hidden="true" />
      <TLink to={`/services/${s.slug}`} className="flex h-full flex-col p-6 outline-none">
        <div className="flex items-start justify-between">
          <span className="relative grid h-24 w-28 place-items-center overflow-hidden rounded-[12px] border border-ink/10 bg-[#f7f7f5] p-2">
            <Iso name={s.iso} compact className="sweep-icon relative h-full w-full" />
          </span>
          <span className="font-display text-[12px] font-bold tracking-[0.2em] text-steel-300">{String(index + 1).padStart(2, '0')}</span>
        </div>
        {s.featured && <span className="mt-5 w-fit rounded-full bg-gold px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-white">Featured</span>}
        <h3 className={`${s.featured ? 'mt-2' : 'mt-5'} font-display text-[17px] font-bold leading-snug text-navy-900`}>{s.title}</h3>
        <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">{s.short}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-display text-[11.5px] font-bold uppercase tracking-[0.14em] text-royal">
          View service <Arrow />
        </span>
      </TLink>
    </li>
  );
}

/** SERVICES — cards batch in with ScrollTrigger.batch; hover = lift, icon tilt, gold border sweep (CSS). */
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
