import { useRef } from 'react';
import { ABOUT_PAGES, BRAND, NAV, OFFICES, SERVICES } from '@/data/site';
import { IsoBadge, Logo } from '@/components/ui/Brand';
import { TLink } from '@/components/layout/PageTransition';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, ({ reduced }) => {
    const cols = ref.current!.querySelectorAll('[data-fcol]');
    if (reduced) return void fadeOnly(cols, ref.current!);
    gsap.from(cols, { opacity: 0, y: 24, duration: 0.9, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true } });
  });

  return (
    <footer ref={ref} className="on-dark relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="bp-grid -z-10" aria-hidden="true" />
      <div className="h-px bg-white/10" aria-hidden="true" />
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div data-fcol="" className="md:col-span-4">
          <Logo />
          <p className="mt-5 font-display text-[12px] font-semibold text-gold">{BRAND.tagline.join('  |  ')}</p>
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-white/65">{BRAND.subTagline}</p>
          <IsoBadge className="mt-6" />
          <ul className="mt-7 flex gap-2" aria-label="Social media">
            {BRAND.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={`${s.label} (coming soon)`} className="grid h-10 w-10 place-items-center rounded-none border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold">
                  <span aria-hidden="true" className="font-display text-[13px] font-semibold">
                    {s.label === 'LinkedIn' ? 'in' : s.label === 'YouTube' ? '▶' : 'X'}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav data-fcol="" aria-label="Footer" className="md:col-span-2">
          <h2 className="font-display text-[12px] font-semibold text-gold">Quick links</h2>
          <ul className="mt-5 space-y-2 text-[14px]">
            {[
              { to: '/', label: 'Home' },
              ...NAV.filter((n) => n.to !== '/about' && n.to !== '/contact').map((n) => ({ to: n.to, label: n.label })),
              ...ABOUT_PAGES.map((p) => ({ to: p.to, label: p.title === 'Company' ? 'About us' : p.title })),
              { to: '/sample-report', label: 'Sample report' },
              { to: '/contact', label: 'Contact' },
            ].map((n) => (
              <li key={n.to}>
                <TLink to={n.to} className="text-white/70 transition-colors hover:text-white">
                  {n.label}
                </TLink>
              </li>
            ))}
          </ul>
        </nav>

        <div data-fcol="" className="md:col-span-3">
          <h2 className="font-display text-[12px] font-semibold text-gold">Services</h2>
          <ul className="mt-5 space-y-2 text-[14px]">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <TLink to={`/services/${s.slug}`} className="text-white/70 transition-colors hover:text-white">
                  {s.title}
                </TLink>
              </li>
            ))}
          </ul>
        </div>

        <div data-fcol="" className="md:col-span-3">
          <h2 className="font-display text-[12px] font-semibold text-gold">Offices</h2>
          {OFFICES.map((o) => (
            <address key={o.id} className="mt-5 text-[14px] not-italic leading-relaxed text-white/70">
              <span className="block font-semibold text-white">{o.label}</span>
              {o.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          ))}
          <p className="mt-5 text-[14px] text-white/70">
            <a href={`mailto:${BRAND.email}`} className="hover:text-gold">
              {BRAND.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {BRAND.copyrightName}</p>
          <p className="flex gap-5">
            <TLink to="/privacy" className="hover:text-white">Privacy</TLink>
            <TLink to="/terms" className="hover:text-white">Terms</TLink>
            <span>{BRAND.domain}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
