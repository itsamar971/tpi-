/**
 * Isometric SVG engine — true 30° projection.
 *
 *   screen.x = (x − y) · cos30
 *   screen.y = (x + y) · sin30 − z
 *
 * +x runs down-right, +y runs down-left, +z is up. Visible faces of a box are
 * top (lightest), left / y-max face (mid) and right / x-max face (darkest).
 */
import type { ReactNode, SVGProps } from 'react';

export const C = 0.8660254;
export const S = 0.5;
export type V3 = [number, number, number];

export const P = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const r2 = (n: number) => Math.round(n * 100) / 100;
export const pt = (x: number, y: number, z = 0) => {
  const [a, b] = P(x, y, z);
  return `${r2(a)},${r2(b)}`;
};
export const poly = (pts: V3[]) => pts.map((p) => pt(p[0], p[1], p[2])).join(' ');

export type Tone = { top: string; left: string; right: string };

/**
 * Anatomy light-theme tones: paper solids shaded by facing (top lightest,
 * left mid, right darkest) and drawn with fine ink edges (see index.css).
 * Hierarchy: subject = steel, structure = royal, base = navy, fittings = steelD,
 * small dark parts = ink. `gold` is the single navy-blue accent: the inspected part.
 */
export const T = {
  steel: { top: '#FFFFFF', left: '#F4F4F1', right: '#E5E5E2' },
  royal: { top: '#FBFBFA', left: '#EDEDEA', right: '#DCDCD9' },
  navy: { top: '#F4F4F1', left: '#E5E5E2', right: '#D4D4D1' },
  steelD: { top: '#EDEDEA', left: '#DCDCD9', right: '#C9C9C6' },
  ink: { top: '#3A3A3E', left: '#26262A', right: '#18181A' },
  gold: { top: '#3F6CC4', left: '#1E4FA8', right: '#163E87' },
} satisfies Record<string, Tone>;

/** Ink + accent colours for line art and inlays. */
export const INK = { hi: '#26262A', mid: '#8A8A8F', lo: '#B4B4B8', faint: '#D4D4D6', paper: '#FFFFFF', blue: '#1E4FA8', blueLight: '#C9D6F2' };

type G = Omit<SVGProps<SVGGElement>, 'x' | 'y' | 'z' | 'd' | 'r' | 'h' | 'w'> & { part?: string; detail?: boolean };
const gAttrs = ({ part, detail, ...rest }: G) => ({
  ...rest,
  ...(part ? { 'data-part': part } : {}),
  ...(detail ? { 'data-detail': '' } : {}),
});

/** Axis-aligned box. */
export function Box({
  x,
  y,
  z = 0,
  w,
  d,
  h,
  tone = T.steel,
  ...g
}: { x: number; y: number; z?: number; w: number; d: number; h: number; tone?: Tone } & G) {
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  return (
    <g {...gAttrs(g)}>
      <polygon fill={tone.left} points={poly([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]])} />
      <polygon fill={tone.right} points={poly([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]])} />
      <polygon fill={tone.top} points={poly([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]])} />
    </g>
  );
}

const RX = 1.2247449; // r·√2·cos30
const RY = 0.7071068; // r·√2·sin30

/** Vertical cylinder; optional dome or cone cap. */
export function Cyl({
  x,
  y,
  z = 0,
  r,
  h,
  tone = T.steel,
  cap,
  capH,
  ...g
}: {
  x: number;
  y: number;
  z?: number;
  r: number;
  h: number;
  tone?: Tone;
  cap?: 'dome' | 'cone';
  capH?: number;
} & G) {
  const [cx, yb] = P(x, y, z);
  const yt = yb - h;
  const rx = r * RX;
  const ry = r * RY;
  const L = `M${r2(cx - rx)},${r2(yt)} L${r2(cx - rx)},${r2(yb)} A${r2(rx)},${r2(ry)} 0 0 0 ${r2(cx)},${r2(yb + ry)} L${r2(cx)},${r2(yt + ry)} A${r2(rx)},${r2(ry)} 0 0 1 ${r2(cx - rx)},${r2(yt)}Z`;
  const R = `M${r2(cx + rx)},${r2(yt)} L${r2(cx + rx)},${r2(yb)} A${r2(rx)},${r2(ry)} 0 0 1 ${r2(cx)},${r2(yb + ry)} L${r2(cx)},${r2(yt + ry)} A${r2(rx)},${r2(ry)} 0 0 0 ${r2(cx + rx)},${r2(yt)}Z`;
  let capEl: ReactNode = <ellipse cx={r2(cx)} cy={r2(yt)} rx={r2(rx)} ry={r2(ry)} fill={tone.top} />;
  if (cap === 'dome') {
    const dh = capH ?? rx * 0.6;
    capEl = (
      <>
        <path d={`M${r2(cx - rx)},${r2(yt)} A${r2(rx)},${r2(dh)} 0 0 1 ${r2(cx)},${r2(yt - dh)} L${r2(cx)},${r2(yt + ry)} A${r2(rx)},${r2(ry)} 0 0 1 ${r2(cx - rx)},${r2(yt)}Z`} fill={tone.top} data-nostroke="" />
        <path d={`M${r2(cx + rx)},${r2(yt)} A${r2(rx)},${r2(dh)} 0 0 0 ${r2(cx)},${r2(yt - dh)} L${r2(cx)},${r2(yt + ry)} A${r2(rx)},${r2(ry)} 0 0 0 ${r2(cx + rx)},${r2(yt)}Z`} fill={tone.left} data-nostroke="" />
        <path d={`M${r2(cx - rx)},${r2(yt)} A${r2(rx)},${r2(dh)} 0 0 1 ${r2(cx + rx)},${r2(yt)}`} data-edge="" />
      </>
    );
  } else if (cap === 'cone') {
    const ch = capH ?? r * 1.2;
    capEl = (
      <>
        <path d={`M${r2(cx)},${r2(yt - ch)} L${r2(cx - rx)},${r2(yt)} A${r2(rx)},${r2(ry)} 0 0 0 ${r2(cx)},${r2(yt + ry)}Z`} fill={tone.top} data-nostroke="" />
        <path d={`M${r2(cx)},${r2(yt - ch)} L${r2(cx + rx)},${r2(yt)} A${r2(rx)},${r2(ry)} 0 0 1 ${r2(cx)},${r2(yt + ry)}Z`} fill={tone.left} data-nostroke="" />
        <path d={`M${r2(cx - rx)},${r2(yt)} L${r2(cx)},${r2(yt - ch)} L${r2(cx + rx)},${r2(yt)}`} data-edge="" />
      </>
    );
  }
  const edge = `M${r2(cx - rx)},${r2(yt)} L${r2(cx - rx)},${r2(yb)} A${r2(rx)},${r2(ry)} 0 0 0 ${r2(cx + rx)},${r2(yb)} L${r2(cx + rx)},${r2(yt)}${cap ? ` A${r2(rx)},${r2(ry)} 0 0 1 ${r2(cx - rx)},${r2(yt)}` : ''}`;
  return (
    <g {...gAttrs(g)}>
      <path d={L} fill={tone.left} data-nostroke="" />
      <path d={R} fill={tone.right} data-nostroke="" />
      {capEl}
      <path d={edge} data-edge="" />
    </g>
  );
}

/** Band around a cylinder at height z — front half only, unless `full` (ring lying on a top face). */
export function Ring({ x, y, z, r, stroke, w = 2, full, ...g }: { x: number; y: number; z: number; r: number; stroke: string; w?: number; full?: boolean } & G) {
  const [cx, cy] = P(x, y, z);
  const rx = r2(r * RX);
  const ry = r2(r * RY);
  return (
    <g {...gAttrs(g)}>
      {full ? (
        <ellipse cx={r2(cx)} cy={r2(cy)} rx={rx} ry={ry} fill="none" stroke={stroke} strokeWidth={w} />
      ) : (
        <path d={`M${r2(cx - rx)},${r2(cy)} A${rx},${ry} 0 0 0 ${r2(cx + rx)},${r2(cy)}`} fill="none" stroke={stroke} strokeWidth={w} />
      )}
    </g>
  );
}

/** Horizontal cylinder along +x from x0 to x1, axis at (y, z). */
export function HCylX({ x0, x1, y, z, r, tone = T.steel, ...g }: { x0: number; x1: number; y: number; z: number; r: number; tone?: Tone } & G) {
  const [ax, ay] = P(x0, y, z);
  const [bx, by] = P(x1, y, z);
  const tx = 0.6124 * r;
  const ty = 1.0607 * r;
  const up = `${r2(ax)},${r2(ay)} ${r2(ax + tx)},${r2(ay - ty)} ${r2(bx + tx)},${r2(by - ty)} ${r2(bx)},${r2(by)}`;
  const dn = `${r2(ax)},${r2(ay)} ${r2(bx)},${r2(by)} ${r2(bx - tx)},${r2(by + ty)} ${r2(ax - tx)},${r2(ay + ty)}`;
  return (
    <g {...gAttrs(g)}>
      <g transform={`matrix(${C} ${-S} 0 1 ${r2(ax)} ${r2(ay)})`}>
        <circle r={r} fill={tone.right} />
      </g>
      <polygon points={up} fill={tone.left} data-nostroke="" />
      <polygon points={dn} fill={tone.right} data-nostroke="" />
      <path d={`M${r2(ax + tx)},${r2(ay - ty)} L${r2(bx + tx)},${r2(by - ty)} M${r2(ax - tx)},${r2(ay + ty)} L${r2(bx - tx)},${r2(by + ty)}`} data-edge="" />
      <g transform={`matrix(${C} ${-S} 0 1 ${r2(bx)} ${r2(by)})`}>
        <circle r={r} fill={tone.top} />
      </g>
    </g>
  );
}

/** Stroked iso polyline (pipes, wires). DrawSVG-friendly. */
export function Line({ pts, stroke, w = 4, ...g }: { pts: V3[]; stroke: string; w?: number } & Omit<SVGProps<SVGPolylineElement>, 'points'> & { part?: string; detail?: boolean }) {
  const { part, detail, ...rest } = g;
  return (
    <polyline
      points={poly(pts)}
      fill="none"
      stroke={stroke}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
      {...(part ? { 'data-part': part } : {})}
      {...(detail ? { 'data-detail': '' } : {})}
    />
  );
}

/**
 * Draw flat 2D content onto an iso plane. Local x runs along the face to the
 * right, local y runs down the face, so content is authored like normal SVG.
 *  left  – a y-constant face (front-left), origin = its top-left corner
 *  right – an x-constant face (front-right), origin = its top-left corner
 *  top   – a z-constant face, local x = +x, local y = +y
 */
export function Face({ face, at, children, ...g }: { face: 'left' | 'right' | 'top'; at: V3; children: ReactNode } & G) {
  const [e, f] = P(at[0], at[1], at[2]);
  const m =
    face === 'left'
      ? `matrix(${C} ${S} 0 1 ${r2(e)} ${r2(f)})`
      : face === 'right'
        ? `matrix(${C} ${-S} 0 1 ${r2(e)} ${r2(f)})`
        : `matrix(${C} ${S} ${-C} ${S} ${r2(e)} ${r2(f)})`;
  return (
    <g transform={m} {...gAttrs(g)}>
      {children}
    </g>
  );
}

/** Soft navy ground shadow (ellipse in the ground plane). */
export function Shadow({ x, y, z = 0, r, opacity = 0.18 }: { x: number; y: number; z?: number; r: number; opacity?: number }) {
  const [cx, cy] = P(x, y, z);
  return <ellipse cx={r2(cx)} cy={r2(cy)} rx={r2(r * RX)} ry={r2(r * RY)} fill="#8A8A80" opacity={opacity * 1.1} data-nostroke="" />;
}

/** Gold "inspected" badge: disc + check, standing upright, facing the viewer. */
export function CheckBadge({ at, r = 12, ...g }: { at: V3; r?: number } & G) {
  const [cx, cy] = P(at[0], at[1], at[2]);
  return (
    <g {...gAttrs(g)} transform={`translate(${r2(cx)} ${r2(cy)})`}>
      <g data-pop="">
        <circle r={r + 4} fill="#FFFFFF" />
        <circle r={r} fill="#1E4FA8" data-nostroke="" />
        <path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.35}`} fill="none" stroke="#FFFFFF" strokeWidth={Math.max(2, r * 0.22)} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

/** Root <svg>: decorative, scales from 64px icons to 600px heroes. */
export function IsoSvg({
  viewBox,
  className = '',
  compact,
  children,
  title,
}: {
  viewBox: string;
  className?: string;
  compact?: boolean;
  children: ReactNode;
  title?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={`iso-art ${compact ? 'iso-compact ' : ''}${className}`}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-label={title}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      overflow="visible"
    >
      {children}
    </svg>
  );
}

export type IsoProps = { className?: string; compact?: boolean };

/** 2D gear outline centred on 0,0 (use inside <Face>). */
export function gearPath(R: number, r: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [r, a - step * 0.32],
      [R, a - step * 0.18],
      [R, a + step * 0.18],
      [r, a + step * 0.32],
    ];
    pts.forEach(([rad, ang], j) => {
      const x = r2(Math.cos(ang) * rad);
      const y = r2(Math.sin(ang) * rad);
      d += `${i === 0 && j === 0 ? 'M' : 'L'}${x},${y} `;
    });
  }
  return `${d}Z`;
}
