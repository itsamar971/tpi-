import { useRef } from 'react';
import { ABOUT, ABOUT_PAGES, COMPANY } from '@/data/site';
import { VALUES, WHO_WE_WORK_FOR } from '@/data/content';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { WhyUs } from '@/components/home/WhyUs';
import { Iso, IsoGlobe } from '@/components/iso';
import { TLink } from '@/components/layout/PageTransition';
import { LineIcon } from '@/components/icons/LineIcons';
import { Arrow } from '@/components/ui/Button';
import { IsoBadge } from '@/components/ui/Brand';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

function Overview() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const items = ref.current!.querySelectorAll('[data-ov]');
    if (reduced) return void fadeOnly(items, ref.current!);
    gsap.from(items, { opacity: 0, y: 30, duration: 0.8, stagger: 0.12, scrollTrigger: { trigger: ref.current!.querySelector('[data-ov]'), start: 'top 85%', once: true } });
    gsap.from(ref.current!.querySelector('[data-art]'), { opacity: 0, y: -30, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: ref.current!.querySelector('[data-art]'), start: 'top 80%', once: true } });
  });
  return (
    <Section ref={ref} variant="light" aria-labelledby="overview-title">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeader id="overview-title" eyebrow="Our story" title="Built to give buyers an impartial view" />
          {ABOUT.overview.map((p) => (
            <p key={p.slice(0, 20)} data-ov="" className="mt-6 max-w-prose text-[17px] leading-relaxed text-muted">
              {p}
            </p>
          ))}
          {COMPANY.founded && (
            <p data-ov="" className="mt-8 border-t border-steel-300 pt-6 font-display text-[15px] font-semibold text-navy-900">Founded {COMPANY.founded}</p>
          )}
        </div>
        <div data-art="" className="relative p-4 sm:p-10">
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
    cards.forEach((c, i) => {
      const tl = gsap
        .timeline({ scrollTrigger: { trigger: c, start: 'top 85%', once: true } })
        .from(c, { opacity: 0, x: desktop ? (i ? 60 : -60) : 0, y: desktop ? 0 : 30, duration: 0.9, ease: 'power3.out' });
      const lines = c.querySelectorAll('[data-draw]');
      if (lines.length) tl.from(lines, { drawSVG: 0, duration: 0.9 }, 0.3);
    });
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
                <h3 className="mt-6 font-display text-2xl font-semibold">Our {c.k}</h3>
                <p className={`mt-4 text-[17px] leading-relaxed ${i ? 'text-white/75' : 'text-muted'}`}>{c.text}</p>
              </div>
            </article>
          ))}
        </div>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <li key={v.title} data-mv="" className="border-t border-ink/20 pt-5">
              <h3 className="font-display text-[18px] font-semibold text-navy-900">{v.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** The kinds of client we work for, one line each. */
function WhoFor() {
  return (
    <Section variant="light" divider="rule" aria-labelledby="who-title">
      <div className="shell">
        <SectionHeader id="who-title" eyebrow="Who we work for" title="Buyers who need to know before it ships" />
        <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {WHO_WE_WORK_FOR.map((w, i) => (
            <li key={w.title} className="flex gap-5 border-t border-ink/15 pt-6">
              <span className="font-mono text-[13px] text-muted">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-[18px] font-semibold text-navy-900">{w.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{w.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Leadership() {
  // Hidden until real names and credentials are supplied in COMPANY.leadership.
  if (!COMPANY.leadership.length) return null;
  return (
    <Section variant="light" divider="rule" aria-labelledby="lead-title">
      <div className="shell">
        <SectionHeader id="lead-title" eyebrow="Leadership" title="The people accountable for every report" />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY.leadership.map((p) => (
            <li key={p.name} className="border border-ink/10 p-6">
              <p className="font-display text-[18px] font-semibold text-navy-900">{p.name}</p>
              <p className="mt-1 text-[14px] text-muted">{p.role}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink">{p.bio}</p>
              {p.credentials.length > 0 && <p className="mt-4 font-mono text-[12px] text-muted">{p.credentials.join(' · ')}</p>}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Links to the other two company pages. */
function MoreAbout() {
  return (
    <Section variant="steel" divider="rule" aria-labelledby="more-title">
      <div className="shell">
        <h2 id="more-title" className="font-display text-h3 font-semibold text-navy-900">More about VINSPEQ</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {ABOUT_PAGES.slice(1).map((p) => (
            <li key={p.to}>
              <TLink to={p.to} className="group flex h-full items-center gap-6 border border-ink/10 bg-white p-6 transition-colors hover:border-ink/40">
                <span className="grid h-24 w-24 shrink-0 place-items-center bg-[#f7f7f5] p-2">
                  <Iso name={p.iso} compact className="h-full w-full" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-[19px] font-semibold text-navy-900">{p.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-muted">{p.text}</span>
                </span>
                <Arrow className="text-ink" />
              </TLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="An inspection company with no stake in the outcome" intro={ABOUT.intro} iso="inspector" crumbs={[{ label: 'Home', to: '/' }, { label: 'About us' }]}>
        <IsoBadge tone="light" className="mt-8" />
      </PageHero>
      <Overview />
      <MissionVision />
      <WhyUs variant="dark" divider="notch" from="steel" eyebrow="Independence" title="How we stay impartial" intro="What you can hold us to on every order." />
      <WhoFor />
      <Leadership />
      <MoreAbout />
      <CtaBand />
    </>
  );
}
