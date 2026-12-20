import { useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { getIndustry, getService, type Service } from '@/data/site';
import { CLIENT_INPUTS, SERVICE_COPY } from '@/data/content';
import { Faq } from '@/components/layout/Faq';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { TLink } from '@/components/layout/PageTransition';
import { ServiceCard } from '@/components/home/ServicesGrid';
import { CheckIcon } from '@/components/icons/LineIcons';
import { Arrow, Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Brand';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

function Overview({ s }: { s: Service }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(
    ref,
    ({ reduced }) => {
      const els = ref.current!.querySelectorAll('[data-o]');
      if (reduced) return void fadeOnly(els, ref.current!);
      gsap.from(els, { opacity: 0, y: 26, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: ref.current!.querySelector('[data-o]'), start: 'top 85%', once: true } });
    },
    [s.slug],
  );
  return (
    <Section ref={ref} variant="light" aria-labelledby="ov-title">
      <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeader id="ov-title" eyebrow="Overview" title="What this service covers" />
          {s.overview.map((p) => (
            <p key={p.slice(0, 24)} data-o="" className="mt-6 max-w-prose text-[17px] leading-relaxed text-muted">
              {p}
            </p>
          ))}
          {SERVICE_COPY[s.slug] && (
            <p data-o="" className="mt-6 max-w-prose border-t border-ink/10 pt-6 text-[17px] leading-relaxed text-ink">
              {SERVICE_COPY[s.slug].problem}
            </p>
          )}
        </div>
        {s.subServices ? (
          <ul className="space-y-4 lg:pt-16">
            {s.subServices.map((sub) => (
              <li key={sub.title} data-o="" className="rounded-brand border border-ink/10 bg-steel-100 p-6">
                <h3 className="font-display text-[17px] font-semibold text-navy-900">{sub.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{sub.text}</p>
              </li>
            ))}
          </ul>
        ) : (
          <aside data-o="" className="relative self-start overflow-hidden rounded-brand bg-navy-900 p-8 text-white lg:mt-16">
            <div className="bp-grid" aria-hidden="true" />
            <p className="eyebrow relative">At a glance</p>
            <p className="relative mt-4 font-display text-xl font-semibold leading-snug">{s.short}</p>
            <Button asChild className="relative mt-6 bg-gold hover:bg-white hover:text-navy-950">
              <TLink to={`/contact?service=${s.slug}`}>
                Request this service <Arrow />
              </TLink>
            </Button>
          </aside>
        )}
      </div>
    </Section>
  );
}

function Deliverables({ s }: { s: Service }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(
    ref,
    ({ reduced }) => {
      const items = ref.current!.querySelectorAll('[data-d]');
      if (reduced) return void fadeOnly(items, ref.current!);
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current!.querySelector('ul'), start: 'top 85%', once: true } })
        .from(items, { opacity: 0, y: 24, scale: 0.97, duration: 0.6, stagger: 0.08 })
        .from(ref.current!.querySelectorAll('[data-d] [data-draw]'), { drawSVG: 0, duration: 0.4, stagger: 0.08 }, 0.25);
    },
    [s.slug],
  );
  return (
    <Section ref={ref} variant="light" divider="rule" aria-labelledby="del-title">
      <div className="shell">
        <SectionHeader id="del-title" eyebrow="Scope" title="What we inspect & deliver">
          <TLink to="/sample-report" className="group mt-5 inline-flex items-center gap-2 font-display text-[13px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            See a sample report <Arrow />
          </TLink>
        </SectionHeader>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d) => (
            <li key={d} data-d="" className="flex items-start gap-4 rounded-brand border border-ink/10 bg-white p-6">
              <CheckIcon className="mt-0.5 h-6 w-6 shrink-0" />
              <span className="text-[16px] font-medium leading-relaxed text-ink">{d}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12 grid gap-6 border-t border-ink/15 pt-8 md:grid-cols-[0.6fr_1.4fr]">
          <h3 className="font-display text-[18px] font-semibold text-navy-900">What we need from you</h3>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {CLIENT_INPUTS.map((c) => (
              <li key={c} data-d="" className="flex items-start gap-3 text-[15px] leading-relaxed text-ink">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-ink" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/** When a buyer typically orders this service, and the codes it is usually done to. */
function WhenAndCodes({ s }: { s: Service }) {
  const c = SERVICE_COPY[s.slug];
  const ref = useRef<HTMLElement>(null);
  useGsap(
    ref,
    ({ reduced }) => {
      const items = ref.current!.querySelectorAll('[data-w]');
      if (reduced) return void fadeOnly(items, ref.current!);
      gsap.from(items, { opacity: 0, x: -20, duration: 0.5, stagger: 0.07, scrollTrigger: { trigger: items[0], start: 'top 85%', once: true } });
    },
    [s.slug],
  );
  if (!c) return null;
  return (
    <Section ref={ref} variant="steel" divider="rule" aria-labelledby="when-title">
      <div className="shell grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeader id="when-title" eyebrow="When you need it" title="Situations where clients order this" />
          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {c.when.map((w) => (
              <li key={w} data-w="" className="flex items-start gap-4 py-4 text-[16px] leading-relaxed text-ink">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0" />
                {w}
              </li>
            ))}
          </ul>
        </div>
        <aside className="self-start border border-ink/10 bg-white p-8 lg:mt-16">
          <p className="font-display text-[13px] font-semibold text-muted">Codes and standards</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.codes.map((code) => (
              <li key={code} data-w="" className="border border-ink/15 bg-white px-3 py-1.5 font-mono text-[13px] text-ink">
                {code}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] leading-relaxed text-muted">The governing document is always the one named in your order and the agreed ITP.</p>
        </aside>
      </div>
    </Section>
  );
}

function MiniProcess({ s }: { s: Service }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(
    ref,
    ({ reduced, desktop }) => {
      const steps = ref.current!.querySelectorAll('[data-ms]');
      if (reduced) return void fadeOnly(steps, ref.current!);
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current!.querySelector('ol'), start: 'top 80%', once: true } })
        .fromTo(ref.current!.querySelector('[data-mline]'), desktop ? { scaleX: 0 } : { scaleY: 0 }, { scaleX: 1, scaleY: 1, duration: 1.2, ease: 'power2.inOut' })
        .from(steps, { opacity: 0, y: 30, duration: 0.6, stagger: 0.22 }, 0.1)
        .from(ref.current!.querySelectorAll('[data-ms] [data-n]'), { scale: 0, duration: 0.4, stagger: 0.22, ease: 'back.out(3)' }, 0.1);
    },
    [s.slug],
  );
  return (
    <Section ref={ref} variant="navy" divider="notch" from="light" aria-labelledby="mp-title">
      <div className="shell">
        <SectionHeader id="mp-title" eyebrow="How we deliver it" title="Four steps, every time" />
        <div className="relative mt-12">
          <div data-mline="" className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-gold md:bottom-auto md:left-0 md:right-0 md:top-[19px] md:h-[2px] md:w-auto md:origin-left" aria-hidden="true" />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {s.process.map((p, i) => (
            <li key={p.title} data-ms="" className="relative pl-16 md:pl-0 md:pt-16">
              <span data-n="" className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-white/30 bg-navy-900 font-display text-[13px] font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="font-display text-[18px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{SERVICE_COPY[s.slug]?.steps[i] ?? p.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

function IndustriesAndRelated({ s }: { s: Service }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(
    ref,
    ({ reduced }) => {
      const chips = ref.current!.querySelectorAll('[data-chip]');
      const cards = ref.current!.querySelectorAll('[data-card]');
      if (reduced) return void fadeOnly([...chips, ...cards], ref.current!);
      gsap.from(chips, { opacity: 0, scale: 0.8, duration: 0.45, stagger: 0.06, ease: 'back.out(2)', scrollTrigger: { trigger: chips[0], start: 'top 88%', once: true } });
      gsap.from(cards, { opacity: 0, y: 40, duration: 0.7, stagger: 0.1, scrollTrigger: { trigger: cards[0], start: 'top 88%', once: true } });
    },
    [s.slug],
  );
  return (
    <Section ref={ref} variant="light" divider="rule" aria-labelledby="ind-title">
      <div className="shell">
        <SectionHeader id="ind-title" eyebrow="Industries served" title="Where this service is used" />
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {s.industries.map((slug) => {
            const ind = getIndustry(slug)!;
            return (
              <li key={slug} data-chip="">
                <TLink to={`/industries/${slug}`} className="rounded-full">
                  <Chip className="px-4 py-2 text-[14px] transition-colors hover:border-royal hover:text-royal">{ind.title}</Chip>
                </TLink>
              </li>
            );
          })}
        </ul>
        <h2 className="mt-16 font-display text-h3 font-semibold text-navy-900">Related services</h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.related.map((slug, i) => (
            <ServiceCard key={slug} s={getService(slug)!} index={i} />
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function ServiceDetail() {
  const { slug = '' } = useParams();
  const s = getService(slug);
  if (!s) return <Navigate to="/services" replace />;
  return (
    <>
      <PageHero
        eyebrow="Service"
        title={s.title}
        intro={s.short}
        iso={s.iso}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: s.title }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <TLink to={`/contact?service=${s.slug}`}>
              Request Inspection <Arrow />
            </TLink>
          </Button>
          <Button asChild size="lg" variant="outline-dark">
            <TLink to="/services">All services</TLink>
          </Button>
        </div>
      </PageHero>
      <Overview s={s} />
      <WhenAndCodes s={s} />
      <Deliverables s={s} />
      <MiniProcess s={s} />
      <IndustriesAndRelated s={s} />
      {SERVICE_COPY[s.slug] && <Faq items={SERVICE_COPY[s.slug].faq} title={`Questions about ${s.title.replace(/\s*\(.*\)/, '')}`} variant="steel" />}
      <CtaBand headline={`Need ${s.title.replace(/\s*\(.*\)/, '')} support?`} to={`/contact?service=${s.slug}`} />
    </>
  );
}
