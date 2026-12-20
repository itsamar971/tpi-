import { BRAND } from '@/data/site';
import { POINT_LEGEND, SAMPLE_REPORT as R } from '@/data/sampleReport';
import { SAMPLE_INTRO } from '@/data/content';
import { TLink } from '@/components/layout/PageTransition';
import { Logo } from '@/components/ui/Brand';
import { Arrow, Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

function Block({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 break-inside-avoid">
      <h2 className="flex items-baseline gap-3 border-b border-ink/15 pb-2 font-display text-[15px] font-semibold text-ink">
        <span className="font-mono text-[12px] text-muted">{String(n).padStart(2, '0')}</span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const resultTone = (r: string) => (r.includes('NCR') ? 'text-[#9a3b12]' : 'text-ink');

/** A sample of the report issued after a vendor visit. Illustrative data, client details withheld. */
export default function SampleReport() {
  return (
    <div className="bg-steel-100 pb-24 pt-[calc(var(--header-h)+20px)] md:pt-[calc(var(--header-h)+12px)] print:bg-white print:p-0">
      <div className="shell max-w-[920px]">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-[14px] leading-relaxed text-muted">
            This is a sample. The data is illustrative and client, vendor and project details have been removed. It shows the format and level of detail of a real report.
            <span className="mt-2 block">{SAMPLE_INTRO}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Button type="button" size="md" variant="outline-dark" onClick={() => window.print()}>
              Print or save as PDF
            </Button>
            <Button asChild size="md">
              <TLink to="/contact">
                Request inspection <Arrow />
              </TLink>
            </Button>
          </div>
        </div>

        <article className="relative overflow-hidden border border-ink/10 bg-white p-8 shadow-soft md:p-14 print:border-0 print:p-0 print:shadow-none" aria-label="Sample inspection report">
          <p aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -rotate-[24deg] select-none font-display text-[clamp(6rem,18vw,11rem)] font-semibold text-ink/[0.04]">
            SAMPLE
          </p>

          <header className="relative flex flex-wrap items-start justify-between gap-6 border-b-2 border-ink pb-6">
            <div>
              <Logo tone="dark" className="h-10" />
              <p className="mt-2 text-[12px] text-muted">{BRAND.copyrightName}</p>
            </div>
            <dl className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1 text-[13px]">
              <dt className="text-muted">Report no.</dt>
              <dd className="font-mono tabular-nums">{R.number}</dd>
              <dt className="text-muted">Revision</dt>
              <dd className="font-mono tabular-nums">{R.revision}</dd>
              <dt className="text-muted">Visit</dt>
              <dd>{R.visit}</dd>
            </dl>
          </header>

          <h1 className="relative mt-8 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight">Inspection report</h1>

          <dl className="relative mt-6 grid gap-x-8 gap-y-3 text-[14px] sm:grid-cols-2">
            {R.header.map((h) => (
              <div key={h.k} className="flex justify-between gap-4 border-b border-ink/10 pb-2">
                <dt className="text-muted">{h.k}</dt>
                <dd className={cn('text-right', h.v.includes('ithheld') && 'italic text-muted')}>{h.v}</dd>
              </div>
            ))}
          </dl>

          <div className="relative">
            <Block n={1} title="Item inspected">
              <dl className="grid gap-x-8 gap-y-2 text-[14px] sm:grid-cols-[180px_1fr]">
                <dt className="text-muted">Description</dt>
                <dd>{R.item.description}</dd>
                <dt className="text-muted">Tag no.</dt>
                <dd className="font-mono">{R.item.tag}</dd>
                <dt className="text-muted">Design code</dt>
                <dd>{R.item.design}</dd>
                <dt className="text-muted">Material</dt>
                <dd>{R.item.material}</dd>
                <dt className="text-muted">Size</dt>
                <dd className="tabular-nums">{R.item.size}</dd>
              </dl>
            </Block>

            <Block n={2} title="Scope of inspection">
              <ul className="list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed">
                {R.scope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Block>

            <Block n={3} title="Inspection and test results">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-ink/20 text-muted">
                      <th className="py-2 pr-4 font-medium">Activity</th>
                      <th className="py-2 pr-4 font-medium">Reference</th>
                      <th className="py-2 pr-4 font-medium">Point</th>
                      <th className="py-2 font-medium">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {R.checks.map((c) => (
                      <tr key={c.activity} className="border-b border-ink/10 align-top">
                        <td className="py-2 pr-4">{c.activity}</td>
                        <td className="py-2 pr-4 text-muted">{c.ref}</td>
                        <td className="py-2 pr-4 font-mono">{c.point}</td>
                        <td className={cn('py-2 font-medium', resultTone(c.result))}>{c.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[12px] text-muted">
                {POINT_LEGEND.map((p) => (
                  <li key={p.k}>
                    <span className="font-mono text-ink">{p.k}</span> {p.v}
                  </li>
                ))}
              </ul>
            </Block>

            <Block n={4} title="Key measurements">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-[13px] tabular-nums">
                  <thead>
                    <tr className="border-b border-ink/20 text-muted">
                      <th className="py-2 pr-4 font-medium">Feature</th>
                      <th className="py-2 pr-4 font-medium">Required</th>
                      <th className="py-2 font-medium">Measured</th>
                    </tr>
                  </thead>
                  <tbody>
                    {R.measurements.map((m) => (
                      <tr key={m.feature} className="border-b border-ink/10">
                        <td className="py-2 pr-4">{m.feature}</td>
                        <td className="py-2 pr-4 text-muted">{m.required}</td>
                        <td className={cn('py-2 font-medium', m.feature.includes('N3') && 'text-[#9a3b12]')}>{m.measured}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block n={5} title="Non-conformances">
              {R.ncrs.map((n) => (
                <div key={n.number} className="border border-[#9a3b12]/25 bg-[#faf6f3] p-4 text-[14px] leading-relaxed">
                  <p className="flex flex-wrap justify-between gap-2">
                    <span className="font-mono font-semibold">{n.number}</span>
                    <span className="text-[#9a3b12]">Status: {n.status}</span>
                  </p>
                  <p className="mt-2"><span className="text-muted">Finding:</span> {n.finding}</p>
                  <p className="mt-1"><span className="text-muted">Required action:</span> {n.action}</p>
                </div>
              ))}
            </Block>

            <Block n={6} title="Photographs">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {R.photos.map((p, i) => (
                  <li key={p}>
                    <div className="grid aspect-[4/3] place-items-center border border-dashed border-ink/20 bg-steel-100 font-mono text-[12px] text-muted">
                      Photo {i + 1}
                    </div>
                    <p className="mt-1.5 text-[12px] text-muted">{p}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block n={7} title="Conclusion">
              <p className="text-[14px] leading-relaxed">{R.conclusion}</p>
            </Block>

            <footer className="mt-12 grid gap-8 border-t border-ink/15 pt-6 text-[13px] sm:grid-cols-2">
              <div>
                <p className="text-muted">Inspected by</p>
                <p className="mt-6 border-t border-ink/30 pt-1">Inspector, VINSPEQ</p>
              </div>
              <div>
                <p className="text-muted">Reviewed by</p>
                <p className="mt-6 border-t border-ink/30 pt-1">Coordinator, VINSPEQ</p>
              </div>
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
}
