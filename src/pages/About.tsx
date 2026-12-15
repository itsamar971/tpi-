import { useRef } from 'react';
import { ABOUT, BRAND, STATS } from '@/data/site';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { WhyUs } from '@/components/home/WhyUs';
import { IsoClipboard, IsoGlobe } from '@/components/iso';
import { CheckIcon, LineIcon } from '@/components/icons/LineIcons';
import { IsoBadge } from '@/components/ui/Brand';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

function Overview() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const items = ref.current!.querySelectorAll('[data-ov]');
    if (reduced) return void fadeOnly(items, ref.current!);
    gsap.from(items, { opacity: 0, y: 30, duration: 0.8, stagger: 0.12, scrollTrigger: { trigger: ref.current!.querySelector('[data-ov]'), start: 'top 85%', once: true } });
    gsap.from(ref.current!.querySelectorAll('[data-art] svg > g'), { opacity: 0, y: -40, duration: 0.7, stagger: 0.1, ease: 'back.out(1.6)', scrollTrigger: { trigger: ref.current!.querySelector('[data-art]'), start: 'top 80%', once: true } });
  });
  return (
    <Section ref={ref} variant="light" aria-labelledby="overview-title">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeader id="overview-title" eyebrow="Company overview" title="Built to give buyers an impartial view" />
          {ABOUT.overview.map((p) => (
            <p key={p.slice(0, 20)} data-ov="" className="mt-6 max-w-prose text-[17px] leading-relaxed text-muted">
              {p}
            </p>
          ))}
          <dl data-ov="" className="mt-10 grid grid-cols-2 gap-6 border-t border-steel-300 pt-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="text-[13px] text-muted">{s.label}</dt>
                <dd className="order-first font-display text-3xl font-extrabold text-navy-900">
                  {s.value}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[12px] text-muted">Figures shown are placeholders pending confirmation.</p>
        </div>
        <div data-art="" className="relative rounded-[28px] border border-ink/10 bg-[#f7f7f5] p-10">
          <div className="bp-grid bp-grid--light rounded-[28px]" aria-hidden="true" />
          <IsoGlobe className="relative h-auto w-full" />
        </div>
      </div>
    </Section>
  );
}

function MissionVision() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const cards = ref.current!.querySelectorAll('[data-mv]');
    if (reduced) return void fadeOnly(cards, ref.current!);
    cards.forEach((c, i) =>
      gsap
        .timeline({ scrollTrigger: { trigger: c, start: 'top 85%', once: true } })
        .from(c, { opacity: 0, x: desktop ? (i ? 60 : -60) : 0, y: desktop ? 0 : 30, duration: 0.9, ease: 'power3.out' })
        .from(c.querySelectorAll('[data-draw]'), { drawSVG: 0, duration: 0.9 }, 0.3),
    );
  });
  const cards = [
    { k: 'Mission', icon: 'shield' as const, text: ABOUT.mission },
    { k: 'Vision', icon: 'globe' as const, text: ABOUT.vision },
  ];
  return (
    <Section ref={ref} variant="steel" divider="angle" from="light" aria-labelledby="mv-title">
      <div className="shell">
        <SectionHeader id="mv-title" eyebrow="Mission & vision" title="What we’re here to do" align="center" className="mx-auto" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <article key={c.k} data-mv="" className={`relative overflow-hidden rounded-brand p-8 md:p-10 ${i ? 'bg-navy-900 text-white' : 'bg-white shadow-soft'}`}>
              {i === 1 && <div className="bp-grid" aria-hidden="true" />}
              <div className="relative">
                <span className={`grid h-14 w-14 place-items-center rounded-[12px] ${i ? 'bg-white/[0.06] text-white' : 'bg-[#f4f4f1] text-ink'}`}>
                  <LineIcon name={c.icon} className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold uppercase">Our {c.k}</h3>
                <p className={`mt-4 text-[17px] leading-relaxed ${i ? 'text-white/75' : 'text-muted'}`}>{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

function QualityPolicy() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const items = ref.current!.querySelectorAll('[data-qp]');
    if (reduced) return void fadeOnly(items, ref.current!);
    gsap
      .timeline({ scrollTrigger: { trigger: ref.current!.querySelector('ul'), start: 'top 82%', once: true } })
      .from(items, { opacity: 0, x: -24, duration: 0.6, stagger: 0.1 })
      .from(ref.current!.querySelectorAll('[data-qp] [data-draw]'), { drawSVG: 0, duration: 0.4, stagger: 0.1 }, 0.3)
      .from(ref.current!.querySelectorAll('[data-art] svg > g'), { opacity: 0, y: -40, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' }, 0);
  });
  return (
    <Section ref={ref} variant="light" divider="rule" aria-labelledby="qp-title">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <SectionHeader id="qp-title" eyebrow="Quality policy" title="ISO 9001:2015 quality management" intro={`${BRAND.legalName} operates a quality management system certified to ISO 9001:2015. Our commitments:`} />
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
        <div data-art="" className="rounded-[28px] bg-steel-100 p-10">
          <IsoClipboard className="h-auto w-full" />
        </div>
      </div>
    </Section>
  );
}

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Independent inspection you can rely on" intro={ABOUT.intro} iso="inspector" crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}>
        <IsoBadge tone="light" className="mt-8" />
      </PageHero>
      <Overview />
      <MissionVision />
      <WhyUs variant="dark" divider="notch" from="steel" />
      <QualityPolicy />
      <CtaBand />
    </>
  );
}
