import { useRef } from 'react';
import { getService } from '@/data/site';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/layout/Section';
import { CtaBand } from '@/components/layout/CtaBand';
import { TLink } from '@/components/layout/PageTransition';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { Process } from '@/components/home/Process';
import { Iso } from '@/components/iso';
import { Arrow, Button } from '@/components/ui/Button';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

function FeaturedTpi() {
  const s = getService('third-party-inspection')!;
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const subs = ref.current!.querySelectorAll('[data-sub]');
    if (reduced) return void fadeOnly(subs, ref.current!);
    gsap
      .timeline({ scrollTrigger: { trigger: ref.current!.querySelector('[data-subs]'), start: 'top 82%', once: true } })
      .from(subs, { opacity: 0, y: desktop ? 50 : 24, rotateX: desktop ? -25 : 0, transformPerspective: 800, transformOrigin: '50% 0%', duration: 0.8, stagger: 0.12, ease: 'power3.out' })
      .from(ref.current!.querySelectorAll('[data-sub] [data-ico]'), { scale: 0.6, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, 0.3);
  });
  return (
    <Section ref={ref} variant="light" aria-labelledby="featured-title">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <SectionHeader id="featured-title" eyebrow="Featured service" title={s.title} intro={s.overview[0]} />
          <div className="lg:justify-self-end">
            <Button asChild variant="navy" size="lg">
              <TLink to={`/services/${s.slug}`}>
                Explore TPI <Arrow />
              </TLink>
            </Button>
          </div>
        </div>
        <ul data-subs="" className="mt-12 grid gap-5 md:grid-cols-3">
          {s.subServices!.map((sub, i) => (
            <li key={sub.title} data-sub="" className="relative overflow-hidden rounded-brand border border-steel-300 bg-white p-7">
              <span data-ico="" className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white font-display text-[14px] font-extrabold text-ink">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 font-display text-[18px] font-bold text-navy-900">{sub.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{sub.text}</p>
              <div className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 opacity-[0.12]" aria-hidden="true">
                <Iso name={(['flange', 'power', 'utprobe'] as const)[i]} compact className="h-full w-full" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Inspection, expediting & QA/QC services"
        intro="Independent verification at every stage — from vendor assessment and ITP review to stage inspection, FAT, NDT, expediting and final release."
        iso="factory"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />
      <FeaturedTpi />
      <ServicesGrid variant="steel" divider="angle" from="light" eyebrow="All services" title="Choose the service you need" intro="Each service can be ordered on its own or combined into a single inspection programme." />
      <Process variant="light" divider="notch" from="steel" />
      <CtaBand />
    </>
  );
}
