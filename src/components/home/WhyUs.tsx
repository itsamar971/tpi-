import { useRef } from 'react';
import { WHY } from '@/data/site';
import { LineIcon } from '@/components/icons/LineIcons';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

/** WHY VINSPEQ — items slide in from alternating sides, icon strokes draw. */
export function WhyUs({
  variant = 'steel',
  divider = 'rule',
  from,
  eyebrow = 'Why VINSPEQ',
  title = 'Impartial findings, qualified people, fast reports',
  intro = 'Five reasons project teams and manufacturers bring us in.',
}: { variant?: Variant; divider?: DividerType; from?: Variant; eyebrow?: string; title?: string; intro?: string }) {
  const ref = useRef<HTMLElement>(null);
  const dark = variant === 'dark' || variant === 'navy';
  useGsap(ref, ({ reduced, desktop }) => {
    const items = [...ref.current!.querySelectorAll('[data-why]')];
    if (reduced) return void fadeOnly(items, ref.current!);
    items.forEach((el, i) => {
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        .from(el, { opacity: 0, x: desktop ? (i % 2 ? 50 : -50) : 0, y: desktop ? 0 : 24, duration: 0.8, ease: 'power3.out' })
        .from(el.querySelectorAll('[data-draw]'), { drawSVG: 0, duration: 0.8, stagger: 0.05, ease: 'power2.inOut' }, 0.2);
    });
  });

  return (
    <Section ref={ref} variant={variant} divider={divider} from={from} aria-labelledby="why-title">
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader id="why-title" eyebrow={eyebrow} title={title} intro={intro} />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {WHY.map((w, i) => (
            <li
              key={w.title}
              data-why=""
              className={cn(
                'rounded-brand p-6',
                dark ? 'border border-white/10 bg-white/[0.04]' : 'bg-white shadow-soft',
                i === WHY.length - 1 && 'sm:col-span-2',
              )}
            >
              <div className="flex items-start gap-4">
                <span className={cn('grid h-14 w-14 shrink-0 place-items-center rounded-[12px]', dark ? 'bg-white/[0.06] text-white' : 'bg-[#f4f4f1] text-ink')}>
                  <LineIcon name={w.icon} className="h-8 w-8" strokeWidth={2} />
                </span>
                <div>
                  <h3 className={cn('font-display text-[17px] font-semibold', dark ? 'text-white' : 'text-navy-900')}>{w.title}</h3>
                  <p className={cn('mt-2 text-[15px] leading-relaxed', dark ? 'text-white/70' : 'text-muted')}>{w.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
