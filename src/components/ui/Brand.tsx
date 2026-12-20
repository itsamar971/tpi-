import { BRAND } from '@/data/site';
import { cn } from '@/lib/utils';

/** The gear-and-check mark on its own. tone="light" is the white variant for dark backgrounds. */
export function LogoMark({ className = '', tone = 'dark' }: { className?: string; tone?: 'light' | 'dark' }) {
  return (
    <img
      src={tone === 'light' ? '/brand/vinspeq-mark-white.svg' : '/brand/vinspeq-mark.svg'}
      alt=""
      aria-hidden="true"
      className={cn('block h-full w-auto', className)}
      width={245}
      height={201}
      decoding="async"
    />
  );
}

/**
 * Brand logo: the mark with a bold VINSPEQ wordmark.
 * tone="light" is for dark backgrounds (white), tone="dark" for light ones (brand navy).
 */
export function Logo({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  if (BRAND.logoSrc) return <img src={BRAND.logoSrc} alt="VINSPEQ" className={cn('block h-12 w-auto', className)} />;
  return (
    <span className={cn('inline-flex h-12 items-center gap-2.5', className)} role="img" aria-label="VINSPEQ">
      <LogoMark tone={tone} />
      <span
        aria-hidden="true"
        className={cn(
          'font-display text-[26px] font-extrabold leading-none tracking-[-0.01em] transition-colors duration-200',
          tone === 'light' ? 'text-white' : 'text-[#0E2541]',
        )}
      >
        VINSPEQ
      </span>
    </span>
  );
}

/** ISO 9001:2015 badge. */
export function IsoBadge({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 font-display text-[13px] font-semibold',
        tone === 'dark' ? 'border-white/20 bg-white/5 text-white' : 'border-ink/15 bg-white text-ink',
        className,
      )}
    >
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="13" fill="#1E4FA8" />
        <circle cx="14" cy="14" r="10" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M9 14.5l3.2 3.2L19.5 10" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {BRAND.iso}
    </span>
  );
}

export function Chip({ children, tone = 'light', className = '' }: { children: React.ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-medium',
        tone === 'dark' ? 'border border-white/15 bg-white/5 text-white/85' : 'border border-navy-900/10 bg-white text-navy-900',
        className,
      )}
    >
      {children}
    </span>
  );
}
