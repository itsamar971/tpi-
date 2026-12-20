import { COUNTRY_COUNT, PLACES, REGIONS } from '@/data/locations';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { TLink } from '@/components/layout/PageTransition';
import { WorldMap } from '@/components/home/WorldMap';
import { Arrow } from '@/components/ui/Button';

/**
 * The dotted world map with a heading. `full` adds the locations grouped by region,
 * which is also the text version of the map for search engines and screen readers.
 */
export function WhereWeWork({ variant = 'light', divider = 'rule', full = false }: { variant?: Variant; divider?: DividerType; full?: boolean }) {
  const sites = PLACES.filter((p) => !p.office);
  return (
    <Section variant={variant} divider={divider} aria-labelledby="where-title">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            id="where-title"
            eyebrow="Where we work"
            title="Two offices, inspectors at vendors worldwide"
            intro={`Coordinated from Hyderabad and Melbourne, we inspect at vendor works in ${COUNTRY_COUNT} countries, from Houston to Auckland.`}
          />
          {!full && (
            <TLink to="/about/locations" className="group inline-flex shrink-0 items-center gap-2 font-display text-[14px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              All locations <Arrow />
            </TLink>
          )}
        </div>

        <WorldMap className="mt-12" />

        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-white bg-royal ring-1 ring-royal/40" aria-hidden="true" /> Office
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" /> Inspection location
          </span>
          <span className="hidden sm:inline">Hover or focus a dot for its name.</span>
        </p>

        {full && (
          <div className="mt-14 grid gap-x-8 gap-y-10 border-t border-ink/15 pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {REGIONS.map((r) => (
              <div key={r}>
                <h3 className="font-display text-[15px] font-semibold text-navy-900">{r}</h3>
                <ul className="mt-3 space-y-1.5 text-[14px] text-muted">
                  {PLACES.filter((p) => p.region === r).map((p) => (
                    <li key={p.city}>
                      <span className={p.office ? 'font-semibold text-ink' : 'text-ink'}>{p.city}</span>, {p.country}
                      {p.office && <span className="text-royal"> · office</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        {!full && <p className="sr-only">Inspection locations: {sites.map((s) => `${s.city}, ${s.country}`).join('; ')}.</p>}
      </div>
    </Section>
  );
}
