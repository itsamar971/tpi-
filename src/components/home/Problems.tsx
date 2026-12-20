import { useRef } from 'react';
import { HOME } from '@/data/content';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

/** Three situations that make clients call: the problem, then what we do about it. */
export function Problems({ variant = 'steel', divider = 'rule' }: { variant?: Variant; divider?: DividerType }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const items = ref.current!.querySelectorAll('[data-pb]');
    if (reduced) return void fadeOnly(items, ref.current!);
    gsap.from(items, { opacity: 0, y: 30, duration: 0.7, stagger: 0.12, scrollTrigger: { trigger: items[0], start: 'top 85%', once: true } });
  });
  return (
    <Section ref={ref} variant={variant} divider={divider} aria-labelledby="problems-title">
      <div className="shell">
        <SectionHeader id="problems-title" eyebrow="Why clients call us" title="When an inspector at the vendor makes the difference" />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {HOME.problems.map((p, i) => (
            <li key={p.title} data-pb="" className="border border-ink/10 bg-white p-7">
              <span className="font-mono text-[12px] text-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 font-display text-[19px] font-semibold leading-snug text-navy-900">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
