import { Fragment, useRef } from 'react';
import { BRAND, OFFICES } from '@/data/site';
import { HOME } from '@/data/content';
import { Arrow, Button } from '@/components/ui/Button';
import { TLink } from '@/components/layout/PageTransition';
import { gsap, SplitText, useGsap } from '@/lib/gsap';

/**
 * HERO — timeline:
 *  0.0  headline lines rise (SplitText, masked, stagger)
 *  0.5  sub-tagline → VERIFY | INSPECT | ASSURE words, gold dividers draw (DrawSVG)
 *  0.9  pitch, CTAs, badge, chips
 *  0.2  refinery assembles: plate → columns drop (bounce) → rack → pipes draw → building/tanks → flare glow
 *  2.1  inspector slides in, tablet check draws, gold check pops
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, ({ desktop, reduced }) => {
    const root = ref.current!;
    const $ = (s: string) => root.querySelectorAll(s);
    const art = root.querySelector('[data-art]')!;

    if (reduced) {
      gsap.from([...$('[data-h]'), art], { opacity: 0, duration: 0.8, stagger: 0.08, ease: 'none' });
      return;
    }

    const split = SplitText.create(root.querySelector('h1')!, { type: 'lines', mask: 'lines' });
    const k = desktop ? 1 : 0.75; // lighter on mobile

    const text = gsap.timeline({ defaults: { ease: 'power4.out' } });
    text
      .from(split.lines, { yPercent: 110, duration: 0.9 * k, stagger: 0.08 })
      .from($('[data-h="sub"]'), { opacity: 0, y: 14, duration: 0.6 }, 0.45)
      .from($('[data-word]'), { opacity: 0, y: 12, duration: 0.5, stagger: 0.18 }, 0.6)
      .from($('[data-divider] line'), { drawSVG: '50% 50%', duration: 0.45, stagger: 0.18, ease: 'power2.inOut' }, 0.75)
      .from($('[data-h="body"]'), { opacity: 0, y: 22, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.45);

    gsap.from(art, { opacity: 0, y: 30, duration: 1 * k, delay: 0.2, ease: 'power3.out' });

    return () => split.revert();
  }, [], { eager: true });

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-[#f7f7f5] pb-20 pt-[calc(var(--header-h)+20px)] md:min-h-[100svh] md:pb-28 md:pt-[calc(var(--header-h)+4px)] text-ink" aria-labelledby="hero-title">
      <div className="bp-grid bp-grid--light -z-10" aria-hidden="true" />

      <div className="shell grid items-center gap-10 lg:grid-cols-[1.02fr_1fr]">
        <div className="relative z-10">
          <p data-h="sub" className="eyebrow">{BRAND.subTagline}</p>
          <h1 id="hero-title" tabIndex={-1} className="mt-5 max-w-[16ch] text-h1 font-semibold outline-none">
            Independent inspection at your vendor’s works
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[15px] font-medium sm:gap-x-4">
            <span className="sr-only">{BRAND.tagline.join(', ')}</span>
            {BRAND.tagline.map((w, i) => (
              <Fragment key={w}>
                {i > 0 && (
                  <svg data-divider="" viewBox="0 0 4 28" className="h-4 w-1" aria-hidden="true">
                    <line x1="2" y1="1" x2="2" y2="27" stroke="#1E4FA8" strokeWidth="2" />
                  </svg>
                )}
                <span data-word="" aria-hidden="true" className="text-ink/80">
                  {w.charAt(0) + w.slice(1).toLowerCase()}
                </span>
              </Fragment>
            ))}
          </p>
          <p data-h="body" className="mt-6 max-w-xl text-lede text-muted">
            {BRAND.pitch}
          </p>
          <p data-h="body" className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">
            {HOME.audience}
          </p>
          <div data-h="body" className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <TLink to="/contact">
                Request inspection <Arrow />
              </TLink>
            </Button>
            <Button asChild size="lg" variant="outline-dark">
              <TLink to="/services">Explore services</TLink>
            </Button>
          </div>
          <p data-h="body" className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-muted">
            <svg viewBox="0 0 16 16" className="h-4 w-4 text-gold" aria-hidden="true">
              <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
            </svg>
            <span className="text-ink">{BRAND.iso.replace(' Company', '')}</span>
            {OFFICES.map((o) => (
              <Fragment key={o.id}>
                <span aria-hidden="true">·</span>
                <span>{o.city}, {o.country}</span>
              </Fragment>
            ))}
          </p>
        </div>

        <div data-art="" className="relative mx-auto w-full max-w-[760px] lg:-ml-[12%] lg:w-[120%] lg:max-w-[912px]">
          <iframe
            src="/plant-inspection.html"
            title="Isometric process plant under third-party inspection"
            loading="eager"
            scrolling="no"
            className="block aspect-[820/740] w-full overflow-hidden border-0 bg-transparent [color-scheme:light]"
          />
        </div>
      </div>
    </section>
  );
}
