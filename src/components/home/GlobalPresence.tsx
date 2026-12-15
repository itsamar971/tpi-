import { useRef } from 'react';
import { BRAND, OFFICES } from '@/data/site';
import { IsoGlobe } from '@/components/iso';
import { GLOBE_PERIOD } from '@/components/iso/IsoGlobe';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { fadeOnly, gsap, ScrollTrigger, useGsap } from '@/lib/gsap';

/** GLOBAL PRESENCE — globe facets loop (rotation), HYD↔MEL arc draws, pins pulse, office cards slide in. */
export function GlobalPresence({ divider = 'angle', from = 'steel', variant = 'dark' }: { divider?: DividerType; from?: Variant; variant?: Variant }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced, desktop }) => {
    const root = ref.current!;
    const cards = root.querySelectorAll('[data-office]');
    if (reduced) return void fadeOnly([root.querySelector('[data-globe]')!, ...cards], root);
    const spin = gsap.to(root.querySelector('[data-part="spin"]'), { x: -GLOBE_PERIOD, duration: desktop ? 36 : 50, ease: 'none', repeat: -1, paused: true });
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: 'top 70%', once: true } })
      .from(root.querySelector('[data-globe]'), { opacity: 0, scale: 0.85, rotate: -8, duration: 1.1, ease: 'power3.out' })
      .from(root.querySelectorAll('[data-part="pin"]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.2, ease: 'back.out(3)' }, '-=0.4')
      .from(root.querySelector('[data-part="arc"]'), { drawSVG: 0, duration: 1.2, ease: 'power2.inOut' }, '-=0.3')
      .from(cards, { opacity: 0, x: desktop ? 60 : 0, y: desktop ? 0 : 24, duration: 0.8, stagger: 0.15 }, 0.3);
    const pulse = gsap.fromTo(
      root.querySelectorAll('[data-pulse]'),
      { scale: 1, opacity: 0.5, transformOrigin: '50% 50%' },
      { scale: 2.6, opacity: 0, duration: 1.8, repeat: -1, stagger: 0.9, ease: 'power1.out', paused: true },
    );
    // Ambient loops only run while the section is on screen.
    ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (s) => [spin, pulse].forEach((t) => (s.isActive ? t.play() : t.pause())),
    });
  });

  return (
    <Section ref={ref} variant={variant} divider={divider} from={from} aria-labelledby="presence-title">
      <div className="shell grid items-center gap-14 lg:grid-cols-2">
        <div data-globe="" className="mx-auto w-full max-w-[460px] lg:order-1">
          <IsoGlobe className="h-auto w-full" />
        </div>
        <div className="lg:order-2">
          <SectionHeader id="presence-title" eyebrow="Global presence" title="Two hubs. Vendors worldwide." intro="Coordinated from Hyderabad and Melbourne, our inspectors reach supplier facilities across India, Australia and the markets our clients source from." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {OFFICES.map((o) => (
              <address key={o.id} data-office="" className="rounded-brand border border-white/10 bg-white/[0.04] p-6 not-italic">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-gold">{o.country}</p>
                <p className="mt-2 font-display text-xl font-extrabold">{o.city}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-white/70">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </p>
              </address>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-white/60">
            Email{' '}
            <a href={`mailto:${BRAND.email}`} className="font-semibold text-white underline decoration-gold underline-offset-4 hover:text-gold">
              {BRAND.email}
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}
