import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { FIGURES } from './figures.gen';
import { fxTap } from './fxTap';
import './anatomy.css';

const cache = new Map<string, Promise<string>>();
const load = (name: string) => {
  let p = cache.get(name);
  if (!p) {
    p = fetch(`/iso/${name}.svg`).then((r) => (r.ok ? r.text() : ''));
    cache.set(name, p);
  }
  return p;
};

/** Fired on window when the contact form is sent: every truck figure drives its load away. */
export const DISPATCH_EVENT = 'vq:dispatch';
export const dispatchTruck = () => window.dispatchEvent(new Event(DISPATCH_EVENT));

/** The parts of the truck figure that belong to the vehicle (the dock and wall stay put). */
const TRUCK_PARTS = /^(wheel|axle|chassis|deck|headboard|mudguard|cab|bumper|step|tank|mirror|load|strap|ratchet)\b/;

/** One step along the world +x axis in the figure's own units (azimuth 45°, elevation 30°). */
const ALONG_X = { x: Math.SQRT1_2, y: Math.SQRT1_2 * 0.5 };

/**
 * A built anatomy figure (public/iso/<name>.svg), inlined so the site's CSS styles it.
 * On first view its parts drop into place one after another; then its SMIL motion runs.
 * That motion pauses offscreen and under reduced motion.
 */
export function IsoArt({ name, className }: { name: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState('');
  const meta = FIGURES[name];

  // Fetch the drawing only when it comes within about a screen of view.
  useEffect(() => {
    let alive = true;
    const el = ref.current;
    const fetchIt = () => load(name).then((text) => alive && setSvg(text));
    if (!el || typeof IntersectionObserver === 'undefined') {
      fetchIt();
      return () => {
        alive = false;
      };
    }
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        fetchIt();
      },
      { rootMargin: '120% 0px 120% 0px' },
    );
    near.observe(el);
    return () => {
      alive = false;
      near.disconnect();
    };
  }, [name]);

  // Tap a flame or a spark and it flares up for a moment.
  useEffect(() => {
    const el = ref.current;
    if (!el || !svg) return;
    return fxTap(el);
  }, [svg]);

  useEffect(() => {
    const el = ref.current?.querySelector('svg');
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const parts = [...el.querySelectorAll<SVGGElement>('g.it')];
    // Everything the figure paints, in painting order: halo and base first, then every part.
    const layer = parts[0]?.parentElement ?? el;
    const pieces = [...layer.children].filter((c) => !/^(defs|style|title|desc)$/i.test(c.tagName)) as SVGElement[];
    let visible = false;
    let built = reduce.matches;
    // Small figures (card thumbnails, menu icons) often sit many to a screen: they build in as one
    // piece and loop only for a moment after that, or while their card is hovered. Big figures
    // build part by part and keep looping while on screen.
    const small = el.getBoundingClientRect().width < 260;
    const host = small ? (el.closest('a, li, article, [data-card], [data-ind]') as HTMLElement | null) : null;
    let hovered = false;
    let warm = false;
    let warmTimer = 0;

    const apply = () => {
      const live = visible && !reduce.matches && (!small || hovered || warm);
      if (live) el.unpauseAnimations();
      else el.pauseAnimations();
      // CSS animations (flames, flows, sparks) are not covered by pauseAnimations.
      el.toggleAttribute('data-paused', !live);
    };

    // Hidden until it is built, so nothing flashes in place first.
    if (!built) gsap.set(small ? el : pieces, { opacity: 0 });

    const build = () => {
      built = true;
      if (small) {
        gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', force3D: true, clearProps: 'transform,willChange' });
      } else {
        const each = Math.min(0.03, 1.1 / Math.max(pieces.length, 1));
        gsap.fromTo(
          pieces,
          { opacity: 0, y: -14 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: each, clearProps: 'transform' },
        );
      }
      if (small) return;
      warm = true;
      warmTimer = window.setTimeout(() => {
        warm = false;
        apply();
      }, 4000);
    };

    const onEnter = () => {
      hovered = true;
      apply();
    };
    const onLeave = () => {
      hovered = false;
      apply();
    };
    host?.addEventListener('pointerenter', onEnter);
    host?.addEventListener('pointerleave', onLeave);
    host?.addEventListener('focusin', onEnter);
    host?.addEventListener('focusout', onLeave);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !built) build();
        apply();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    if (reduce.matches) el.setCurrentTime(2.5);
    apply();
    reduce.addEventListener('change', apply);

    // The truck drives off with the request, then the next one backs onto the dock.
    const vehicle = name === 'truck' ? parts.filter((p) => TRUCK_PARTS.test(p.dataset.name ?? '')) : [];
    let drive: gsap.core.Timeline | null = null;
    const onDispatch = () => {
      if (!vehicle.length || reduce.matches) return;
      drive?.kill();
      // The wheels turn while it drives.
      el.querySelectorAll<SVGAnimationElement>('[data-drive]').forEach((w) => w.beginElement());
      const far = 320;
      drive = gsap
        .timeline()
        .to(vehicle, { x: far * ALONG_X.x * 0.25, y: far * ALONG_X.y * 0.25, duration: 0.6, ease: 'power2.in' })
        .to(vehicle, { x: far * ALONG_X.x, y: far * ALONG_X.y, opacity: 0, duration: 0.7, ease: 'power1.in' })
        .set(vehicle, { x: far * ALONG_X.x * 0.6, y: far * ALONG_X.y * 0.6 })
        .to(vehicle, { x: 0, y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, '+=0.5');
    };
    window.addEventListener(DISPATCH_EVENT, onDispatch);

    return () => {
      io.disconnect();
      window.clearTimeout(warmTimer);
      host?.removeEventListener('pointerenter', onEnter);
      host?.removeEventListener('pointerleave', onLeave);
      host?.removeEventListener('focusin', onEnter);
      host?.removeEventListener('focusout', onLeave);
      reduce.removeEventListener('change', apply);
      window.removeEventListener(DISPATCH_EVENT, onDispatch);
      drive?.kill();
      gsap.killTweensOf([el, ...pieces]);
    };
  }, [svg, name]);

  return (
    <div
      ref={ref}
      className={`iso ${className ?? ''}`}
      data-theme="light"
      role="img"
      aria-label={meta?.label ?? name}
      style={meta ? { aspectRatio: `${meta.w} / ${meta.h}` } : undefined}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
