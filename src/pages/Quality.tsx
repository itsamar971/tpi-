import { useRef } from 'react';
import { BRAND, COMPANY, ABOUT } from '@/data/site';
import { CODE_GROUPS, ISO_MEANING, OWN_CHECKS, QUALITY_INTRO } from '@/data/content';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { IsoClipboard } from '@/components/iso';
import { CheckIcon } from '@/components/icons/LineIcons';
import { IsoBadge } from '@/components/ui/Brand';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

function QualityPolicy() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const items = ref.current!.querySelectorAll('[data-qp]');
    if (reduced) return void fadeOnly(items, ref.current!);
    const tl = gsap
      .timeline({ scrollTrigger: { trigger: ref.current!.querySelector('ul'), start: 'top 82%', once: true } })
      .from(items, { opacity: 0, x: -24, duration: 0.6, stagger: 0.1 });
    const lines = ref.current!.querySelectorAll('[data-qp] [data-draw]');
    if (lines.length) tl.from(lines, { drawSVG: 0, duration: 0.4, stagger: 0.1 }, 0.3);
    const art = ref.current!.querySelector('[data-art]');
    if (art) tl.from(art, { opacity: 0, y: -30, duration: 0.8, ease: 'power3.out' }, 0);
  });
  return (
    <Section ref={ref} variant="light" aria-labelledby="qp-title">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <SectionHeader id="qp-title" eyebrow="Quality policy" title="ISO 9001:2015 quality management" intro={`${BRAND.legalName} operates a quality management system certified to ISO 9001:2015. ${QUALITY_INTRO} Our commitments:`} />
          <ul className="mt-8 space-y-4">
            {ABOUT.qualityPolicy.map((q) => (
              <li key={q} data-qp="" className="flex items-start gap-3 text-[16px] leading-relaxed text-ink">
                <CheckIcon className="mt-0.5 h-6 w-6 shrink-0" />
                {q}
              </li>
            ))}
          </ul>
          <IsoBadge tone="light" className="mt-10" />
        </div>
        <div data-art="" className="p-4 sm:p-10">
          <IsoClipboard className="h-auto w-full" />
        </div>
      </div>
    </Section>
  );
}

/** Certificates, with number, issuer and expiry once they are supplied. */
function Certificates() {
  return (
    <Section variant="steel" divider="rule" aria-labelledby="cert-title">
      <div className="shell">
        <SectionHeader id="cert-title" eyebrow="Certification" title="Certificates we hold" intro={ISO_MEANING} />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {COMPANY.certificates.map((c) => (
            <li key={c.name} className="border border-ink/10 bg-white p-6">
              <p className="font-display text-[20px] font-semibold text-navy-900">{c.name}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.scope}</p>
              {(c.number || c.issuer || c.expires) && (
                <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t border-ink/10 pt-4 text-[14px]">
                  {c.number && (<><dt className="text-muted">Certificate no.</dt><dd className="font-mono">{c.number}</dd></>)}
                  {c.issuer && (<><dt className="text-muted">Issued by</dt><dd>{c.issuer}</dd></>)}
                  {c.expires && (<><dt className="text-muted">Valid until</dt><dd className="tabular-nums">{c.expires}</dd></>)}
                </dl>
              )}
            </li>
          ))}
        </ul>
        {COMPANY.qualifications.length > 0 && (
          <div className="mt-12">
            <h3 className="font-display text-[18px] font-semibold text-navy-900">Inspector qualifications</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {COMPANY.qualifications.map((q) => (
                <li key={q} className="border border-ink/15 bg-white px-3 py-1.5 font-mono text-[13px]">{q}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}

/** Every code named on the industry pages, collected in one list. */
function Codes() {
  return (
    <Section variant="light" divider="rule" aria-labelledby="codes-title">
      <div className="shell">
        <SectionHeader
          id="codes-title"
          eyebrow="Codes and standards"
          title="We inspect against your purchase order"
          intro="The governing document is always the one in your order and the agreed ITP. These are the codes we meet most often across our industries."
        />
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {CODE_GROUPS.map((g) => (
            <div key={g.title} className="border-t border-ink/15 pt-5">
              <h3 className="font-display text-[16px] font-semibold text-navy-900">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.codes.map((c) => (
                  <li key={c} className="border border-ink/15 px-3 py-1.5 font-mono text-[13px] text-ink">{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** How our own work is checked. Hidden until the owner supplies it. */
function OwnChecks() {
  if (!OWN_CHECKS.length) return null;
  return (
    <Section variant="steel" divider="rule" aria-labelledby="own-title">
      <div className="shell">
        <SectionHeader id="own-title" eyebrow="Our own checks" title="How we check our own work" />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {OWN_CHECKS.map((c) => (
            <li key={c.title} className="border border-ink/10 bg-white p-6">
              <h3 className="font-display text-[17px] font-semibold text-navy-900">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function Quality() {
  return (
    <>
      <PageHero
        eyebrow="Accreditations & quality"
        title="Our own work is inspected too"
        intro="We run a quality management system certified to ISO 9001:2015. Every inspection is planned, recorded and reviewed before the report leaves us."
        iso="clipboard"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Accreditations & quality' }]}
      >
        <IsoBadge tone="light" className="mt-8" />
      </PageHero>
      <QualityPolicy />
      <Certificates />
      <Codes />
      <OwnChecks />
      <CtaBand />
    </>
  );
}
