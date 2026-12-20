import { useRef } from 'react';
import { SAMPLE_REPORT as R } from '@/data/sampleReport';
import { HOME } from '@/data/content';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { TLink } from '@/components/layout/PageTransition';
import { Arrow, Button } from '@/components/ui/Button';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

/** A piece of the sample report next to a short pitch, linking to the full sample. */
export function SampleReportTeaser({
  variant = 'light',
  divider = 'rule',
  from,
  title = 'See what you receive after every visit',
}: {
  variant?: Variant;
  divider?: DividerType;
  from?: Variant;
  title?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const sheet = ref.current!.querySelector('[data-sheet]')!;
    const rows = ref.current!.querySelectorAll('[data-row]');
    if (reduced) return void fadeOnly([sheet], ref.current!);
    gsap
      .timeline({ scrollTrigger: { trigger: sheet, start: 'top 82%', once: true } })
      .from(sheet, { opacity: 0, y: 40, rotate: -1.5, duration: 0.9, ease: 'power3.out' })
      .from(rows, { opacity: 0, x: -12, duration: 0.4, stagger: 0.07 }, 0.4);
  });

  return (
    <Section ref={ref} variant={variant} divider={divider} from={from} aria-labelledby="sample-title">
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            id="sample-title"
            eyebrow="Sample report"
            title={title}
            intro="Every visit ends in a factual report: what was checked, against which document, what was measured and what is still open. Photographs back each finding."
          />
          <ul className="mt-8 space-y-3">
            {HOME.sampleBullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[15px] text-ink">
                <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0" aria-hidden="true">
                  <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
                </svg>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="navy">
              <TLink to="/sample-report">
                Open the sample report <Arrow />
              </TLink>
            </Button>
          </div>
          <p className="mt-4 text-[13px] text-muted">Illustrative data. Client details removed.</p>
        </div>

        <TLink to="/sample-report" aria-label="Open the sample report" className="group block">
          <div data-sheet="" className="relative overflow-hidden border border-ink/10 bg-white p-6 shadow-soft transition-transform duration-300 group-hover:-translate-y-1 md:p-8">
            <div className="flex items-start justify-between border-b-2 border-ink pb-4">
              <div>
                <p className="font-display text-[15px] font-semibold">Inspection report</p>
                <p className="mt-1 text-[12px] text-muted">{R.item.description}</p>
              </div>
              <p className="font-mono text-[11px] tabular-nums text-muted">{R.number}</p>
            </div>
            <table className="mt-4 w-full text-left text-[12px]">
              <tbody>
                {R.checks.slice(0, 6).map((c) => (
                  <tr key={c.activity} data-row="" className="border-b border-ink/10">
                    <td className="py-2 pr-3">{c.activity}</td>
                    <td className="py-2 pr-3 font-mono text-muted">{c.point}</td>
                    <td className={cn('py-2 text-right font-medium', c.result.includes('NCR') ? 'text-[#9a3b12]' : 'text-ink')}>{c.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p data-row="" className="mt-4 border border-[#9a3b12]/25 bg-[#faf6f3] px-3 py-2 text-[12px] leading-relaxed">
              <span className="font-mono font-semibold">{R.ncrs[0].number}</span> {R.ncrs[0].finding}
            </p>
            <p aria-hidden="true" className="pointer-events-none absolute -right-4 bottom-2 -rotate-12 font-display text-[64px] font-semibold text-ink/[0.05]">
              SAMPLE
            </p>
          </div>
        </TLink>
      </div>
    </Section>
  );
}
