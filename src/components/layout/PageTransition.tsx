import { createContext, forwardRef, useCallback, useContext, useRef, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { gsap, prefersReduced } from '@/lib/gsap';

type Go = (to: string) => void;
const Ctx = createContext<Go>(() => {});

/**
 * Soft page change (~0.6s total): the page content fades and lifts away, the route changes,
 * then the new page fades in rising a few pixels. The header stays put throughout.
 * Instant under prefers-reduced-motion.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const busy = useRef(false);
  const main = () => document.getElementById('main');

  const go = useCallback<Go>(
    (to) => {
      const target = new URL(to, window.location.origin);
      if (target.pathname + target.search === pathname + search) {
        window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
        return;
      }
      const el = main();
      if (prefersReduced() || !el || busy.current) {
        navigate(to);
        return;
      }
      busy.current = true;
      gsap.to(el, {
        opacity: 0,
        y: -8,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          navigate(to);
          // Two frames later the new route has painted: fade it in.
          requestAnimationFrame(() =>
            requestAnimationFrame(() =>
              gsap.fromTo(
                el,
                { opacity: 0, y: 12 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.45,
                  ease: 'power3.out',
                  overwrite: true,
                  clearProps: 'transform,opacity',
                  onComplete: () => {
                    busy.current = false;
                  },
                },
              ),
            ),
          );
        },
      });
    },
    [navigate, pathname, search],
  );

  return <Ctx.Provider value={go}>{children}</Ctx.Provider>;
}

export const usePageTransition = () => useContext(Ctx);

/** Internal link that plays the page transition. Falls back to normal behaviour for modified clicks. */
export const TLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; children: ReactNode }>(
  ({ to, onClick, ...rest }, ref) => {
    const go = usePageTransition();
    const handle = (e: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      go(to);
    };
    return <Link ref={ref} to={to} onClick={handle} {...rest} />;
  },
);
TLink.displayName = 'TLink';
