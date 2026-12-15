import { BRAND } from '@/data/site';
import { cn } from '@/lib/utils';

/** Gear + check mark. Placeholder for /public/logo.png. */
export function LogoMark({ className = '' }: { className?: string }) {
  const teeth = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g transform="translate(20 20)">
        {teeth.map((a) => (
          <rect key={a} x="-3" y="-19" width="6" height="7" rx="1.2" fill="currentColor" transform={`rotate(${a})`} />
        ))}
        <circle r="14" fill="currentColor" />
        <circle r="11" fill="#FFFFFF" />
        <path d="M-5.5,0.5 L-1.5,4.5 L6,-4" fill="none" stroke="#1E4FA8" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Wordmark: "VINSPEQ" with a blue Q. Uses /logo.png when BRAND.logoSrc is set. */
export function Logo({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  if (BRAND.logoSrc) {
    return <img src={BRAND.logoSrc} alt="VINSPEQ" className={cn('h-9 w-auto', className)} width={160} height={36} />;
  }
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={cn('h-9 w-9 shrink-0', tone === 'light' ? 'text-white' : 'text-ink')} />
      <span className={cn('font-display text-[22px] font-extrabold leading-none tracking-[0.06em]', tone === 'light' ? 'text-white' : 'text-navy-900')}>
        VINSPE<span className={tone === 'light' ? 'text-[#8fa9e6]' : 'text-[#1E4FA8]'}>Q</span>
      </span>
    </span>
  );
}

/** ISO 9001:2015 badge. */
export function IsoBadge({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 font-display text-[11px] font-bold uppercase tracking-[0.14em]',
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
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium',
        tone === 'dark' ? 'border border-white/15 bg-white/5 text-white/85' : 'border border-navy-900/10 bg-white text-navy-900',
        className,
      )}
    >
      {children}
    </span>
  );
}
