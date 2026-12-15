import { Box, Cyl, Face, IsoSvg, Line, P, Ring, Shadow, T, type IsoProps } from './core';

/** Ultrasonic probe on a test plate, cabled to a flaw-detector screen. */
export function IsoUTProbe({ className, compact }: IsoProps) {
  const [px, py] = P(40, 22, 12);
  return (
    <IsoSvg viewBox="-140 -150 280 230" className={className} compact={compact}>
      <Shadow x={0} y={0} r={100} opacity={0.12} />
      <g data-part="plate">
        <Box x={-90} y={-60} w={180} d={120} h={12} tone={T.steel} />
        <Face face="top" at={[-90, -60, 12]} detail>
          <line x1="20" y1="70" x2="170" y2="70" stroke="#B4B4B8" strokeWidth="1" strokeDasharray="5 4" />
          <line x1="130" y1="10" x2="130" y2="110" stroke="#B4B4B8" strokeWidth="1" strokeDasharray="5 4" />
        </Face>
      </g>
      <g data-part="pulse" transform={`translate(${px} ${py})`}>
        {[1, 2, 3].map((i) => (
          <ellipse key={i} data-ring="" rx={10 * i * 1.2247} ry={10 * i * 0.7071} fill="none" stroke="#26262A" strokeWidth="1.5" opacity={0.9 - i * 0.2} />
        ))}
      </g>
      <g data-part="screen">
        <Box x={-62} y={-56} z={12} w={74} d={16} h={64} tone={T.navy} />
        <Face face="left" at={[-62, -40, 76]}>
          <rect x="5" y="6" width="64" height="44" rx="2" fill="#26262A" />
          <g data-detail="" stroke="#8A8A8F" strokeWidth=".75">
            {[16, 26, 36].map((y) => (
              <line key={y} x1="7" y1={y} x2="67" y2={y} />
            ))}
          </g>
          <polyline
            data-part="wave"
            points="8,44 16,44 18,14 20,44 30,44 32,32 34,44 44,44 46,24 48,44 58,44 60,38 62,44 66,44"
            fill="none"
            stroke="#8FA9E6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="5" y="54" width="18" height="4" rx="1" fill="#26262A" data-detail="" />
        </Face>
      </g>
      <g data-part="cable">
        <Line pts={[[40, 22, 30], [40, 22, 46], [20, 0, 58], [0, -36, 50]]} stroke="#26262A" w={3} />
      </g>
      <g data-part="probe">
        <Cyl x={40} y={22} z={12} r={9} h={18} tone={T.steelD} />
        <Ring x={40} y={22} z={22} r={9.2} stroke="#26262A" w={2} />
      </g>
    </IsoSvg>
  );
}
