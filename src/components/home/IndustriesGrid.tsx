import { useRef } from 'react';
import { INDUSTRIES } from '@/data/site';
import { Iso } from '@/components/iso';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { TLink } from '@/components/layout/PageTransition';
import { Arrow, Button } from '@/components/ui/Button';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

/** INDUSTRIES PREVIEW — cards revealed by a clip-path inset wipe, staggered. */
export function IndustriesGrid({ variant = 'light', divider = 'angle-r', from = 'dark' }: { variant?: Variant; divider?: DividerType; from?: Variant }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const cards = ref.current!.querySelectorAll('[data-ind]');
    if (reduced) return void fadeOnly(cards, ref.current!);
    gsap.fromTo(
      cards,
      { clipPath: desktop ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 100% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1,
        stagger: 0.12,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: ref.current!.querySelector('ul'), start: 'top 82%', once: true },
      },
    );
    gsap.from(ref.current!.querySelectorAll('[data-ind] .iso'), { opacity: 0, scale: 0.85, duration: 0.8, stagger: 0.12, delay: 0.4, scrollTrigger: { trigger: ref.current!.querySelector('ul'), start: 'top 82%', once: true } });
  });

  return (
    <Section ref={ref} variant={variant} divider={divider} from={from} aria-labelledby="industries-title">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader id="industries-title" eyebrow="Industries" title="Sectors where quality can’t be assumed" intro="Process, power, transport and production industries rely on us to verify what their vendors deliver." />
          <Button asChild variant="outline-dark" className="shrink-0">
            <TLink to="/industries">
              All industries <Arrow />
            </TLink>
          </Button>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <li key={ind.slug} data-ind="">
              <TLink to={`/industries/${ind.slug}`} className="group relative flex h-full items-center gap-5 overflow-hidden rounded-brand border border-ink/10 bg-white p-5 text-ink transition-colors hover:border-ink/30">
                                <span className="relative h-24 w-28 shrink-0 transition-transform duration-500 ease-brand group-hover:-translate-y-1 group-hover:scale-105">
                  <Iso name={ind.iso} compact className="h-full w-full" />
                </span>
                <span className="relative">
                  <span className="block font-display text-[16px] font-semibold leading-snug">{ind.title}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted">{ind.short}</span>
                  <span className="mt-2 inline-flex items-center gap-2 text-[12px] font-semibold text-muted group-hover:text-gold">
                    Explore <Arrow className="h-3.5 w-3.5" />
                  </span>
                </span>
              </TLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
