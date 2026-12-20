import { useEffect, useRef, useState } from 'react';
import { Section, SectionHeader, type DividerType, type Variant } from '@/components/layout/Section';
import { Arrow } from '@/components/ui/Button';
import '@/components/iso/anatomy.css';
import './line-inspection.css';

/**
 * LINE INSPECTION — a packing conveyor under a gantry hoist, stopped, opened up, inspected and put back.
 * The drawing and its story come from the anatomy build (line-inspection/build.mjs): /iso/line.svg holds every
 * part and every posed copy of every person, /iso/line.json the keyframes. This component plays story time T
 * (0..9, T = n is step n at rest) toward the step asked for, moves each riding part by its share and re-sorts
 * the parts by depth, the same way the build's depth solver saw them.
 */

type Frames = [number, number][];
type Story = {
  W: number;
  H: number;
  park: number;
  rides: Record<string, Frames>;
  show: Record<string, [number, number][]>;
  ticks: { t0: number; dt: number; n: number };
  steps: { title: string; text: string }[];
  crates: number;
  durations: number[];
  rope: { top: [number, number]; bottom: [number, number] };
};
type Item = { el: SVGGElement; name: string; k: number; ride?: string; lift: number; dx: number; dy: number; key: number; hidden: boolean; tf: string; op: string };

const LAST = 9;
const CRANE = [2.75, 7.85] as const;
const running = (T: number) => T < 0.12 || T > 8.85;
const CHECKS = ['Rollers turn freely, no flats', 'Bearings: no play, no noise', 'Belt splices and lacing sound', 'Guards and fixings complete', 'Lockout applied and released'];

function sample(frames: Frames, T: number) {
  if (T <= frames[0][0]) return frames[0][1];
  for (let i = frames.length - 1; i >= 0; i--) {
    if (frames[i][0] <= T) {
      const a = frames[i];
      const b = frames[i + 1];
      if (!b) return a[1];
      if (b[0] === a[0]) return b[1];
      return a[1] + ((b[1] - a[1]) * (T - a[0])) / (b[0] - a[0]);
    }
  }
  return frames[frames.length - 1][1];
}
const within = (spans: [number, number][], T: number) => spans.some(([a, b]) => T >= a && T < b);
const ease = (u: number) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);

export function LineInspection({ variant = 'light', divider = 'rule', from = 'light' }: { variant?: Variant; divider?: DividerType; from?: Variant }) {
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ go: (step: number) => void; step: (d: number) => void } | null>(null);
  const [step, setStep] = useState(0);
  const [story, setStory] = useState<Story | null>(null);
  const [ticked, setTicked] = useState(0);

  useEffect(() => {
    let alive = true;
    let stop = () => {};
    const load = () =>
      Promise.all([fetch('/iso/line.svg').then((r) => r.text()), fetch('/iso/line.json').then((r) => r.json() as Promise<Story>)]).then(([svgText, data]) => {
        if (!alive || !host.current) return;
        host.current.innerHTML = svgText;
        setStory(data);
        stop = play(host.current, section.current!, data, { setStep, setTicked, api });
      });
    // The drawing is large: fetch it only when the section comes within about a screen of view.
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        load();
      },
      { rootMargin: '120% 0px 120% 0px' },
    );
    if (section.current) near.observe(section.current);
    return () => {
      alive = false;
      near.disconnect();
      stop();
    };
  }, []);

  const steps = story?.steps ?? [];
  const current = steps[step];
  return (
    <Section ref={section} variant={variant} divider={divider} from={from} aria-labelledby="line-title">
      <div className="shell">
        <SectionHeader
          id="line-title"
          eyebrow="On site"
          title="A conveyor inspection, step by step"
          intro="Press the red button on the control box, or use the arrow keys, to take the line through an inspection. The yellow pendant moves the hoist while the line runs."
        />
        <div className="li-stage relative mt-10">
          <div ref={host} className="li-art iso" data-theme="light" aria-hidden={!story} style={story ? { aspectRatio: `${story.W} / ${story.H}` } : undefined} />
          {!story && <div className="li-art-placeholder" />}
        </div>
        <div className="mt-6 grid gap-6 border-t border-ink/10 pt-6 md:grid-cols-[1fr_auto] md:items-start">
          <div aria-live="polite" className="min-h-[96px]">
            <p className="font-mono text-[12px] text-muted tabular-nums">
              Step {step + 1} of {steps.length || 9}
            </p>
            <h3 className="mt-1 font-display text-[20px] font-semibold leading-snug text-ink">{current?.title ?? 'Line running'}</h3>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-muted">{current?.text}</p>
            {step >= 7 && (
              <ul className="mt-4 grid gap-1.5 text-[14px] text-ink sm:grid-cols-2" aria-label="Inspection checklist">
                {CHECKS.map((c, i) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className={`li-box ${i < ticked ? 'is-on' : ''}`} aria-hidden="true">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.5 6.2 5 8.6 9.6 3.4" />
                      </svg>
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex gap-2">
              <button type="button" className="li-btn" onClick={() => api.current?.step(-1)} disabled={step === 0} aria-label="Previous step">
                <Arrow className="h-4 w-4 rotate-180" />
              </button>
              <button type="button" className="li-btn is-primary" onClick={() => api.current?.step(1)} aria-label={step === 8 ? 'Restart the line' : 'Next step'}>
                {step === 0 ? 'Stop the line' : step === 8 ? 'Restart' : 'Next'} <Arrow className="h-4 w-4" />
              </button>
            </div>
            <div className="flex gap-1.5" role="tablist" aria-label="Steps">
              {Array.from({ length: steps.length || 9 }, (_, i) => (
                <button key={i} type="button" role="tab" aria-selected={i === step} aria-label={steps[i]?.title ?? `Step ${i + 1}`} className={`li-dot ${i === step ? 'is-on' : ''}`} onClick={() => api.current?.go(i)} />
              ))}
            </div>
            <p className="hidden font-mono text-[12px] text-muted md:block">
              <kbd className="li-key">←</kbd> <kbd className="li-key">→</kbd> to step
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function play(
  root: HTMLDivElement,
  sectionEl: HTMLElement,
  S: Story,
  ui: { setStep: (n: number) => void; setTicked: (n: number) => void; api: { current: { go: (s: number) => void; step: (d: number) => void } | null } },
) {
  const svg = root.querySelector('svg')!;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items: Item[] = [...svg.querySelectorAll<SVGGElement>('g.it')].map((el) => ({
    el,
    name: el.dataset.name ?? '',
    k: +(el.dataset.k ?? 0),
    ride: el.dataset.ride,
    lift: +(el.dataset.lift ?? 0),
    dx: +(el.dataset.dx ?? 0),
    dy: +(el.dataset.dy ?? 0),
    key: 0,
    hidden: false,
    tf: '',
    op: '',
  }));
  const layer = items[0].el.parentNode as SVGGElement;
  const fx = [...svg.querySelectorAll<SVGGElement>('g.li-fx')].map((el) => ({ el, ride: el.dataset.ride!, dx: +el.dataset.dx!, dy: +el.dataset.dy!, hidden: false, tf: '' }));
  const ticks = [...svg.querySelectorAll<SVGPathElement>('.li-tick')];
  const half = S.park / 2;
  // The live rope from the hoist down to the moving hook block.
  const block = items.find((i) => i.name === 'hookZ.block');
  const rope = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  rope.setAttribute('class', 'li-rope');
  block?.el.insertBefore(rope, block.el.firstChild);
  const crateItems = items.filter((i) => /^crate\d$/.test(i.ride ?? ''));

  let T = 0;
  let target = 0;
  let crate = 0;
  let trolley = 0;
  let trolleyTo = 0;
  let trolleyFrom = 0;
  let trolleyT = 1;
  let order: Item[] = [];
  let shownStep = -1;
  let shownTicks = -1;
  let last = performance.now();
  let lastTouch = -1e9;
  let settledAt = performance.now();
  let raf = 0;
  let visible = false;
  let started = false;
  let ropeD = '';
  let wake = 0;

  const sharesAt = (t: number) => {
    const out: Record<string, number> = {};
    for (const [ride, frames] of Object.entries(S.rides)) out[ride] = sample(frames, t);
    const run = running(t);
    for (let i = 0; i < S.crates; i++) out[`crate${i}`] = run ? (crate + i / S.crates) % 1 : S.park;
    const story = t > CRANE[0] && t < CRANE[1];
    out.trolley = story ? 0 : trolley;
    out.hookX = story ? S.park : out.trolley;
    if (!story) out.hook = S.park;
    return out;
  };

  function draw(now: number) {
    const sh = sharesAt(T);
    const run = running(T);
    // The cartons stay on the belt and fade as the line stops, and fade back in as it restarts.
    const fadeStop = T >= 0.12 && T < 0.6 ? 1 - (T - 0.12) / 0.48 : T > 8.85 ? 1 : T < 0.12 ? 1 : 0;
    if (!run && fadeStop > 0) for (let i = 0; i < S.crates; i++) sh[`crate${i}`] = (crate + i / S.crates) % 1;
    const swap = Math.floor(now / 1700) % 2 === 1;
    for (const it of items) {
      const s = it.ride ? sh[it.ride] ?? 0 : 0;
      let hide = s < half;
      if (!hide && run && (it.ride === 'W1.stand' || it.ride === 'W2.stand')) hide = swap;
      if (!hide && run && (it.ride === 'W1.reach' || it.ride === 'W2.reach')) hide = !swap;
      if (!hide && it.name.startsWith('belt.clamp')) hide = !within(S.show.clamps, T);
      if (!hide && it.name.startsWith('loto.')) hide = !within(S.show.loto, T);
      if (hide !== it.hidden) {
        it.el.style.display = hide ? 'none' : '';
        it.hidden = hide;
      }
      if (hide) continue;
      // Only write what changed: every attribute write makes the browser restyle part of a large SVG.
      if (it.ride) {
        const tf = `translate(${(it.dx * s).toFixed(2)} ${(it.dy * s).toFixed(2)})`;
        if (tf !== it.tf) {
          it.el.setAttribute('transform', tf);
          it.tf = tf;
        }
      }
      it.key = it.k + it.lift * s;
    }
    for (const c of crateItems) {
      const s = sh[c.ride!];
      const edge = Math.min(1, s / 0.06, (1 - s) / 0.06);
      const op = (Math.max(0, edge) * fadeStop).toFixed(3);
      if (op !== c.op) {
        c.el.style.opacity = op;
        c.op = op;
      }
    }
    for (const f of fx) {
      const s = sh[f.ride] ?? 0;
      const hide = s < half;
      if (hide !== f.hidden) {
        f.el.style.display = hide ? 'none' : '';
        f.hidden = hide;
      }
      if (!hide) {
        const tf = `translate(${(f.dx * s).toFixed(2)} ${(f.dy * s).toFixed(2)})`;
        if (tf !== f.tf) {
          f.el.setAttribute('transform', tf);
          f.tf = tf;
        }
      }
    }
    if (block && !block.hidden) {
      const s = sh.hook;
      const [tx, ty] = S.rope.top;
      const [bx, by] = S.rope.bottom;
      const d = `M${(tx - block.dx * s).toFixed(2)} ${(ty - block.dy * s).toFixed(2)}L${bx} ${by}`;
      if (d !== ropeD) {
        rope.setAttribute('d', d);
        ropeD = d;
      }
    }
    // Paint order: only touch the DOM when the order changes.
    const next = items.filter((i) => !i.hidden).sort((a, b) => a.key - b.key);
    if (next.length !== order.length || next.some((it, i) => it !== order[i])) {
      const frag = document.createDocumentFragment();
      for (const it of next) frag.appendChild(it.el);
      layer.appendChild(frag);
      order = next;
    }
    const state = run ? 'run' : T < 0.55 || T > 8.6 ? 'stop' : 'hold';
    if (svg.dataset.state !== state) svg.dataset.state = state;
    const press = sh.estop > 0.5 ? '1' : '0';
    if (svg.dataset.press !== press) svg.dataset.press = press;
    const nTicks = within([[S.ticks.t0, 8.85]], T) ? Math.min(S.ticks.n, Math.max(0, Math.floor((T - S.ticks.t0) / S.ticks.dt) + 1)) : 0;
    if (nTicks !== shownTicks) {
      ticks.forEach((p) => p.classList.toggle('is-on', +(p.dataset.tick ?? 0) < nTicks));
      shownTicks = nTicks;
      ui.setTicked(T >= 7.95 ? S.ticks.n : nTicks);
    }
    const st = Math.min(8, Math.round(target) % LAST);
    if (st !== shownStep) {
      shownStep = st;
      ui.setStep(st);
    }
  }

  function tick(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    // Hoist demo: the trolley runs on the pendant's command, but parks at home before the story needs the hoist.
    const enteringCrane = (target > T && T <= CRANE[0] && target > CRANE[0]) || (target < T && T >= CRANE[1] && target < CRANE[1]);
    if (enteringCrane && trolleyTo !== 0) setTrolley(0);
    if (trolleyT < 1) {
      trolleyT = Math.min(1, trolleyT + dt / (Math.abs(trolleyTo - trolleyFrom) * 4.5 || 1));
      trolley = trolleyFrom + (trolleyTo - trolleyFrom) * ease(trolleyT);
    }
    const blocked = enteringCrane && trolley > 0.001;
    if (T !== target && !blocked) {
      const dir = Math.sign(target - T);
      const seg = Math.floor(dir > 0 ? T : Math.max(0, T - 1e-6));
      const speed = (1 / (S.durations[Math.min(8, seg)] ?? 5)) * (Math.abs(target - T) > 1.2 ? 2.2 : 1);
      T += dir * speed * dt;
      if ((dir > 0 && T >= target) || (dir < 0 && T <= target)) {
        T = target;
        settledAt = now;
      }
      if (T >= LAST) {
        T = target = 0;
        settledAt = now;
      }
    }
    if (running(T)) crate = (crate + dt / 11) % 1;
    // Idle tour: after a quiet spell, play on to the next step.
    if (started && !reduced && T === target && now - lastTouch > 12000 && now - settledAt > (T === 0 ? 7000 : 4200)) {
      target = Math.round(T) + 1;
    }
    draw(now);
    // At rest with the line stopped nothing moves: sleep, and wake for the idle tour.
    const still = T === target && trolleyT >= 1 && !running(T);
    if (visible && still) {
      raf = 0;
      if (started && !reduced) {
        const due = Math.max(lastTouch + 12000, settledAt + (T === 0 ? 7000 : 4200)) - now;
        clearTimeout(wake);
        wake = window.setTimeout(kick, Math.max(16, due + 16));
      }
      return;
    }
    raf = visible ? requestAnimationFrame(tick) : 0;
  }

  function setTrolley(to: number) {
    trolleyFrom = trolley;
    trolleyTo = to;
    trolleyT = 0;
  }
  const onScreen = () => {
    const r = root.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  };
  const kick = () => {
    if (!visible) visible = onScreen();
    clearTimeout(wake);
    if (!raf && visible) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
    if (reduced) {
      T = target >= LAST ? 0 : target;
      target = T;
      trolley = trolleyTo;
      draw(performance.now());
    }
  };
  const go = (s: number) => {
    lastTouch = performance.now();
    target = Math.max(0, Math.min(LAST, s));
    kick();
  };
  const stepBy = (d: number) => {
    const base = T === target ? Math.round(T) : d > 0 ? Math.ceil(target) : Math.floor(target);
    if (d < 0 && base === 0) return;
    go(base + d);
  };
  ui.api.current = { go, step: stepBy };
  // For capture scripts: jump straight to a story time.
  (root as HTMLDivElement & { __lineState?: () => unknown }).__lineState = () => ({ T, target, visible, raf, started, trolley, trolleyTo });
  (root as HTMLDivElement & { __lineAt?: (t: number) => void }).__lineAt = (t: number) => {
    T = target = t;
    lastTouch = performance.now();
    draw(performance.now());
  };

  // Pressed, not clicked: the parts are re-sorted for depth while the line runs, and a click whose target moves
  // between press and release never fires.
  const onPress = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const g = (e.target as Element).closest('g.it') as SVGGElement | null;
    const name = g?.dataset.name ?? '';
    if (name.startsWith('pendant')) {
      lastTouch = performance.now();
      if (T > CRANE[0] && T < CRANE[1]) return;
      setTrolley(trolleyTo > 0.5 ? 0 : 1);
      kick();
    } else if (name.startsWith('control.estop') || name === 'control.collar') stepBy(1);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const t = e.target as HTMLElement;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const r = sectionEl.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.6 || r.bottom < window.innerHeight * 0.4) return;
    e.preventDefault();
    stepBy(e.key === 'ArrowRight' ? 1 : -1);
  };
  svg.addEventListener('pointerdown', onPress);
  window.addEventListener('keydown', onKey);
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (!started) settledAt = performance.now();
        started = true;
        kick();
      }
    },
    { threshold: 0.15 },
  );
  io.observe(root);
  draw(performance.now());
  return () => {
    io.disconnect();
    cancelAnimationFrame(raf);
    clearTimeout(wake);
    svg.removeEventListener('pointerdown', onPress);
    window.removeEventListener('keydown', onKey);
  };
}
