import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { getService, INDUSTRIES, type Industry } from '@/data/site';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { TLink } from '@/components/layout/PageTransition';
import { GlobalPresence } from '@/components/home/GlobalPresence';
import { Iso } from '@/components/iso';
import { Chip } from '@/components/ui/Brand';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';
import { getLenis } from '@/lib/motion/useLenis';
import { cn } from '@/lib/utils';

function IndustryRow({ ind, i }: { ind: Industry; i: number }) {
  const flip = i % 2 === 1;
  return (
    <li id={ind.slug} data-row="" className="scroll-mt-28">
      <article className={cn('grid items-center gap-8 rounded-[20px] border border-steel-300 bg-white p-6 md:grid-cols-[0.8fr_1.2fr] md:p-10', flip && 'md:grid-cols-[1.2fr_0.8fr]')}>
        <div data-wipe="" className={cn('relative overflow-hidden rounded-brand border border-ink/10 bg-[#f7f7f5] p-6', flip && 'md:order-2')}>
          <div className="bp-grid bp-grid--light" aria-hidden="true" />
          <Iso name={ind.iso} className="relative mx-auto h-48 w-auto md:h-56" />
        </div>
        <div>
          <p className="font-display text-[12px] font-bold tracking-[0.2em] text-muted">{String(i + 1).padStart(2, '0')} / {String(INDUSTRIES.length).padStart(2, '0')}</p>
          <h3 className="mt-3 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-extrabold uppercase leading-tight text-navy-900">{ind.title}</h3>
          <p className="mt-4 max-w-prose text-[16.5px] leading-relaxed text-muted">{ind.text}</p>
          <p className="mt-6 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-navy-900">Key services</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ind.services.map((slug) => (
              <li key={slug}>
                <TLink to={`/services/${slug}`} className="rounded-full">
                  <Chip className="bg-steel-100 transition-colors hover:border-royal hover:text-royal">{getService(slug)!.title}</Chip>
                </TLink>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </li>
  );
}

function IndustryList() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const rows = [...ref.current!.querySelectorAll('[data-row]')];
    if (reduced) return void fadeOnly(rows, ref.current!);
    rows.forEach((row, i) => {
      gsap
        .timeline({ scrollTrigger: { trigger: row, start: 'top 85%', once: true } })
        .fromTo(row.querySelector('[data-wipe]'), { clipPath: desktop ? (i % 2 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)') : 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut' })
        .from(row.querySelectorAll('[data-wipe] svg > g'), { opacity: 0, y: -30, duration: 0.5, stagger: 0.06, ease: 'back.out(1.6)' }, 0.5)
        .from(row.querySelectorAll('h3, p, li'), { opacity: 0, y: 16, duration: 0.5, stagger: 0.04 }, 0.2);
    });
  });
  return (
    <Section ref={ref} variant="steel" aria-labelledby="ind-list-title">
      <div className="shell">
        <SectionHeader id="ind-list-title" eyebrow="Sectors" title="Six industries, one inspection standard" intro="Codes and equipment differ by sector. Our discipline — ITP-led, impartial, well documented — does not." />
        <ul className="mt-12 space-y-6">
          {INDUSTRIES.map((ind, i) => (
            <IndustryRow key={ind.slug} ind={ind} i={i} />
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function Industries() {
  const { hash } = useLocation();
  // Deep links (/industries#pharmaceuticals) land on their row once layout settles.
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (!el) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { offset: -100 });
      else el.scrollIntoView({ block: 'start' });
    }, 700);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Industries we serve"
        intro="From refineries to bottling lines, we inspect equipment where failure is expensive — and documentation matters as much as the hardware."
        iso="refinery"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
      />
      <IndustryList />
      <GlobalPresence variant="dark" divider="angle-r" from="steel" />
      <CtaBand />
    </>
  );
}
