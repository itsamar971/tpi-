import { createContext, forwardRef, useCallback, useContext, useEffect, useLayoutEffect, useRef, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { gsap, prefersReduced } from '@/lib/gsap';

type Go = (to: string) => void;
const Ctx = createContext<Go>(() => {});

/**
 * Navy panel wipe with a gold leading edge (~0.6s total).
 * Cover → navigate → reveal. Skipped under prefers-reduced-motion.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const busy = useRef(false);
  const pending = useRef(false);

  const go = useCallback<Go>(
    (to) => {
      const target = new URL(to, window.location.origin);
      if (target.pathname + target.search === pathname + search) {
        window.scrollTo({ top: 0 });
        return;
      }
      if (prefersReduced() || !panel.current || busy.current) {
        navigate(to);
        return;
      }
      busy.current = true;
      gsap
        .timeline({
          onComplete: () => {
            pending.current = true;
            navigate(to);
          },
        })
        .set(panel.current, { yPercent: 100, autoAlpha: 1 })
        .to(panel.current, { yPercent: 0, duration: 0.32, ease: 'power3.inOut' });
    },
    [navigate, pathname, search],
  );

  useLayoutEffect(() => {
    if (panel.current) gsap.set(panel.current, { yPercent: 100, autoAlpha: 0 });
  }, []);

  // Reveal once the new route has committed.
  useEffect(() => {
    if (!pending.current || !panel.current) return;
    pending.current = false;
    const el = panel.current;
    requestAnimationFrame(() => {
      gsap.to(el, {
        yPercent: -100,
        duration: 0.34,
        ease: 'power3.inOut',
        delay: 0.04,
        onComplete: () => {
          gsap.set(el, { autoAlpha: 0 });
          busy.current = false;
        },
      });
    });
  }, [pathname, search]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <div ref={panel} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[200] bg-navy-950">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gold" />
        <div className="bp-grid" />
      </div>
    </Ctx.Provider>
  );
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
