import { Fragment, useRef } from 'react';
import { BRAND, OFFICES } from '@/data/site';
import { IsoInspector, IsoRefinery } from '@/components/iso';
import { CheckBadge, IsoSvg } from '@/components/iso/core';
import { IsoBadge } from '@/components/ui/Brand';
import { Arrow, Button } from '@/components/ui/Button';
import { TLink } from '@/components/layout/PageTransition';
import { gsap, ScrollTrigger, SplitText, useGsap } from '@/lib/gsap';

/**
 * HERO — timeline:
 *  0.0  VINSPEQ chars rise (SplitText, masked, stagger)
 *  0.5  sub-tagline → VERIFY | INSPECT | ASSURE words, gold dividers draw (DrawSVG)
 *  0.9  pitch, CTAs, badge, chips
 *  0.2  refinery assembles: plate → columns drop (bounce) → rack → pipes draw → building/tanks → flare glow
 *  2.1  inspector slides in, tablet check draws, gold check pops
 *  desktop: mouse parallax on illustration layers
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, ({ desktop, reduced }) => {
    const root = ref.current!;
    const $ = (s: string) => root.querySelectorAll(s);
    const art = root.querySelector('[data-art]')!;
    const P = (s: string) => art.querySelectorAll(`[data-part="${s}"]`);

    if (reduced) {
      gsap.from([...$('[data-h]'), art], { opacity: 0, duration: 0.8, stagger: 0.08, ease: 'none' });
      return;
    }

    const split = SplitText.create(root.querySelector('h1')!, { type: 'chars', mask: 'chars' });
    const k = desktop ? 1 : 0.75; // lighter on mobile

    const text = gsap.timeline({ defaults: { ease: 'power4.out' } });
    text
      .from(split.chars, { yPercent: 110, duration: 1 * k, stagger: 0.05 })
      .from($('[data-h="sub"]'), { opacity: 0, y: 14, duration: 0.6 }, 0.45)
      .from($('[data-word]'), { opacity: 0, y: 12, duration: 0.5, stagger: 0.18 }, 0.6)
      .from($('[data-divider] line'), { drawSVG: '50% 50%', duration: 0.45, stagger: 0.18, ease: 'power2.inOut' }, 0.75)
      .from($('[data-h="body"]'), { opacity: 0, y: 22, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.45);

    const build = gsap.timeline({ delay: 0.2, defaults: { ease: 'power3.out' } }).timeScale(1.35);
    build
      .from(P('ground'), { opacity: 0, y: 30, scale: 0.94, transformOrigin: '50% 50%', duration: 0.7 * k })
      .from(art.querySelectorAll('[data-part="columns"] > [data-item]'), { opacity: 0, y: -90, duration: 0.7 * k, stagger: 0.12, ease: 'back.out(1.7)' }, '-=0.25')
      .from(P('flare'), { opacity: 0, y: -70, duration: 0.6 * k, ease: 'back.out(1.5)' }, '<0.1')
      .from(P('rack'), { opacity: 0, y: 16, duration: 0.45 }, '-=0.3')
      .from(art.querySelectorAll('[data-part="pipes"] polyline'), { drawSVG: 0, duration: 0.9 * k, stagger: 0.06, ease: 'power2.inOut' }, '-=0.15')
      .from([...P('building'), ...art.querySelectorAll('[data-part="tanks"] > [data-item]')], { opacity: 0, y: -70, duration: 0.65 * k, stagger: 0.1, ease: 'back.out(1.8)' }, '-=0.7')
      .from(P('flare-glow'), { opacity: 0, scale: 0, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2.5)' }, '-=0.2')
      .from(art.querySelectorAll('[data-part="checks"] [data-pop]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(3)' }, '-=0.1')
      .from($('[data-inspector]'), { opacity: 0, x: 70, duration: 0.8, ease: 'power3.out' }, '-=0.2')
      .from(root.querySelectorAll('[data-inspector] [data-part="check"]'), { drawSVG: 0, duration: 0.4 }, '-=0.15')
      .from($('[data-pop-big]'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(3)' }, '-=0.1');

    // Ambient: flare flicker.
    const glow = gsap.to(art.querySelectorAll('[data-glow]'), { scale: 1.18, opacity: 0.35, transformOrigin: '50% 50%', duration: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2.5 });
    ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom top', onToggle: (s) => (s.isActive ? glow.play() : glow.pause()) });

    if (desktop) {
      const layers = [...root.querySelectorAll<HTMLElement>('[data-depth]')].map((el) => ({
        d: Number(el.dataset.depth),
        x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }),
      }));
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(nx * l.d);
          l.y(ny * l.d);
        });
      };
      window.addEventListener('pointermove', onMove);
      return () => {
        window.removeEventListener('pointermove', onMove);
        split.revert();
      };
    }
    return () => split.revert();
  }, [], { eager: true });

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-[#f7f7f5] pb-20 pt-[calc(var(--header-h)+48px)] md:min-h-[100svh] md:pb-28 md:pt-[calc(var(--header-h)+64px)] text-ink" aria-labelledby="hero-title">
      <div className="bp-grid bp-grid--light -z-10" data-depth="6" aria-hidden="true" />

      <div className="shell grid items-center gap-10 lg:grid-cols-[1.02fr_1fr]">
        <div className="relative z-10">
          <p data-h="sub" className="eyebrow">{BRAND.subTagline}</p>
          <h1 id="hero-title" tabIndex={-1} className="mt-5 text-h1 font-extrabold tracking-[0.02em] outline-none">
            VINSPEQ
          </h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[clamp(0.85rem,3.6vw,1.35rem)] font-extrabold tracking-[0.16em] sm:gap-x-4 sm:tracking-[0.22em]">
            <span className="sr-only">{BRAND.tagline.join(', ')}</span>
            {BRAND.tagline.map((w, i) => (
              <Fragment key={w}>
                {i > 0 && (
                  <svg data-divider="" viewBox="0 0 4 28" className="h-6 w-1" aria-hidden="true">
                    <line x1="2" y1="1" x2="2" y2="27" stroke="#1E4FA8" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                )}
                <span data-word="" aria-hidden="true" className={i === 1 ? 'text-muted' : ''}>
                  {w}
                </span>
              </Fragment>
            ))}
          </p>
          <p data-h="body" className="mt-6 max-w-xl text-lede text-muted">
            {BRAND.pitch}
          </p>
          <div data-h="body" className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <TLink to="/contact">
                Request Inspection <Arrow />
              </TLink>
            </Button>
            <Button asChild size="lg" variant="outline-dark">
              <TLink to="/services">Explore Services</TLink>
            </Button>
          </div>
          <div data-h="body" className="mt-9 flex flex-wrap items-center gap-3">
            <IsoBadge tone="light" />
            {OFFICES.map((o) => (
              <span key={o.id} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-[13px] text-ink/80">
                <svg viewBox="0 0 12 16" className="h-3.5 w-3 text-gold" aria-hidden="true">
                  <path d="M6 15s5-5.2 5-9A5 5 0 0 0 1 6c0 3.8 5 9 5 9z" fill="currentColor" />
                  <circle cx="6" cy="6" r="2" fill="#FFFFFF" />
                </svg>
                {o.city}, {o.country}
              </span>
            ))}
          </div>
        </div>

        <div data-art="" className="relative mx-auto w-full max-w-[620px]">
          <div data-depth="14">
            <IsoRefinery className="h-auto w-full" />
          </div>
          <div data-depth="30" className="absolute bottom-[2%] left-[-2%] w-[24%]">
            <div data-inspector="">
              <IsoInspector className="h-auto w-full" />
            </div>
            <IsoSvg viewBox="-20 -20 40 40" className="absolute -right-[42%] top-[48%] w-[42%]">
              <g data-pop-big="">
                <CheckBadge at={[0, 0, 0]} r={14} />
              </g>
            </IsoSvg>
          </div>
        </div>
      </div>
    </section>
  );
}
