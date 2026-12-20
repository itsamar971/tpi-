import { useRef, useState } from 'react';
import { PLACES, type MapPlace } from '@/data/locations';
import { MAP_H, MAP_W, project } from '@/lib/worldMap';
import { gsap, useGsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

const pct = (x: number, y: number) => ({ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` });

/** A gentle arc from an office to a location, lifted in proportion to its length. */
function arc(a: [number, number], b: [number, number]) {
  const [x1, y1] = a;
  const [x2, y2] = b;
  const d = Math.hypot(x2 - x1, y2 - y1);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - d * 0.22;
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

/**
 * Dotted world map. The land dots are a static SVG (scripts/build-world-dots.mjs); offices,
 * locations and arcs are drawn on top in the same coordinates. Arcs draw in once on view.
 */
export function WorldMap({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<MapPlace | null>(null);
  const offices = PLACES.filter((p) => p.office);
  const sites = PLACES.filter((p) => !p.office);
  const officeXY = (id?: string) => {
    const o = offices.find((p) => p.city.toLowerCase() === id) ?? offices[0];
    return project(o.lat, o.lng);
  };

  useGsap(ref, ({ reduced }) => {
    const root = ref.current!;
    const st = { trigger: root, start: 'top 80%', once: true };
    if (reduced) {
      gsap.from(root.querySelectorAll('[data-arc], [data-site], [data-office]'), { opacity: 0, duration: 0.6, scrollTrigger: st });
      return;
    }
    gsap
      .timeline({ scrollTrigger: st })
      .from(root.querySelectorAll('[data-office]'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.15, ease: 'back.out(2)' })
      .from(root.querySelectorAll('[data-arc]'), { drawSVG: 0, duration: 1.4, stagger: 0.04, ease: 'power2.inOut' }, 0.3)
      .from(root.querySelectorAll('[data-site]'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.04, ease: 'back.out(2.5)' }, 0.9);
  });

  return (
    <div ref={ref} className={cn('relative w-full select-none', className)} style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
      <img src="/world-dots.svg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full" width={MAP_W} height={Math.round(MAP_H)} decoding="async" loading="lazy" />
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label="Map of VINSPEQ offices and inspection locations">
        <g fill="none" stroke="#111113" strokeOpacity="0.28" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {sites.map((s) => (
            <path key={s.city} data-arc="" d={arc(officeXY(s.from), project(s.lat, s.lng))} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        {sites.map((s) => {
          const [x, y] = project(s.lat, s.lng);
          const on = hover?.city === s.city;
          return (
            <g
              key={s.city}
              data-site=""
              tabIndex={0}
              role="img"
              aria-label={`${s.city}, ${s.country}`}
              className="cursor-pointer outline-none"
              onPointerEnter={() => setHover(s)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(s)}
              onBlur={() => setHover(null)}
            >
              <circle cx={x} cy={y} r="11" fill="transparent" />
              <circle cx={x} cy={y} r={on ? 5 : 3.6} fill="#111113" stroke="#fff" strokeWidth="1.5" className="transition-[r] duration-200" />
            </g>
          );
        })}
        {offices.map((o) => {
          const [x, y] = project(o.lat, o.lng);
          return (
            <g key={o.city} data-office="">
              <circle cx={x} cy={y} r="11" fill="none" stroke="#1E4FA8" strokeOpacity="0.35" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="5.5" fill="#1E4FA8" stroke="#fff" strokeWidth="1.5" />
            </g>
          );
        })}
      </svg>

      {offices.map((o) => {
        const [x, y] = project(o.lat, o.lng);
        return (
          <span
            key={o.city}
            className="pointer-events-none absolute -translate-x-1/2 translate-y-3 whitespace-nowrap bg-white/90 px-1.5 py-0.5 font-display text-[11px] font-semibold text-navy-900 sm:text-[12px]"
            style={pct(x, y)}
          >
            {o.city}
          </span>
        );
      })}

      {hover && (
        <span
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+12px)] whitespace-nowrap border border-ink/10 bg-white px-3 py-1.5 text-[13px] shadow-soft"
          style={pct(...project(hover.lat, hover.lng))}
          role="status"
        >
          <span className="font-display font-semibold text-ink">{hover.city}</span>
          <span className="text-muted"> · {hover.country}</span>
        </span>
      )}
    </div>
  );
}
