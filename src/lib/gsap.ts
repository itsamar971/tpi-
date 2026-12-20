import { useLayoutEffect, type RefObject, type DependencyList } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

// Registered once, here. Everything else imports from this module.
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

// While the first-visit loading screen (index.html) is up, hold every GSAP animation at its
// start, so the home intro plays as the screen lifts instead of finishing unseen behind it.
if (typeof document !== 'undefined') {
  const loader = document.getElementById('vq-loader');
  if (loader && !loader.classList.contains('vq-l-out')) {
    gsap.globalTimeline.pause();
    document.addEventListener('vq-loader-done', () => setTimeout(() => gsap.globalTimeline.resume(), 200), { once: true });
  }
}

/*
 * `once: true` makes a trigger kill itself synchronously from inside a refresh. When a new
 * trigger is created while the page is already scrolled (lazy sections, a fast scroll), that
 * shortens ScrollTrigger's list while another trigger is walking it, it throws
 * "Cannot read properties of undefined (reading 'end')" and the refresh is left half done, so
 * later sections never animate in. Same behaviour, but the kill waits for the next frame.
 */
type CreateFn = (vars: ScrollTrigger.Vars, animation?: gsap.core.Animation) => ScrollTrigger;
const createTrigger = (ScrollTrigger.create as unknown as CreateFn).bind(ScrollTrigger);
(ScrollTrigger as unknown as { create: CreateFn }).create = (vars, animation) => {
  if (!vars?.once) return createTrigger(vars, animation);
  const { once: _once, onEnter, onLeave, ...rest } = vars;
  const done = (self: ScrollTrigger) => requestAnimationFrame(() => self.kill(false, true));
  return createTrigger(
    {
      ...rest,
      toggleActions: 'play play none none',
      onEnter: (self) => {
        onEnter?.(self);
        done(self);
      },
      onLeave: (self) => {
        onLeave?.(self);
        done(self);
      },
    },
    animation,
  );
};
gsap.defaults({ ease: 'power3.out', duration: 0.8 });

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin };

/** Breakpoints shared by every timeline: full / light / reduced motion. */
export const MQ = {
  desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 899.98px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
};

export type MotionConditions = { desktop: boolean; mobile: boolean; reduced: boolean };

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────────── Deferred initialisation scheduler ─────────────
 * Building every section's timelines at mount is one long main-thread task.
 * Below-the-fold sections queue here instead and initialise when they come
 * within one viewport of the screen — always in document order, so a pin
 * spacer is never inserted above content the reader is already looking at.
 */
type Job = { el: Element; run: () => void; done: boolean };
const queue: Job[] = [];

function runUpTo(job: Job) {
  for (const j of queue) {
    if (!j.done) {
      j.done = true;
      j.run();
    }
    if (j === job) break;
  }
}
const io =
  typeof window !== 'undefined'
    ? new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const job = queue.find((j) => j.el === e.target);
            if (job) runUpTo(job);
          }),
        { rootMargin: '100% 0px 100% 0px' },
      )
    : null;

function enqueue(job: Job) {
  queue.push(job);
  queue.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  io?.observe(job.el);
  return () => {
    io?.unobserve(job.el);
    const i = queue.indexOf(job);
    if (i >= 0) queue.splice(i, 1);
  };
}

/**
 * Per-component GSAP scope. Wraps gsap.matchMedia (itself a gsap.context)
 * scoped to `ref`, so selector strings resolve inside the component and every
 * tween / ScrollTrigger is reverted on unmount or breakpoint change.
 * `eager` (above-the-fold heroes) sets up immediately; everything else is
 * deferred through the scheduler above.
 */
export function useGsap(
  ref: RefObject<HTMLElement | SVGElement | null>,
  setup: (c: MotionConditions, q: (sel: string) => Element[]) => void | (() => void),
  deps: DependencyList = [],
  { eager = false }: { eager?: boolean } = {},
) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let mm: gsap.MatchMedia | null = null;
    // When several deferred sections start in one go (a fast scroll or a jump), a `once`
    // trigger can remove itself in the middle of another trigger's refresh and ScrollTrigger
    // throws. Finish whatever was built so far, so no half-built `from` tween leaves the
    // section hidden: it then shows in its final state, without the entrance.
    const run = () => {
      mm = gsap.matchMedia(el);
      mm.add(MQ, (ctx) => {
        const c = ctx.conditions as MotionConditions;
        const q = (sel: string) => gsap.utils.toArray<Element>(sel, el);
        try {
          return setup(c, q);
        } catch (err) {
          console.warn('[useGsap] setup failed, showing the section without its entrance', err);
          ctx.getTweens().forEach((t: gsap.core.Tween) => {
            t.scrollTrigger?.kill();
            t.progress(1).kill();
          });
          // A tween whose trigger threw may never reach the context: clear what it set.
          gsap.set([el, ...el.querySelectorAll('*')], { clearProps: 'opacity,visibility,transform,clipPath' });
        }
      });
    };
    let cancel: (() => void) | undefined;
    if (eager) run();
    else cancel = enqueue({ el, run, done: false });
    return () => {
      cancel?.();
      mm?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Reduced-motion fallback: opacity-only fade on enter. */
export function fadeOnly(targets: gsap.TweenTarget, trigger: Element | string, stagger = 0.06) {
  return gsap.from(targets, {
    opacity: 0,
    duration: 0.6,
    stagger,
    ease: 'none',
    scrollTrigger: { trigger, start: 'top 85%', once: true },
  });
}
