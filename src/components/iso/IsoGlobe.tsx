import { useId } from 'react';
import { Cyl, IsoSvg, Ring, T, type IsoProps } from './core';

const R = 110;
const CY = -150;
const PERIOD = 360; // facet band repeats every PERIOD px → seamless loop
const COLS = 12;
const ROWS = 8;

// Deterministic pseudo-random so SSR / re-renders match.
const rand = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** A low-poly band, two periods wide, translated −PERIOD on loop to fake rotation. */
function facets() {
  const cw = PERIOD / COLS;
  const rh = (R * 2) / ROWS;
  // Jittered vertex grid, periodic in the column index so the loop is seamless.
  const vx = (c: number, r: number) => {
    const cc = ((c % COLS) + COLS) % COLS;
    const edge = r === 0 || r === ROWS;
    return { x: (rand(cc * 17 + r * 3) - 0.5) * cw * 0.55, y: edge ? 0 : (rand(cc * 5 + r * 29) - 0.5) * rh * 0.5 };
  };
  const V = (c: number, r: number, rep: number) => {
    const j = vx(c, r);
    return [-R + rep * PERIOD + c * cw + j.x, CY - R + r * rh + j.y];
  };
  // Continents: a smooth periodic field, thresholded — contiguous, not a checkerboard.
  const land = (c: number, r: number) => {
    const t = ((c % COLS) / COLS) * Math.PI * 2;
    const f = Math.sin(t * 2 + r * 0.55) * 0.9 + Math.cos(t + 1.2) * 0.7 + Math.sin(r * 0.9 + t * 3) * 0.35;
    return f > 0.45 && r > 0 && r < ROWS - 1;
  };
  const out: { d: string; fill: string }[] = [];
  for (let rep = 0; rep < 2; rep++) {
    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        const a = V(c, r, rep);
        const b = V(c + 1, r, rep);
        const d = V(c, r + 1, rep);
        const e = V(c + 1, r + 1, rep);
        const L = land(c, r);
        const k = rand(c * 11 + r * 7);
        const p1 = L ? (k > 0.5 ? '#DCDCD9' : '#D4D4D1') : k > 0.5 ? '#FFFFFF' : '#FBFBFA';
        const p2 = L ? (k > 0.5 ? '#C9C9C6' : '#CFCFCC') : k > 0.5 ? '#F4F4F1' : '#F7F7F5';
        out.push({ d: `M${a[0]},${a[1]} L${b[0]},${b[1]} L${d[0]},${d[1]}Z`, fill: p1 });
        out.push({ d: `M${b[0]},${b[1]} L${e[0]},${e[1]} L${d[0]},${d[1]}Z`, fill: p2 });
      }
    }
  }
  return out;
}
const FACETS = facets();

export const GLOBE_PERIOD = PERIOD;

/** Low-poly globe on an iso plinth with Hyderabad ↔ Melbourne pins and arc. */
export function IsoGlobe({ className, compact }: IsoProps) {
  const id = useId().replace(/:/g, '');
  const HYD = { x: -34, y: CY - 30 };
  const MEL = { x: 52, y: CY + 58 };
  return (
    <IsoSvg viewBox="-135 -280 270 315" className={className} compact={compact}>
      <defs>
        <clipPath id={`gc${id}`}>
          <circle cx="0" cy={CY} r={R} />
        </clipPath>
      </defs>

      <g data-part="base">
        <Cyl x={0} y={0} z={0} r={56} h={14} tone={T.navy} />
        <Ring x={0} y={0} z={14} r={44} stroke="#26262A" w={2} full />
        <Cyl x={0} y={0} z={14} r={8} h={18} tone={T.steelD} />
      </g>

      <g data-part="sphere">
        <circle cx="0" cy={CY} r={R + 6} fill="none" stroke="#D4D4D6" strokeWidth="1" />
        <g clipPath={`url(#gc${id})`}>
          <rect x={-R} y={CY - R} width={R * 2} height={R * 2} fill="#F4F4F1" />
          <g data-part="spin">
            {FACETS.map((f, i) => (
              <path key={i} d={f.d} fill={f.fill} data-facet="" />
            ))}
          </g>
          <circle cx="0" cy={CY} r={R} fill="none" stroke="#8A8A8F" strokeWidth="1.2" />
        </g>
      </g>

      <path
        data-part="arc"
        d={`M${HYD.x},${HYD.y} Q${HYD.x + 110},${HYD.y - 40} ${MEL.x},${MEL.y}`}
        fill="none"
        stroke="#1E4FA8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {[
        { ...HYD, label: 'HYDERABAD', dx: -10, anchor: 'end' as const },
        { ...MEL, label: 'MELBOURNE', dx: 10, anchor: 'start' as const },
      ].map((p) => (
        <g key={p.label} data-part="pin" transform={`translate(${p.x} ${p.y})`}>
          <circle data-pulse="" r="12" fill="#1E4FA8" opacity=".25" data-nostroke="" />
          <circle r="5" fill="#1E4FA8" stroke="#FFFFFF" strokeWidth="2" data-nostroke="" />
          <text
            data-detail=""
            x={p.dx}
            y="-10"
            textAnchor={p.anchor}
            fontFamily="Montserrat, sans-serif"
            fontWeight="700"
            fontSize="10"
            letterSpacing="1.5"
            fill="#26262A"
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            {p.label}
          </text>
        </g>
      ))}
    </IsoSvg>
  );
}
