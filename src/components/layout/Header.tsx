import { createContext, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ABOUT_PAGES, BRAND, INDUSTRIES, NAV, SERVICES } from '@/data/site';
import { Iso } from '@/components/iso';
import { Logo } from '@/components/ui/Brand';
import { Arrow, Button } from '@/components/ui/Button';
import { TLink } from '@/components/layout/PageTransition';
import { gsap, prefersReduced } from '@/lib/gsap';
import { getLenis } from '@/lib/motion/useLenis';
import { cn } from '@/lib/utils';
import PillNav from '@/components/ui/PillNav/PillNav';

type MegaKey = 'services' | 'industries' | 'about';

const MEGA: Record<MegaKey, { to: string; label: string; items: { to: string; title: string; text: string; iso: Parameters<typeof Iso>[0]['name'] }[] }> = {
  services: {
    to: '/services',
    label: 'All services',
    items: SERVICES.map((s) => ({ to: `/services/${s.slug}`, title: s.title, text: s.short, iso: s.iso })),
  },
  industries: {
    to: '/industries',
    label: 'All industries',
    items: INDUSTRIES.map((i) => ({ to: `/industries/${i.slug}`, title: i.title, text: i.short, iso: i.iso })),
  },
  about: {
    to: '/contact',
    label: 'Contact us',
    items: ABOUT_PAGES.map((p) => ({ to: p.to, title: p.title, text: p.text, iso: p.iso })),
  },
};

/** Which mega panel is open, and a toggle, for the arrows inside the PillNav items. */
const MegaCtx = createContext<{ open: MegaKey | null; toggle: (k: MegaKey) => void } | null>(null);

/** Down arrow after a nav label. Clicking it opens that menu instead of following the link. */
function MegaChevron({ k, label }: { k: MegaKey; label: string }) {
  const isOpen = useContext(MegaCtx)?.open === k;
  return (
    <span
      className="nav-chev"
      data-open={isOpen ? '' : undefined}
      data-mega-toggle={k}
      title={`${isOpen ? 'Close' : 'Open'} ${label} menu`}
    >
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      </svg>
    </span>
  );
}

const PILL_ITEMS = NAV.map((n) => ({
  label: n.label,
  href: n.to,
  icon: n.mega ? <MegaChevron k={n.mega} label={n.label} /> : undefined,
}));

/** PillNav renders links with `href`; route them through the page-transition link. */
function PillLink({ href, children, onClick, ...rest }: { href: string; children?: ReactNode; className?: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const ctx = useContext(MegaCtx);
  return (
    <TLink
      to={href}
      onClick={(e) => {
        // A click on the arrow opens the menu; anywhere else on the item follows the link.
        const arrow = (e.target as Element).closest<HTMLElement>('[data-mega-toggle]');
        if (arrow) {
          e.preventDefault();
          ctx?.toggle(arrow.dataset.megaToggle as MegaKey);
          return;
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </TLink>
  );
}

function isActive(pathname: string, to: string) {
  return to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState<MegaKey | null>(null);
  const [drawer, setDrawer] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  // Swap to the white-lettered logo while the header floats over a dark (.on-dark) section.
  const [overDark, setOverDark] = useState(false);
  useEffect(() => {
    let raf = 0;
    const probe = () => {
      raf = 0;
      const h = headerRef.current;
      if (!h) return;
      // Read the rects of the few dark sections instead of hit-testing through every element
      // (the big figures have thousands of paths) on each scroll frame.
      const y = h.getBoundingClientRect().height / 2;
      let dark = false;
      for (const el of document.querySelectorAll('.on-dark')) {
        if (h.contains(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y && r.left <= 32 && r.right > 32) {
          dark = true;
          break;
        }
      }
      setOverDark(dark);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(probe); };
    probe();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [pathname]);
  const baseId = useId();

  useEffect(() => {
    setOpen(null);
    setDrawer(false);
  }, [pathname]);

  // An open menu closes on Escape or on a click anywhere outside the header and its panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const mega = useMemo(() => ({ open, toggle: (k: MegaKey) => setOpen((o) => (o === k ? null : k)) }), [open]);
  const activeTo = NAV.find((n) => isActive(pathname, n.to))?.to ?? '';

  // No bar behind the header: the logo, the nav pill and the button float over the page.
  return (
    <header ref={headerRef} className="pointer-events-none fixed inset-x-0 top-0 z-[100]">
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6 [&>*]:pointer-events-auto">
        <TLink to="/" aria-label="VINSPEQ home" className="flex items-center">
          <Logo tone={overDark ? 'light' : 'dark'} className="h-11" />
        </TLink>

        <div className="hidden md:block">
          <MegaCtx.Provider value={mega}>
            <PillNav
              items={PILL_ITEMS}
              activeHref={activeTo}
              linkComponent={PillLink}
              ariaLabel="Primary"
              theme="light"
              surface="glass"
              itemStyle="plain"
              hoverEffect="fill"
              indicator="dot"
              size="md"
              collapse="never"
              highlightColor="#111113"
              style={{ '--pn-dot': '#1e4fa8' }}
            />
          </MegaCtx.Provider>
          {(['services', 'industries', 'about'] as const).map((k) => (
            <MegaPanel key={k} id={`${baseId}-${k}`} k={k} open={open === k} />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button asChild size="md" className="hidden rounded-full sm:inline-flex">
            <TLink to="/contact">Request inspection</TLink>
          </Button>
          <button
            type="button"
            className="relative h-11 w-11 rounded-full border border-ink/15 bg-white transition-colors hover:bg-steel-100 md:hidden"
            aria-label={drawer ? 'Close menu' : 'Open menu'}
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            onClick={() => setDrawer((d) => !d)}
          >
            <span className={cn('absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 bg-ink transition-transform', drawer ? 'rotate-45' : '-translate-y-[5px]')} />
            <span className={cn('absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 bg-ink transition-transform', drawer ? '-rotate-45' : 'translate-y-[5px]')} />
          </button>
        </div>
      </div>
      <div className="pointer-events-auto">
        <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
      </div>
    </header>
  );
}

function MegaPanel({ id, k, open }: { id: string; k: MegaKey; open: boolean }) {
  const data = MEGA[k];
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);
  useLayoutEffect(() => {
    if (!open || !ref.current || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-mi]', { opacity: 0, y: 10, duration: 0.35, stagger: 0.025, ease: 'power2.out' });
    }, ref);
    return () => ctx.revert();
  }, [open]);
  return (
    <div
      ref={ref}
      id={id}
      hidden={!open}
      className="pointer-events-auto fixed inset-x-0 top-[calc(var(--header-h)-4px)] z-[90]"
    >
      {(open || mounted) && (
      <div className="shell">
        <div className="rounded-brand border border-ink/10 bg-white p-6 text-ink shadow-soft">
          <ul className={cn('grid gap-2', k === 'services' ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2 lg:grid-cols-3')}>
            {data.items.map((it) => (
              <li key={it.to} data-mi="">
                <TLink to={it.to} className="group flex items-start gap-3 rounded-none p-3 transition-colors hover:bg-steel-100 focus-visible:bg-steel-100">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-none border border-ink/10 bg-[#f7f7f5] p-2">
                    <Iso name={it.iso} compact className="h-full w-full" />
                  </span>
                  <span>
                    <span className="block font-display text-[14px] font-semibold leading-snug text-navy-900 group-hover:text-ink">{it.title}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-muted">{it.text}</span>
                  </span>
                </TLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-steel-300 pt-4">
            <p className="text-[13px] text-muted">Independent inspection, delivered from Hyderabad &amp; Melbourne.</p>
            <TLink to={data.to} className="group inline-flex items-center gap-2 font-display text-[12px] font-semibold text-royal">
              {data.label} <Arrow />
            </TLink>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  // One section open at a time; start on the section of the current page.
  const [section, setSection] = useState<MegaKey | null>(null);
  useEffect(() => {
    if (open) setSection((NAV.find((n) => n.mega && isActive(pathname, n.to))?.mega as MegaKey | undefined) ?? null);
  }, [open, pathname]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const lenis = getLenis();
    if (!open) {
      lenis?.start();
      document.body.style.overflow = '';
      return;
    }
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    const ctx = gsap.context(() => {
      if (prefersReduced()) {
        gsap.from(el, { opacity: 0, duration: 0.2 });
        return;
      }
      gsap
        .timeline()
        .from(el, { opacity: 0, y: -8, duration: 0.28, ease: 'power2.out' })
        .from('[data-dl]', { opacity: 0, y: 8, duration: 0.3, stagger: 0.03, ease: 'power2.out' }, '-=0.12');
    }, el);
    // Focus the sheet itself, so no link shows a focus ring on open.
    el.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [open, onClose]);

  return (
    <div
      ref={ref}
      id="mobile-drawer"
      hidden={!open}
      tabIndex={-1}
      className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-[95] overflow-y-auto border-t border-ink/10 bg-white text-ink outline-none md:hidden"
      data-lenis-prevent=""
    >
      <nav aria-label="Mobile" className="shell flex min-h-full flex-col pb-8 pt-2">
        <ul>
          {NAV.map((item) => {
            const k = item.mega as MegaKey | undefined;
            const expanded = k !== undefined && section === k;
            const current = isActive(pathname, item.to);
            return (
              <li key={item.to} data-dl="" className="border-b border-ink/10">
                {k ? (
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`mnav-${k}`}
                    onClick={() => setSection((s) => (s === k ? null : k))}
                    className="flex h-16 w-full items-center justify-between text-left font-display text-[22px] font-medium tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                  >
                    <span className="flex items-center gap-3">
                      {item.label}
                      {current && <span className="h-1.5 w-1.5 rounded-full bg-royal" aria-label="current section" />}
                    </span>
                    <svg viewBox="0 0 12 12" aria-hidden="true" className={cn('h-4 w-4 text-ink/50 transition-transform duration-200', expanded && 'rotate-180')}>
                      <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                ) : (
                  <TLink
                    to={item.to}
                    aria-current={current ? 'page' : undefined}
                    className="flex h-16 items-center justify-between font-display text-[22px] font-medium tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                  >
                    <span className="flex items-center gap-3">
                      {item.label}
                      {current && <span className="h-1.5 w-1.5 rounded-full bg-royal" aria-hidden="true" />}
                    </span>
                    <Arrow className="text-ink/50" />
                  </TLink>
                )}
                {k && (
                  <div id={`mnav-${k}`} hidden={!expanded} className="pb-4">
                    <ul className="space-y-1">
                      {MEGA[k].items.map((s) => (
                        <li key={s.to}>
                          <TLink
                            to={s.to}
                            aria-current={pathname === s.to ? 'page' : undefined}
                            className="flex min-h-12 items-center gap-3 rounded-none px-2 py-2 transition-colors hover:bg-steel-100 focus-visible:bg-steel-100 aria-[current=page]:bg-steel-100"
                          >
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-none border border-ink/10 bg-[#f7f7f5] p-1.5">
                              <Iso name={s.iso} compact className="h-full w-full" />
                            </span>
                            <span className="text-[15px] leading-snug text-ink/80">{s.title}</span>
                          </TLink>
                        </li>
                      ))}
                    </ul>
                    <TLink to={MEGA[k].to} className="mt-2 inline-flex h-10 items-center gap-2 px-2 text-[14px] font-medium text-royal">
                      {MEGA[k].label} <Arrow />
                    </TLink>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <div data-dl="" className="mt-auto pt-8">
          <Button asChild size="lg" className="w-full rounded-full">
            <TLink to="/contact">Request inspection</TLink>
          </Button>
          <p className="mt-4 text-center text-[13px] text-muted">
            <a href={`mailto:${BRAND.email}`} className="text-ink/70 underline-offset-4 hover:underline">{BRAND.email}</a>
            <span className="mx-2 text-ink/30">·</span>Hyderabad &amp; Melbourne
          </p>
        </div>
      </nav>
    </div>
  );
}
