import { Box, Cyl, Face, IsoSvg, Ring, Shadow, T, gearPath, poly, type IsoProps } from './core';

const ROOF = { top: '#FFFFFF', end: '#DCDCD9', glass: '#EDEDEA' };

/** Factory block with sawtooth roof, conveyor and a turning gear (manufacturing / FAT). */
export function IsoFactory({ className, compact }: IsoProps) {
  const X0 = -60;
  const X1 = 50;
  const teeth = [0, 1, 2].map((i) => -50 + i * (80 / 3));
  const dd = 80 / 3;
  return (
    <IsoSvg viewBox="-100 -180 250 265" className={className} compact={compact}>
      <Shadow x={20} y={-5} r={95} opacity={0.12} />
      <g data-part="building">
        <Box x={X0} y={-50} w={110} d={80} h={56} tone={T.steel} />
        {teeth.map((y0) => (
          <g key={y0}>
            <polygon points={poly([[X0, y0, 74], [X1, y0, 74], [X1, y0 + dd, 56], [X0, y0 + dd, 56]])} fill={ROOF.top} />
            <polygon points={poly([[X1, y0, 56], [X1, y0, 74], [X1, y0 + dd, 56]])} fill={ROOF.end} />
            <polygon points={poly([[X0, y0 + dd, 56], [X1, y0 + dd, 56], [X1, y0 + dd, 58], [X0, y0 + dd, 58]])} fill={ROOF.glass} opacity=".5" data-detail="" />
          </g>
        ))}
        <Cyl x={-45} y={-40} z={60} r={7} h={60} tone={T.steelD} />
        <Ring x={-45} y={-40} z={108} r={7.5} stroke="#26262A" w={2} />
        <Face face="left" at={[X0, 30, 56]} detail>
          {[10, 26, 42, 58].map((x) => (
            <rect key={x} x={x} y={10} width={10} height={14} fill="#F4F4F1" opacity=".55" />
          ))}
        </Face>
        <Face face="right" at={[X1, 30, 56]}>
          <rect x="10" y="22" width="26" height="34" fill="#8A8A8F" />
          <rect x="10" y="22" width="26" height="3" fill="#26262A" />
        </Face>
      </g>

      <g data-part="gear">
        <Face face="left" at={[X0, 30, 56]}>
          <g transform="translate(88 30)">
            <g data-part="gear-rot">
              <path d={gearPath(17, 13, 10)} fill="#26262A" />
              <circle r="5" fill="#C9C9C6" />
            </g>
          </g>
        </Face>
      </g>

      <g data-part="conveyor">
        <Box x={X1} y={-6} w={95} d={24} z={20} h={6} tone={T.navy} />
        {[70, 100, 130].map((x) => (
          <Box key={x} x={x} y={8} w={4} d={4} h={20} tone={T.ink} />
        ))}
        <Face face="top" at={[X1, -6, 26]} detail>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={6 + i * 10} y1={2} x2={6 + i * 10} y2={22} stroke="#fff" strokeOpacity=".25" strokeWidth="1" />
          ))}
        </Face>
      </g>
      <g data-part="items">
        <Box x={78} y={0} z={26} w={14} d={14} h={14} tone={T.gold} data-item="" />
        <Box x={112} y={0} z={26} w={14} d={14} h={14} tone={T.gold} data-item="" />
      </g>
    </IsoSvg>
  );
}
