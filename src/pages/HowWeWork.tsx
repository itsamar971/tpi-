import { useRef } from 'react';
import { RECORDS } from '@/data/site';
import { POINT_LEGEND } from '@/data/sampleReport';
import { BEFORE_FIRST_VISIT, CONTACT_FACTS, POINT_EXAMPLES, RECORD_FORMAT } from '@/data/content';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { Process } from '@/components/home/Process';
import { SampleReportTeaser } from '@/components/home/SampleReportTeaser';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

/** Hold, witness and review points: how an ITP tells the inspector when to attend. */
function Points() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const items = ref.current!.querySelectorAll('[data-pt]');
    if (reduced) return void fadeOnly(items, ref.current!);
    gsap.from(items, { opacity: 0, y: 24, duration: 0.6, stagger: 0.1, scrollTrigger: { trigger: items[0], start: 'top 85%', once: true } });
  });
  return (
    <Section ref={ref} variant="steel" divider="rule" aria-labelledby="points-title">
      <div className="shell">
        <SectionHeader
          id="points-title"
          eyebrow="Inspection and test plan"
          title="The plan decides when we attend"
          intro="Before the first visit we agree the ITP with you and the vendor. Each activity carries a point that tells everyone what the inspector does there."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {POINT_LEGEND.map((p) => (
            <li key={p.k} data-pt="" className="border border-ink/10 bg-white p-6">
              <span className="grid h-10 w-10 place-items-center border border-ink font-mono text-[15px] font-semibold">{p.k}</span>
              <p className="mt-4 font-display text-[17px] font-semibold text-navy-900">{p.v.split(':')[0]}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.v.split(': ')[1].replace(/^./, (c) => c.toUpperCase())}.</p>
              <p className="mt-4 border-t border-ink/10 pt-4 text-[14px] leading-relaxed text-ink/80">{POINT_EXAMPLES[p.k]}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** The documents a client receives. */
function Records() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const items = ref.current!.querySelectorAll('[data-rec]');
    if (reduced) return void fadeOnly(items, ref.current!);
    gsap.from(items, { opacity: 0, y: 24, duration: 0.6, stagger: 0.08, scrollTrigger: { trigger: items[0], start: 'top 85%', once: true } });
  });
  return (
    <Section ref={ref} variant="light" divider="rule" aria-labelledby="records-title">
      <div className="shell">
        <SectionHeader
          id="records-title"
          eyebrow="What you receive"
          title="Four records, one format on every order"
          intro={CONTACT_FACTS.reportTurnaround ? `Reports are issued ${CONTACT_FACTS.reportTurnaround}.` : undefined}
        />
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {RECORDS.map((r, i) => (
            <li key={r.title} data-rec="" className="flex gap-5 border-t border-ink/15 pt-6">
              <span className="font-mono text-[13px] text-muted">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-[18px] font-semibold text-navy-900">{r.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{r.text}</p>
                {RECORD_FORMAT[r.title] && <p className="mt-2 font-mono text-[12px] text-ink/70">{RECORD_FORMAT[r.title]}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** What a client does before the first visit. */
function BeforeFirstVisit() {
  return (
    <Section variant="navy" divider="rule" aria-labelledby="before-title">
      <div className="shell">
        <SectionHeader id="before-title" eyebrow="Getting started" title="Before the first visit" intro="Four things that let the first inspection happen on the date the vendor gives." />
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {BEFORE_FIRST_VISIT.map((b, i) => (
            <li key={b.title} className="border border-white/15 p-6">
              <span className="font-mono text-[12px] text-white/50">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-display text-[17px] font-semibold text-white">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{b.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export default function HowWeWork() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="How an inspection runs"
        intro="One workflow for every order: agree the plan, attend the points that matter, report the facts and release only what meets the requirement."
        iso="clipboard"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'How we work' }]}
      />
      <Process variant="light" divider="none" detailed />
      <Points />
      <Records />
      <BeforeFirstVisit />
      <SampleReportTeaser variant="steel" divider="rule" title="Read a full sample report" />
      <CtaBand />
    </>
  );
}
