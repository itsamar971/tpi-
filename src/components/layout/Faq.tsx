import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';

/** Questions as native disclosure rows: keyboard and screen-reader friendly with no script. */
export function Faq({
  items,
  title = 'Common questions',
  variant = 'light',
  divider = 'rule',
  id = 'faq-title',
}: {
  items: { q: string; a: string }[];
  title?: string;
  variant?: Variant;
  divider?: DividerType;
  id?: string;
}) {
  return (
    <Section variant={variant} divider={divider} aria-labelledby={id}>
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader id={id} eyebrow="FAQ" title={title} />
        <ul className="border-t border-ink/15">
          {items.map((f) => (
            <li key={f.q} className="border-b border-ink/15">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[17px] font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </summary>
                <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-muted">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
