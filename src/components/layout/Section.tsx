import { forwardRef, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { fadeOnly, gsap, SplitText, useGsap } from '@/lib/gsap';

export type Variant = 'dark' | 'navy' | 'light' | 'steel';
export type DividerType = 'angle' | 'angle-r' | 'notch' | 'rule' | 'none';

const BG: Record<Variant, string> = {
  dark: 'bg-navy-950 text-white on-dark',
  navy: 'bg-navy-900 text-white on-dark',
  light: 'bg-white text-ink',
  steel: 'bg-steel-100 text-ink',
};
const FILL: Record<Variant, string> = {
  dark: '#0C0C0E',
  navy: '#141416',
  light: '#FFFFFF',
  steel: '#F4F4F2',
};

/** Top edge of a section. `from` is the previous section's variant, so the edge bleeds its colour in. */
function Divider({ type, from, variant }: { type: DividerType; from?: Variant; variant: Variant }) {
  if (type === 'none') return null;
  if (type === 'rule') {
    const dark = variant === 'dark' || variant === 'navy';
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0">
        <div className={cn('absolute inset-x-0 top-0 h-24 opacity-60', dark ? 'bp-grid' : 'bp-grid bp-grid--light')} />
        <div className="shell relative flex items-center gap-3 pt-px">
          <span className={cn('h-px flex-1', dark ? 'bg-white/15' : 'bg-ink/15')} />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className={cn('h-px flex-1', dark ? 'bg-white/15' : 'bg-ink/15')} />
        </div>
      </div>
    );
  }
  const fill = FILL[from ?? 'dark'];
  const pts = type === 'angle' ? '0,0 1440,0 0,64' : type === 'angle-r' ? '0,0 1440,0 1440,64' : '0,0 1440,0 720,56';
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[-1px] h-8 w-full md:h-16" viewBox="0 0 1440 64" preserveAspectRatio="none">
      <polygon points={pts} fill={fill} />
      {type !== 'notch' && (
        <polyline points={type === 'angle' ? '1440,0 0,64' : '0,0 1440,64'} fill="none" stroke="#8A8A8F" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity=".5" />
      )}
    </svg>
  );
}

type SectionProps = {
  variant: Variant;
  divider?: DividerType;
  from?: Variant;
  id?: string;
  className?: string;
  children: ReactNode;
  'aria-labelledby'?: string;
  pad?: boolean;
};

/** Self-contained section block: background, top divider, blueprint grid on dark fields. */
export const Section = forwardRef<HTMLElement, SectionProps>(({ variant, divider = 'none', from, id, className, children, pad = true, ...rest }, ref) => {
  const dark = variant === 'dark' || variant === 'navy';
  return (
    <section ref={ref} id={id} className={cn('relative isolate overflow-hidden', BG[variant], pad && 'section-pad', className)} {...rest}>
      {dark && <div className="bp-grid -z-10" aria-hidden="true" />}
      <Divider type={divider} from={from} variant={variant} />
      {children}
    </section>
  );
});
Section.displayName = 'Section';

/** Eyebrow + H2 + intro, with its own entrance: rule draws, title lines rise through a mask, intro fades up. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  align = 'left',
  className,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: 'left' | 'center';
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, ({ reduced }) => {
    const el = ref.current!;
    const h2 = el.querySelector('h2')!;
    const rest = el.querySelectorAll('[data-hdr]');
    if (reduced) {
      fadeOnly([el], el);
      return;
    }
    const split = SplitText.create(h2, { type: 'lines', mask: 'lines', linesClass: 'pb-[0.06em]' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
    tl.from(el.querySelector('.eyebrow'), { opacity: 0, x: -16, duration: 0.5 }).from(
      split.lines,
      { yPercent: 105, duration: 0.85, stagger: 0.08, ease: 'power4.out' },
      '-=0.25',
    );
    if (rest.length) tl.from(rest, { opacity: 0, y: 18, duration: 0.7, stagger: 0.08 }, '-=0.55');
    return () => split.revert();
  });
  return (
    <div ref={ref} className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-h2">
        {title}
      </h2>
      {intro && (
        <p data-hdr="" className={cn('mt-5 text-lede', 'text-muted [.on-dark_&]:text-white/70')}>
          {intro}
        </p>
      )}
      {children && <div data-hdr="">{children}</div>}
    </div>
  );
}
