import { useRef } from 'react';
import { PROCESS } from '@/data/site';
import { PROCESS_DETAIL } from '@/data/content';
import { Iso } from '@/components/iso';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { fadeOnly, gsap, useGsap } from '@/lib/gsap';

/** Top-level parts of an iso illustration, for "assemble" tweens. */
// Each step's figure is an anatomy SVG loaded after mount: animate its frame (.iso), not its parts.
const partsOf = (el: Element) => el.querySelectorAll(':scope .iso');

/**
 * PROCESS — desktop (≥900px): section pins, the track scrolls horizontally,
 * a gold line scales across it, and each step's iso icon assembles as the line
 * reaches it. Below 900px: a vertical stack with a scrubbed vertical line.
 */
export function Process({ divider = 'notch', from = 'steel', variant = 'dark', detailed = false }: { divider?: DividerType; from?: Variant; variant?: Variant; detailed?: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, ({ desktop, reduced }) => {
    const root = ref.current!;
    const steps = [...root.querySelectorAll('[data-step]')];
    if (reduced) return void fadeOnly(steps, root);

    if (desktop) {
      const track = root.querySelector<HTMLElement>('[data-track]')!;
      const dist = () => Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.querySelector('[data-pin]'), start: 'top top+=40', end: () => `+=${dist() + window.innerHeight * 0.6}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      tl.to(track, { x: () => -dist(), duration: 1 }, 0).fromTo(root.querySelector('[data-line]'), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
      steps.forEach((step, i) => {
        // The line's tip crosses step i when progress = i / n (steps are equal width).
        const at = i / steps.length;
        tl.from(step.querySelector('[data-dot]'), { scale: 0, duration: 0.04, ease: 'back.out(3)' }, at)
          .from(partsOf(step), { opacity: 0, y: -40, duration: 0.12, stagger: 0.015, ease: 'back.out(1.6)' }, at)
          .from(step.querySelectorAll('[data-copy]'), { opacity: 0, y: 20, duration: 0.08, stagger: 0.02 }, at + 0.03);
      });
      return;
    }

    gsap.fromTo(root.querySelector('[data-vline]'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.querySelector('[data-track]'), start: 'top 70%', end: 'bottom 70%', scrub: 0.5 } });
    steps.forEach((step) => {
      gsap
        .timeline({ scrollTrigger: { trigger: step, start: 'top 78%', once: true } })
        .from(partsOf(step), { opacity: 0, y: -24, duration: 0.5, stagger: 0.05, ease: 'back.out(1.6)' })
        .from(step.querySelectorAll('[data-copy]'), { opacity: 0, y: 16, duration: 0.5, stagger: 0.06 }, 0.1);
    });
  });

  return (
    <Section ref={ref} variant={variant} divider={divider} from={from} pad={false} aria-labelledby="process-title">
      <div data-pin="" className="section-pad md:flex md:min-h-[100svh] md:flex-col md:justify-center md:py-16">
        <div className="shell">
          <SectionHeader
            id="process-title"
            eyebrow="How it works"
            title="From enquiry to release note"
            intro="A clear, four-step inspection workflow — the same discipline on every order, every vendor, every visit."
          />
        </div>
        <div className="shell mt-12 md:overflow-hidden">
          <div className="relative">
            {/* desktop line */}
            <div className="absolute left-0 top-[19px] hidden h-[2px] w-full bg-ink/10 md:block" aria-hidden="true" />
            {/* mobile line */}
            <div className="absolute bottom-6 left-[19px] top-2 w-[2px] bg-ink/10 md:hidden" aria-hidden="true">
              <div data-vline="" className="h-full w-full origin-top bg-ink" />
            </div>
            <div data-track="" className="relative md:w-max">
            <div data-line="" className="absolute left-0 top-[19px] hidden h-[2px] w-full origin-left bg-ink md:block" aria-hidden="true" />
            <ol className="relative flex flex-col gap-12 md:flex-row md:gap-0">
              {PROCESS.map((p, i) => (
                <li key={p.title} data-step="" className="relative pl-16 md:w-[min(38vw,480px)] md:pl-0 md:pr-16">
                  <span data-dot="" className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white font-display text-[13px] font-semibold text-ink">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="md:pt-16">
                    <div className="h-44 w-56 md:h-60 md:w-72">
                      <Iso name={p.iso} className="h-full w-full" />
                    </div>
                    <h3 data-copy="" className="mt-6 font-display text-h3 font-semibold">
                      {p.title}
                    </h3>
                    <p data-copy="" className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                      {detailed ? PROCESS_DETAIL[i] : p.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
