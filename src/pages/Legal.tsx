import { LEGAL_UPDATED, PRIVACY, TERMS, type LegalSection } from '@/data/legal';
import { TLink } from '@/components/layout/PageTransition';

/** A plain document page: no hero art, numbered sections, one reading column with a contents list. */
function LegalPage({ title, intro, sections, other }: { title: string; intro: string; sections: LegalSection[]; other: { to: string; label: string } }) {
  const id = (i: number) => `s${i + 1}`;
  return (
    <div className="bg-white pb-24 pt-[calc(var(--header-h)+20px)] md:pt-[calc(var(--header-h)+12px)]">
      <div className="shell grid gap-12 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:self-start">
          <nav aria-label="On this page">
            <p className="font-display text-[13px] font-semibold text-muted">On this page</p>
            <ol className="mt-4 space-y-2 text-[14px]">
              {sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#${id(i)}`} className="text-ink/70 hover:text-ink">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="max-w-[720px]">
          <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
            <TLink to="/" className="hover:text-ink">
              Home
            </TLink>{' '}
            / <span className="text-ink">{title}</span>
          </nav>
          <h1 id="page-title" tabIndex={-1} className="mt-6 text-[clamp(2rem,4vw,3rem)] leading-tight outline-none">
            {title}
          </h1>
          <p className="mt-3 text-[14px] text-muted">Last updated {LEGAL_UPDATED}</p>
          <p className="mt-6 text-[17px] leading-relaxed text-ink">{intro}</p>

          {sections.map((s, i) => (
            <section key={s.title} id={id(i)} className="mt-12 scroll-mt-28 border-t border-ink/10 pt-8">
              <h2 className="flex items-baseline gap-3 font-display text-[20px] font-semibold text-navy-900">
                <span className="font-mono text-[13px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 32)} className="mt-4 text-[16px] leading-relaxed text-ink/80">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <p className="mt-16 border-t border-ink/10 pt-8 text-[15px] text-muted">
            See also the{' '}
            <TLink to={other.to} className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              {other.label}
            </TLink>
            .
          </p>
        </article>
      </div>
    </div>
  );
}

export function Privacy() {
  return (
    <LegalPage
      title="Privacy notice"
      intro="This notice explains what personal data we collect through this website and our services, why we use it, who sees it and the rights you have. It is written to meet India’s Digital Personal Data Protection Act, 2023 and Australia’s Privacy Act 1988."
      sections={PRIVACY}
      other={{ to: '/terms', label: 'website terms' }}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Website terms"
      intro="These terms cover the use of this website. The inspection and expediting services themselves are covered by the quotation or agreement for each order."
      sections={TERMS}
      other={{ to: '/privacy', label: 'privacy notice' }}
    />
  );
}

export default Privacy;
