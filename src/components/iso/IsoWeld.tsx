import { Box, CheckBadge, HCylX, IsoSvg, Line, P, Shadow, T, type IsoProps, type Tone } from './core';

const BEAD: Tone = T.gold;

/** Pipe butt joint with a weld bead, electrode and spark particles. */
export function IsoWeld({ className, compact }: IsoProps) {
  const [sx, sy] = P(0, 0, 72);
  const sparks = [
    [-22, -18], [18, -24], [28, -6], [-30, 2], [8, -32], [-10, -30], [34, -18],
  ];
  return (
    <IsoSvg viewBox="-125 -150 255 215" className={className} compact={compact}>
      <Shadow x={0} y={0} r={90} opacity={0.12} />
      <g data-part="stands">
        <Box x={-76} y={-12} w={14} d={24} h={20} tone={T.steelD} />
        <Box x={58} y={-12} w={14} d={24} h={20} tone={T.steelD} />
      </g>
      <g data-part="pipe-a">
        <HCylX x0={-112} x1={-5} y={0} z={46} r={26} tone={T.steel} />
      </g>
      <g data-part="bead">
        <HCylX x0={-5} x1={5} y={0} z={46} r={28.5} tone={BEAD} />
      </g>
      <g data-part="pipe-b">
        <HCylX x0={5} x1={112} y={0} z={46} r={26} tone={T.steel} />
      </g>
      <g data-part="torch">
        <Line pts={[[4, -14, 78], [24, -48, 124]]} stroke="#26262A" w={6} />
        <Line pts={[[0, -2, 72], [4, -14, 78]]} stroke="#26262A" w={2.5} />
      </g>
      <g data-part="sparks" transform={`translate(${sx} ${sy})`}>
        <circle r="7" fill="#FFFFFF" opacity=".9" />
        <circle r="16" fill="#26262A" opacity=".25" data-glow="" />
        {sparks.map(([x, y], i) => (
          <line key={i} data-spark="" x1={x * 0.35} y1={y * 0.35} x2={x} y2={y} stroke={i % 2 ? '#FFFFFF' : '#26262A'} strokeWidth="2" strokeLinecap="round" />
        ))}
      </g>
      <g data-part="check">
        <CheckBadge at={[110, 0, 100]} r={11} />
      </g>
    </IsoSvg>
  );
}
