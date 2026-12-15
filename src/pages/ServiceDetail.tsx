import { useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { getIndustry, getService, type Service } from '@/data/site';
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
        </div>
        {s.subServices ? (
          <ul className="space-y-4 lg:pt-16">
            {s.subServices.map((sub) => (
              <li key={sub.title} data-o="" className="rounded-brand border-l-4 border-gold bg-steel-100 p-6">
                <h3 className="font-display text-[17px] font-bold text-navy-900">{sub.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{sub.text}</p>
              </li>
            ))}
          </ul>
        ) : (
          <aside data-o="" className="relative self-start overflow-hidden rounded-brand bg-navy-900 p-8 text-white lg:mt-16">
            <div className="bp-grid" aria-hidden="true" />
            <p className="eyebrow relative !text-gold">At a glance</p>
            <p className="relative mt-4 font-display text-xl font-bold leading-snug">{s.short}</p>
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
    <Section ref={ref} variant="steel" divider="angle-r" from="light" aria-labelledby="del-title">
      <div className="shell">
        <SectionHeader id="del-title" eyebrow="Scope" title="What we inspect & deliver" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d) => (
            <li key={d} data-d="" className="flex items-start gap-4 rounded-brand bg-white p-6 shadow-soft">
              <CheckIcon className="mt-0.5 h-6 w-6 shrink-0" />
              <span className="text-[15.5px] font-medium leading-relaxed text-ink">{d}</span>
            </li>
          ))}
        </ul>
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
    <Section ref={ref} variant="navy" divider="notch" from="steel" aria-labelledby="mp-title">
      <div className="shell">
        <SectionHeader id="mp-title" eyebrow="How we deliver it" title="Four steps, every time" />
        <div className="relative mt-12">
          <div data-mline="" className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-gold md:bottom-auto md:left-0 md:right-0 md:top-[19px] md:h-[2px] md:w-auto md:origin-left" aria-hidden="true" />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {s.process.map((p, i) => (
            <li key={p.title} data-ms="" className="relative pl-16 md:pl-0 md:pt-16">
              <span data-n="" className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-white/30 bg-navy-900 font-display text-[13px] font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="font-display text-[18px] font-bold uppercase">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{p.text}</p>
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
                <TLink to={`/industries#${slug}`} className="rounded-full">
                  <Chip className="px-4 py-2 text-[14px] transition-colors hover:border-royal hover:text-royal">{ind.title}</Chip>
                </TLink>
              </li>
            );
          })}
        </ul>
        <h2 className="mt-16 font-display text-h3 font-extrabold uppercase text-navy-900">Related services</h2>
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
      <Deliverables s={s} />
      <MiniProcess s={s} />
      <IndustriesAndRelated s={s} />
      <CtaBand headline={`Need ${s.title.replace(/\s*\(.*\)/, '')} support?`} to={`/contact?service=${s.slug}`} />
    </>
  );
}
