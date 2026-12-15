import type { LineIconKey } from '@/data/site';
import { gearPath } from '@/components/iso/core';

/** Stroke icons (paths only, so DrawSVG can draw them in). */
const PATHS: Record<LineIconKey, string[]> = {
  gear: [gearPath(17, 13, 9), 'M24 19a5 5 0 1 1 0 10a5 5 0 1 1 0-10'],
  caliper: ['M6 12h36v7H6z', 'M10 19v19l5-5V19', 'M30 19v13l4 4v-17', 'M20 15.5h14'],
  material: ['M24 5L41 14.5V33.5L24 43L7 33.5V14.5Z', 'M7 14.5L24 24L41 14.5', 'M24 24V43', 'M15 19.5l0 15', 'M32 19.5v15'],
  weld: ['M3 19h16v12H3z', 'M29 19h16v12H29z', 'M21 17v16', 'M27 17v16', 'M24 13L20 6', 'M24 13L28 6', 'M24 13V4'],
  audit: ['M13 8h22v35H13z', 'M19 5h10v6H19z', 'M18 21l3 3 6-6', 'M18 32l3 3 6-6', 'M30 22h1', 'M30 33h1'],
  shield: ['M24 5L40 11V24C40 34 32 40 24 43C16 40 8 34 8 24V11Z', 'M17 24l5 5 9-10'],
  hardhat: ['M10 31C10 21 16 14 24 14C32 14 38 21 38 31', 'M6 31h36v5H6z', 'M24 14V9', 'M19 15v9', 'M29 15v9'],
  clock: ['M24 8a16 16 0 1 1 0 32a16 16 0 1 1 0-32', 'M24 15v9l7 5'],
  globe: ['M24 8a16 16 0 1 1 0 32a16 16 0 1 1 0-32', 'M24 8c-6 4-8 10-8 16s2 12 8 16c6-4 8-10 8-16s-2-12-8-16', 'M8 24h32', 'M11 16h26', 'M11 32h26'],
  iso: ['M24 5a14 14 0 1 1 0 28a14 14 0 1 1 0-28', 'M18 19l4 4 8-8', 'M17 31l-3 12 6-3 4 5 2-12', 'M31 31l3 12-6-3-4 5-2-12'],
};

export function LineIcon({ name, className = '', strokeWidth = 2 }: { name: LineIconKey; className?: string; strokeWidth?: number }) {
  const isGear = name === 'gear';
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {PATHS[name].map((d, i) => (
        <path key={i} d={d} data-draw="" transform={isGear && i === 0 ? 'translate(24 24)' : undefined} />
      ))}
    </svg>
  );
}

/** Small gold check used in bullet lists. */
export function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#1E4FA8" />
      <path d="M5.5 10.3l3 3 6-6.3" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-draw="" />
    </svg>
  );
}
