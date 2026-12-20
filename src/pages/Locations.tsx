import { OFFICES } from '@/data/site';
import { CONTACT_FACTS, TIME_ZONES } from '@/data/content';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { WhereWeWork } from '@/components/home/WhereWeWork';
import { Arrow } from '@/components/ui/Button';

/** Directions to each office. */
function Directions() {
  return (
    <Section variant="steel" divider="rule" aria-labelledby="dir-title">
      <div className="shell">
        <SectionHeader id="dir-title" eyebrow="Visit us" title="Find our offices" intro={[TIME_ZONES, CONTACT_FACTS.officeHours && `Office hours: ${CONTACT_FACTS.officeHours}.`, CONTACT_FACTS.coverage].filter(Boolean).join(' ')} />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {OFFICES.map((o) => (
            <li key={o.id} className="flex flex-col border border-ink/10 bg-white p-6">
              <p className="font-display text-[13px] font-semibold text-muted">{o.country}</p>
              <p className="mt-1 font-display text-[22px] font-semibold text-navy-900">{o.city}</p>
              <address className="mt-4 flex-1 text-[15px] not-italic leading-relaxed text-muted">
                {o.lines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="group mt-6 inline-flex items-center gap-2 font-display text-[13px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
              >
                Open in Google Maps <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function Locations() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Two offices, inspectors where your vendors are"
        intro="We coordinate every inspection from Hyderabad and Melbourne and send qualified inspectors to supplier works and project sites."
        iso="globe"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Locations' }]}
      />
      <WhereWeWork variant="light" divider="none" full />
      <Directions />
      <CtaBand />
    </>
  );
}
