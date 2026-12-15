import { Box, Cyl, Face, IsoSvg, Line, P, Shadow, T, type IsoProps } from './core';

const BOLTS = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
  return { x: Math.cos(a) * 48, y: Math.sin(a) * 48 };
});

/** Pipe flange with bolts and a vernier caliper measuring its OD. */
export function IsoFlange({ className, compact }: IsoProps) {
  const [bx, by] = P(0, 0, 62);
  const back = BOLTS.filter((b) => b.x + b.y < 0);
  const front = BOLTS.filter((b) => b.x + b.y >= 0);
  return (
    <IsoSvg viewBox="-170 -110 300 230" className={className} compact={compact}>
      <g data-part="flange">
        <Shadow x={0} y={0} r={68} />
        <Cyl x={0} y={0} r={62} h={16} tone={T.steel} />
        {back.map((b, i) => (
          <Cyl key={`b${i}`} x={b.x} y={b.y} z={16} r={5} h={7} tone={T.steelD} />
        ))}
        <Cyl x={0} y={0} z={16} r={32} h={46} tone={T.steel} />
        <ellipse cx={bx} cy={by} rx={24 * 1.2247} ry={24 * 0.7071} fill="#26262A" />
        {front.map((b, i) => (
          <Cyl key={`f${i}`} x={b.x} y={b.y} z={16} r={5} h={7} tone={T.steelD} />
        ))}
      </g>

      <g data-part="dimension" data-detail="">
        <Line pts={[[-62, 0, 34], [-62, 0, 26]]} stroke="#26262A" w={1.5} />
        <Line pts={[[62, 0, 34], [62, 0, 26]]} stroke="#26262A" w={1.5} />
        <Line pts={[[-62, 0, 30], [62, 0, 30]]} stroke="#26262A" w={1.5} strokeDasharray="4 4" />
      </g>

      <g data-part="caliper">
        <Box x={-96} y={80} z={6} w={230} d={10} h={5} tone={T.steel} />
        <Face face="top" at={[-96, 80, 11]} detail>
          {Array.from({ length: 23 }, (_, i) => (
            <line key={i} x1={8 + i * 10} y1={0} x2={8 + i * 10} y2={i % 5 === 0 ? 6 : 3.5} stroke="#8A8A8F" strokeWidth="1" />
          ))}
        </Face>
        <Box x={-70} y={0} z={6} w={8} d={80} h={5} tone={T.steelD} />
      </g>

      <g data-part="caliper-slide">
        <Box x={62} y={0} z={6} w={8} d={80} h={5} tone={T.steelD} />
        <Box x={56} y={74} z={3} w={28} d={20} h={11} tone={T.navy} />
        <Face face="top" at={[60, 77, 14]}>
          <rect x="0" y="0" width="20" height="14" rx="1.5" fill="#26262A" />
          <rect x="3" y="4" width="14" height="2" fill="#26262A" />
          <rect x="3" y="8" width="9" height="2" fill="#26262A" opacity=".6" />
        </Face>
      </g>
    </IsoSvg>
  );
}
