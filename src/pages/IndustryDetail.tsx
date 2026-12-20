import { useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { getIndustry, getService, INDUSTRIES, type Industry } from '@/data/site';
import { INDUSTRY_COPY } from '@/data/content';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { TLink } from '@/components/layout/PageTransition';
import { ServiceCard } from '@/components/home/ServicesGrid';
import { CheckIcon } from '@/components/icons/LineIcons';
import { Iso } from '@/components/iso';
import { Arrow, Button } from '@/components/ui/Button';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

function Equipment({ ind }: { ind: Industry }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(
    ref,
    ({ reduced }) => {
      const items = ref.current!.querySelectorAll('[data-eq]');
      if (reduced) return void fadeOnly(items, ref.current!);
      gsap.from(items, { opacity: 0, x: -20, duration: 0.5, stagger: 0.07, scrollTrigger: { trigger: items[0], start: 'top 85%', once: true } });
    },
    [ind.slug],
  );
  return (
    <Section ref={ref} variant="light" aria-labelledby="eq-title">
      <div className="shell grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeader id="eq-title" eyebrow="What we inspect" title={`Equipment we see in ${ind.title.toLowerCase()}`} />
          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {ind.equipment.map((e) => (
              <li key={e} data-eq="" className="flex items-start gap-4 py-4">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0" />
                <span>
                  <span className="block text-[16px] text-ink">{e}</span>
                  {INDUSTRY_COPY[ind.slug]?.checks[e] && <span className="mt-1 block text-[14px] leading-relaxed text-muted">We check: {INDUSTRY_COPY[ind.slug].checks[e]}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="self-start border border-ink/10 bg-steel-100 p-8 lg:mt-16">
          <p className="font-display text-[13px] font-semibold text-muted">Typical codes and standards</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ind.codes.map((c) => (
              <li key={c} data-eq="" className="border border-ink/15 bg-white px-3 py-1.5 font-mono text-[13px] text-ink">
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] leading-relaxed text-muted">We inspect against the code named in your purchase order and the ITP agreed with the vendor.</p>
        </aside>
      </div>
    </Section>
  );
}

/** Typical defects in this sector: general industry knowledge, not claims about past jobs. */
function Findings({ ind }: { ind: Industry }) {
  const c = INDUSTRY_COPY[ind.slug];
  if (!c) return null;
  return (
    <Section variant="navy" divider="rule" aria-labelledby="find-title">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader id="find-title" eyebrow="Common findings" title="What inspection catches in this sector" intro={c.risk} />
        <ol className="border-t border-white/15">
          {c.findings.map((f, i) => (
            <li key={f} className="flex gap-5 border-b border-white/15 py-4 text-[16px] text-white/85">
              <span className="font-mono text-[12px] leading-6 text-white/45">{String(i + 1).padStart(2, '0')}</span>
              {f}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function ServicesUsed({ ind }: { ind: Industry }) {
  const why = INDUSTRY_COPY[ind.slug]?.why ?? {};
  return (
    <Section variant="steel" divider="rule" aria-labelledby="used-title">
      <div className="shell">
        <SectionHeader id="used-title" eyebrow="Services used most" title="How clients in this sector use us" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ind.services.map((slug, i) => (
            <ServiceCard key={slug} s={getService(slug)!} index={i} />
          ))}
        </ul>
        {Object.keys(why).length > 0 && (
          <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-ink/15 pt-8 md:grid-cols-2">
            {ind.services.filter((slug) => why[slug]).map((slug) => (
              <div key={slug}>
                <dt className="font-display text-[15px] font-semibold text-navy-900">{getService(slug)!.title}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-muted">{why[slug]}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Section>
  );
}

function OtherIndustries({ ind }: { ind: Industry }) {
  return (
    <Section variant="light" divider="rule" aria-labelledby="other-title">
      <div className="shell">
        <h2 id="other-title" className="font-display text-h3 font-semibold text-navy-900">Other industries</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES.filter((i) => i.slug !== ind.slug).map((i) => (
            <li key={i.slug}>
              <TLink to={`/industries/${i.slug}`} className="group flex h-full items-center gap-3 border border-ink/10 p-3 transition-colors hover:border-ink/40">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#f7f7f5] p-1.5">
                  <Iso name={i.iso} compact className="h-full w-full" />
                </span>
                <span className="font-display text-[14px] font-semibold leading-snug text-navy-900">{i.title}</span>
              </TLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function IndustryDetail() {
  const { slug = '' } = useParams();
  const ind = getIndustry(slug);
  if (!ind) return <Navigate to="/industries" replace />;
  return (
    <>
      <PageHero eyebrow="Industry" title={ind.title} intro={`${ind.text} ${INDUSTRY_COPY[ind.slug]?.intro2 ?? ''}`.trim()} iso={ind.iso} crumbs={[{ label: 'Home', to: '/' }, { label: 'Industries', to: '/industries' }, { label: ind.title }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <TLink to="/contact">
              Request inspection <Arrow />
            </TLink>
          </Button>
          <Button asChild size="lg" variant="outline-dark">
            <TLink to="/sample-report">See a sample report</TLink>
          </Button>
        </div>
      </PageHero>
      <Equipment ind={ind} />
      <Findings ind={ind} />
      <ServicesUsed ind={ind} />
      <OtherIndustries ind={ind} />
      <CtaBand headline={`Equipment for a ${ind.title.toLowerCase()} project?`} />
    </>
  );
}
