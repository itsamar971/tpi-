import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from '@/lib/gsap';
import { scrollToTop } from '@/lib/motion/useLenis';
import { BRAND, seoFor } from '@/data/site';

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    const m = selector.match(/\[(name|property|rel)="([^"]+)"\]/);
    if (!m) return;
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/**
 * Per-navigation side effects: per-page title / description / OG / canonical,
 * scroll to top, ScrollTrigger refresh, and focus moved to the page h1.
 */
export function useRouteEffects() {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    const { title, description } = seoFor(pathname);
    const url = `${BRAND.url}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`;
    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', url);

    scrollToTop();
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const settle = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    // Move focus to the new page's h1 (not on the initial load).
    const initial = first.current;
    first.current = false;
    const focus = window.setTimeout(() => {
      if (!initial) document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
    }, 80);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      clearTimeout(focus);
    };
  }, [pathname]);
}
