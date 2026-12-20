import { useRef } from 'react';
import { CAPABILITIES } from '@/data/site';
import { CAPABILITY_TEXT } from '@/data/content';
import { LineIcon } from '@/components/icons/LineIcons';
import { Section } from '@/components/layout/Section';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

/** CAPABILITY STRIP — 5 tiles stagger up, then each icon's strokes draw in. */
export function CapabilityStrip() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const tiles = ref.current!.querySelectorAll('[data-tile]');
    if (reduced) return void fadeOnly(tiles, ref.current!);
    gsap
      .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
      .from(ref.current!.querySelector('[data-cap-label]'), { opacity: 0, x: -20, duration: 0.5 })
      .from(tiles, { opacity: 0, y: desktop ? 50 : 24, duration: 0.7, stagger: 0.09, ease: 'power3.out' }, 0.1)
      .from(ref.current!.querySelectorAll('[data-draw]'), { drawSVG: 0, duration: 0.9, stagger: 0.04, ease: 'power2.inOut' }, 0.35);
  });

  return (
    <Section ref={ref} variant="navy" pad={false} className="py-14 md:py-16" aria-label="Core capabilities">
      <div className="shell">
        <p data-cap-label="" className="eyebrow">Core capabilities</p>
        <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CAPABILITIES.map((c, i) => (
            <li
              key={c.title}
              data-tile=""
              className={`group flex flex-col gap-4 rounded-brand border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-gold/50 hover:bg-white/[0.06] ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <LineIcon name={c.icon} className="h-11 w-11 text-gold" strokeWidth={1.8} />
              <span>
                <span className="block font-display text-[14px] font-semibold leading-snug text-white">{c.title}</span>
                {CAPABILITY_TEXT[c.title] && <span className="mt-2 block text-[13px] leading-snug text-white/60">{CAPABILITY_TEXT[c.title]}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
