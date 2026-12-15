import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { INDUSTRIES, NAV, SERVICES } from '@/data/site';
import { Iso } from '@/components/iso';
import { Logo } from '@/components/ui/Brand';
import { Arrow, Button } from '@/components/ui/Button';
import { TLink } from '@/components/layout/PageTransition';
import { gsap, prefersReduced, ScrollTrigger } from '@/lib/gsap';
import { getLenis } from '@/lib/motion/useLenis';
import { cn } from '@/lib/utils';

type MegaKey = 'services' | 'industries';

const MEGA: Record<MegaKey, { to: string; label: string; items: { to: string; title: string; text: string; iso: Parameters<typeof Iso>[0]['name'] }[] }> = {
  services: {
    to: '/services',
    label: 'All services',
    items: SERVICES.map((s) => ({ to: `/services/${s.slug}`, title: s.title, text: s.short, iso: s.iso })),
  },
  industries: {
    to: '/industries',
    label: 'All industries',
    items: INDUSTRIES.map((i) => ({ to: `/industries#${i.slug}`, title: i.title, text: i.short, iso: i.iso })),
  },
};

function isActive(pathname: string, to: string) {
  return to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<MegaKey | null>(null);
  const [drawer, setDrawer] = useState(false);
  const closeTimer = useRef(0);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const baseId = useId();

  // Transparent over the hero → solid navy + blur after 80px.
  useLayoutEffect(() => {
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => setSolid(s.scroll() > 80), onRefresh: (s) => setSolid(s.scroll() > 80) });
    setSolid(st.scroll() > 80);
    return () => st.kill();
  }, []);

  useEffect(() => {
    setOpen(null);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggers.current[open]?.focus();
        setOpen(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const enter = (k: MegaKey) => {
    window.clearTimeout(closeTimer.current);
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[100] transition-[background-color,box-shadow,backdrop-filter] duration-300',
        solid || open ? 'border-b border-ink/10 bg-white/95 backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
        <TLink to="/" aria-label="VINSPEQ home" className="rounded-md">
          <Logo tone="dark" />
        </TLink>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-2">
            {NAV.map((item) => {
              const active = isActive(pathname, item.to);
              const mega = item.mega;
              const panelId = `${baseId}-${mega}`;
              return (
                <li key={item.to} className="relative" onMouseEnter={mega ? () => enter(mega) : undefined} onMouseLeave={mega ? leave : undefined}>
                  <div className="flex items-center">
                    <TLink
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative rounded-md px-2.5 py-2 text-[14px] font-medium text-ink/70 transition-colors hover:text-ink lg:px-3',
                        active && 'text-ink after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[2px] after:bg-gold',
                      )}
                    >
                      {item.label}
                    </TLink>
                    {mega && (
                      <button
                        ref={(el) => (triggers.current[mega] = el)}
                        type="button"
                        aria-expanded={open === mega}
                        aria-controls={panelId}
                        aria-label={`${item.label} menu`}
                        onClick={() => setOpen(open === mega ? null : mega)}
                        className="-ml-1.5 rounded p-1 text-ink/60 hover:text-ink"
                      >
                        <svg viewBox="0 0 12 12" className={cn('h-3 w-3 transition-transform', open === mega && 'rotate-180')} aria-hidden="true">
                          <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </button>
                    )}
                  </div>
                  {mega && <MegaPanel id={panelId} k={mega} open={open === mega} />}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="md" className="hidden sm:inline-flex">
            <TLink to="/contact">Request Inspection</TLink>
          </Button>
          <button
            type="button"
            className="relative h-11 w-11 rounded-lg border border-ink/20 md:hidden"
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
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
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
      className="fixed inset-x-0 top-[var(--header-h)] z-[90]"
    >
      {(open || mounted) && (
      <div className="shell">
        <div className="rounded-b-brand border border-t-0 border-ink/10 bg-white p-6 text-ink shadow-soft">
          <ul className={cn('grid gap-2', k === 'services' ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2 lg:grid-cols-3')}>
            {data.items.map((it) => (
              <li key={it.to} data-mi="">
                <TLink to={it.to} className="group flex items-start gap-3 rounded-[10px] p-3 transition-colors hover:bg-steel-100 focus-visible:bg-steel-100">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[10px] border border-ink/10 bg-[#f7f7f5] p-1.5">
                    <Iso name={it.iso} compact className="h-full w-full" />
                  </span>
                  <span>
                    <span className="block font-display text-[13.5px] font-bold leading-snug text-navy-900 group-hover:text-ink">{it.title}</span>
                    <span className="mt-1 block text-[12.5px] leading-snug text-muted">{it.text}</span>
                  </span>
                </TLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-steel-300 pt-4">
            <p className="text-[13px] text-muted">Independent inspection, delivered from Hyderabad &amp; Melbourne.</p>
            <TLink to={data.to} className="group inline-flex items-center gap-2 font-display text-[12px] font-bold uppercase tracking-[0.12em] text-royal">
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
        .from(el, { yPercent: -100, duration: 0.5, ease: 'power3.inOut' })
        .from('[data-dl]', { opacity: 0, y: 24, duration: 0.45, stagger: 0.05, ease: 'power3.out' }, '-=0.15');
    }, el);
    el.querySelector<HTMLElement>('a')?.focus();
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
      className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-[95] overflow-y-auto bg-navy-950 md:hidden"
      data-lenis-prevent=""
    >
      <div className="bp-grid" aria-hidden="true" />
      <nav aria-label="Mobile" className="shell relative py-8">
        <ul className="space-y-1">
          {NAV.map((item) => (
            <li key={item.to} data-dl="">
              <TLink
                to={item.to}
                aria-current={isActive(pathname, item.to) ? 'page' : undefined}
                className="flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-extrabold uppercase text-white aria-[current=page]:text-gold"
              >
                {item.label}
                <Arrow className="text-gold" />
              </TLink>
              {item.mega === 'services' && (
                <ul className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <TLink to={`/services/${s.slug}`} className="block rounded-md py-1.5 text-[15px] text-white/70 hover:text-white">
                        {s.title}
                      </TLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div data-dl="" className="mt-8">
          <Button asChild size="lg" className="w-full">
            <TLink to="/contact">Request Inspection</TLink>
          </Button>
        </div>
      </nav>
    </div>
  );
}
