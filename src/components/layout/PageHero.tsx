import { useRef, type ReactNode } from 'react';
import type { IsoKey } from '@/data/site';
import { Iso } from '@/components/iso';
import { TLink } from '@/components/layout/PageTransition';
import { gsap, SplitText, useGsap } from '@/lib/gsap';

/**
 * Inner-page hero (dark). H1 words rise through a mask; the illustration
 * assembles part by part (top-level groups drop in with a slight bounce,
 * strokes draw).
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  iso,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  iso: IsoKey;
  crumbs: { label: string; to?: string }[];
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useGsap(
    ref,
    ({ reduced, desktop }) => {
      const root = ref.current!;
      if (reduced) {
        gsap.from([...root.querySelectorAll('[data-ph]'), root.querySelector('[data-art]')], { opacity: 0, duration: 0.7, stagger: 0.08, ease: 'none' });
        return;
      }
      const split = SplitText.create(root.querySelector('h1')!, { type: 'words', mask: 'words' });
      gsap
        .timeline({ delay: 0.15 })
        .from(root.querySelectorAll('[data-ph="pre"]'), { opacity: 0, y: 10, duration: 0.5, stagger: 0.06 })
        .from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.06, ease: 'power4.out' }, 0.1)
        .from(root.querySelectorAll('[data-ph="post"]'), { opacity: 0, y: 18, duration: 0.7, stagger: 0.08 }, 0.5)
        // The figure loads its SVG after mount, so animate its frame rather than its parts.
        .from(root.querySelector('[data-art]'), { opacity: 0, y: desktop ? -40 : -20, duration: 0.9, ease: 'power3.out' }, 0.25);
      return () => split.revert();
    },
    [title],
    { eager: true },
  );

  return (
    <section ref={ref} className="relative isolate overflow-hidden border-b border-ink/10 bg-[#f7f7f5] pb-16 pt-[calc(var(--header-h)+20px)] text-ink md:pb-24 md:pt-[calc(var(--header-h)+12px)]" aria-labelledby="page-title">
      <div className="bp-grid bp-grid--light -z-10" aria-hidden="true" />
      <div className="shell grid items-start gap-10 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <nav data-ph="pre" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.to ? (
                    <TLink to={c.to} className="hover:text-gold">
                      {c.label}
                    </TLink>
                  ) : (
                    <span aria-current="page" className="text-ink">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p data-ph="pre" className="eyebrow mt-8">
            {eyebrow}
          </p>
          <h1 id="page-title" tabIndex={-1} className="mt-4 text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[1.02] outline-none">
            {title}
          </h1>
          {intro && (
            <p data-ph="post" className="mt-6 max-w-2xl text-lede text-muted">
              {intro}
            </p>
          )}
          {children && <div data-ph="post">{children}</div>}
        </div>
        <div data-art="" className="relative mx-auto w-full max-w-[440px]">
          <Iso name={iso} className="h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
