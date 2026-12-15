import { useRef } from 'react';
import { CTA } from '@/data/site';
import { TLink } from '@/components/layout/PageTransition';
import { Arrow } from '@/components/ui/Button';
import { gsap, SplitText, useGsap } from '@/lib/gsap';

/** CTA BAND — black panel sweeps across from the left, headline words rise (SplitText). */
export function CtaBand({ headline = CTA.headline, text = CTA.text, to = '/contact', button = CTA.button }: { headline?: string; text?: string; to?: string; button?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const root = ref.current!;
    if (reduced) {
      gsap.from(root.querySelector('[data-cta]'), { opacity: 0, duration: 0.6, scrollTrigger: { trigger: root, start: 'top 85%', once: true } });
      return;
    }
    const split = SplitText.create(root.querySelector('h2')!, { type: 'words', mask: 'words' });
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: 'top 80%', once: true } })
      .from(root.querySelector('[data-sweep]'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.9, ease: 'power4.inOut' })
      .from(split.words, { yPercent: 110, opacity: 0, duration: 0.7, stagger: 0.05, ease: 'power4.out' }, 0.5)
      .from(root.querySelectorAll('[data-cta-rest]'), { opacity: 0, y: 16, duration: 0.6, stagger: 0.08 }, 0.8);
    return () => split.revert();
  });

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-900" aria-labelledby="cta-title">
      <div data-sweep="" className="absolute inset-0 -z-10 bg-navy-950" aria-hidden="true">
        <div className="bp-grid" />
      </div>
      <div data-cta="" className="shell flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-[clamp(1.75rem,3.4vw,2.75rem)] uppercase leading-[1.05] text-white">
            {headline}
          </h2>
          <p data-cta-rest="" className="mt-4 text-[17px] text-white/70">
            {text}
          </p>
        </div>
        <div data-cta-rest="">
          <TLink
            to={to}
            className="group inline-flex h-14 items-center gap-3 rounded-[10px] bg-gold px-8 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-navy-950 focus-visible:outline-white"
          >
            {button} <Arrow />
          </TLink>
        </div>
      </div>
    </section>
  );
}
