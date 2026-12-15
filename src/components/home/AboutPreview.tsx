import { useRef } from 'react';
import { ABOUT, STATS } from '@/data/site';
import { IsoFlange } from '@/components/iso';
import { C, S } from '@/components/iso/core';
import { Section, SectionHeader } from '@/components/layout/Section';
import { TLink } from '@/components/layout/PageTransition';
import { Arrow, Button } from '@/components/ui/Button';
import { IsoBadge } from '@/components/ui/Brand';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

const OPEN = 70; // caliper starts this many iso units open

/**
 * ABOUT PREVIEW — desktop: section pins and scrubs; the caliper jaw slides
 * closed along the flange while the dimension line draws. Mobile: same
 * scrub, no pin. Stats count up on enter.
 */
export function AboutPreview() {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, ({ desktop, reduced }) => {
    const root = ref.current!;
    const slide = root.querySelector('[data-part="caliper-slide"]');
    const dim = root.querySelectorAll('[data-part="dimension"] polyline');
    const nums = root.querySelectorAll<HTMLElement>('[data-count]');

    const count = () =>
      nums.forEach((el) => {
        const to = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, { v: to, duration: reduced ? 0 : 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v).toString()) });
      });

    if (reduced) {
      fadeOnly(root.querySelectorAll('[data-stat], [data-art]'), root);
      nums.forEach((el) => (el.textContent = el.dataset.count!));
      return;
    }

    nums.forEach((el) => (el.textContent = '0'));
    gsap.from(root.querySelectorAll('[data-stat]'), {
      opacity: 0,
      y: 30,
      duration: 0.7,
      stagger: 0.1,
      scrollTrigger: { trigger: root.querySelector('[data-stats]'), start: 'top 85%', once: true, onEnter: count },
    });

    gsap.from(root.querySelector('[data-art]'), { opacity: 0, scale: 0.92, duration: 1, scrollTrigger: { trigger: root, start: 'top 75%', once: true } });

    gsap
      .timeline({
        scrollTrigger: desktop
          ? { trigger: root.querySelector('[data-pin]'), start: 'center center', end: '+=90%', pin: true, scrub: 0.6 }
          : { trigger: root.querySelector('[data-art]'), start: 'top 85%', end: 'bottom 40%', scrub: 0.6 },
      })
      .fromTo(slide, { x: OPEN * C, y: OPEN * S }, { x: 0, y: 0, ease: 'none', duration: 1 })
      .from(dim, { drawSVG: '50% 50%', ease: 'none', duration: 0.6 }, 0.4)
      .from(root.querySelector('[data-readout]'), { opacity: 0, y: 10, duration: 0.3 }, 0.7);
  });

  return (
    <Section ref={ref} variant="light" divider="angle" from="navy" aria-labelledby="about-preview-title">
      <div data-pin="" className="shell grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeader id="about-preview-title" eyebrow="About VINSPEQ" title="Your independent eyes at the vendor’s works" intro={ABOUT.intro} />
          <div data-stats="" className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-steel-300 pt-8">
            {STATS.map((s) => (
              <div key={s.label} data-stat="">
                <p className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none text-navy-900">
                  <span data-count={s.value} className="tnum">
                    {s.value}
                  </span>
                  <span className="text-royal">{s.suffix}</span>
                </p>
                <p className="mt-2 text-[14px] text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-muted">Figures shown are placeholders pending confirmation.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild variant="navy" size="lg">
              <TLink to="/about">
                More about us <Arrow />
              </TLink>
            </Button>
            <IsoBadge tone="light" />
          </div>
        </div>

        <div data-art="" className="relative">
          <div className="absolute inset-0 -z-10 rounded-[28px] bg-steel-100" aria-hidden="true">
            <div className="bp-grid bp-grid--light rounded-[28px]" />
          </div>
          <div className="px-4 py-10 sm:px-10">
            <IsoFlange className="h-auto w-full" />
          </div>
          <div data-readout="" className="absolute bottom-5 right-5 rounded-[10px] bg-navy-900 px-4 py-2.5 text-white shadow-soft">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Dimensional check</p>
            <p className="mt-0.5 font-display text-[15px] font-bold tnum">OD within tolerance ✓</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
