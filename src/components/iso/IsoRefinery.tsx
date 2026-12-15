import { Box, CheckBadge, Cyl, Face, IsoSvg, Line, P, Ring, Shadow, T, type IsoProps, type Tone } from './core';

const PLATE: Tone = { top: '#F4F4F1', left: '#E5E5E2', right: '#D4D4D1' };
const PIPE = '#DCDCD9';
const PIPE_D = '#8A8A8F';

/** Hero centrepiece: plate, distillation columns, pipe rack, tanks, flare. */
export function IsoRefinery({ className, compact }: IsoProps) {
  const [fx, fy] = P(-120, 70, 214);
  return (
    <IsoSvg viewBox="-240 -300 480 450" className={className} compact={compact}>
      {/* Ground plate */}
      <g data-part="ground">
        <Box x={-150} y={-110} z={-12} w={300} d={220} h={12} tone={PLATE} />
        <Face face="top" at={[-150, -110, 0]} detail>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`a${i}`} x1={(i + 1) * 30} y1={0} x2={(i + 1) * 30} y2={220} stroke="#fff" strokeOpacity=".08" strokeWidth="1" />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <line key={`b${i}`} x1={0} y1={(i + 1) * 31.4} x2={300} y2={(i + 1) * 31.4} stroke="#fff" strokeOpacity=".08" strokeWidth="1" />
          ))}
        </Face>
        <Line pts={[[-150, 110, 0], [150, 110, 0], [150, -110, 0]]} stroke="#26262A" w={2} />
      </g>

      {/* Flare stack (back left) */}
      <g data-part="flare">
        <Shadow x={-120} y={70} r={12} />
        <Cyl x={-120} y={70} r={5} h={210} tone={T.steelD} />
        <Ring x={-120} y={70} z={150} r={7} stroke="#26262A" w={2} detail />
        <Line pts={[[-120, 70, 170], [-150, 100, 0]]} stroke="#B4B4B8" w={1} detail />
        <Line pts={[[-120, 70, 170], [-90, 40, 0]]} stroke="#B4B4B8" w={1} detail />
      </g>
      <g data-part="flare-glow" transform={`translate(${fx} ${fy})`}>
        <circle r="26" fill="#26262A" opacity=".22" data-glow="" />
        <path d="M0,-30 C10,-16 12,-6 8,2 C5,8 -5,8 -8,2 C-12,-6 -8,-16 0,-30Z" fill="#26262A" />
        <path d="M0,-18 C5,-10 6,-4 4,1 C2,4 -2,4 -4,1 C-6,-4 -4,-10 0,-18Z" fill="#FFFFFF" />
      </g>

      {/* Distillation columns */}
      <g data-part="columns">
        <g data-item="">
          <Shadow x={-90} y={-10} r={14} />
          <Cyl x={-90} y={-10} r={10} h={110} tone={T.royal} cap="dome" />
          <Ring x={-90} y={-10} z={70} r={11} stroke="#26262A" w={1.5} detail />
        </g>
        <g data-item="">
          <Shadow x={-60} y={-62} r={24} />
          <Cyl x={-60} y={-62} r={18} h={180} tone={T.steel} cap="dome" />
          <Ring x={-60} y={-62} z={60} r={20} stroke="#8A8A8F" w={2} detail />
          <Ring x={-60} y={-62} z={110} r={20} stroke="#8A8A8F" w={2} detail />
          <Ring x={-60} y={-62} z={160} r={20} stroke="#26262A" w={2} />
        </g>
        <g data-item="">
          <Shadow x={-8} y={-86} r={18} />
          <Cyl x={-8} y={-86} r={13} h={140} tone={T.steel} cap="dome" />
          <Ring x={-8} y={-86} z={50} r={15} stroke="#8A8A8F" w={2} detail />
          <Ring x={-8} y={-86} z={100} r={15} stroke="#8A8A8F" w={2} detail />
        </g>
      </g>

      {/* Pipe rack */}
      <g data-part="rack">
        {[-40, 0, 40].map((x) => (
          <g key={x}>
            <Box x={x} y={-2} w={4} d={4} h={58} tone={T.navy} />
            <Box x={x} y={18} w={4} d={4} h={58} tone={T.navy} />
            <Box x={x} y={-2} z={58} w={4} d={24} h={3} tone={T.navy} />
          </g>
        ))}
      </g>

      {/* Pipes (drawn in) */}
      <g data-part="pipes">
        <Line pts={[[-60, -44, 120], [-60, 2, 120], [-60, 2, 62], [62, 2, 62], [62, -22, 62], [62, -22, 40]]} stroke={PIPE_D} w={7} />
        <Line pts={[[-60, -44, 120], [-60, 2, 120], [-60, 2, 62], [62, 2, 62], [62, -22, 62], [62, -22, 40]]} stroke={PIPE} w={4.5} />
        <Line pts={[[-8, -72, 80], [-8, 10, 80], [-8, 10, 66], [92, 10, 66], [92, 30, 66], [92, 30, 36]]} stroke={PIPE_D} w={7} />
        <Line pts={[[-8, -72, 80], [-8, 10, 80], [-8, 10, 66], [92, 10, 66], [92, 30, 66], [92, 30, 36]]} stroke={PIPE} w={4.5} />
        <Line pts={[[-90, 0, 40], [-90, 16, 40], [-90, 16, 62], [40, 16, 62]]} stroke="#26262A" w={3.5} />
      </g>

      {/* Control building */}
      <g data-part="building">
        <Shadow x={-5} y={70} r={34} opacity={0.14} />
        <Box x={-30} y={50} w={50} d={40} h={30} tone={T.royal} />
        <Face face="left" at={[-30, 90, 30]} detail>
          {[8, 20, 32].map((x) => (
            <rect key={x} x={x} y={8} width={8} height={8} fill="#FFFFFF" opacity=".85" />
          ))}
        </Face>
      </g>

      {/* Tanks */}
      <g data-part="tanks">
        <g data-item="">
          <Shadow x={70} y={-50} r={42} />
          <Cyl x={70} y={-50} r={36} h={56} tone={T.steel} cap="dome" capH={12} />
          <Ring x={70} y={-50} z={40} r={36} stroke="#26262A" w={2.5} />
          <Ring x={70} y={-50} z={18} r={36} stroke="#B4B4B8" w={1} detail />
        </g>
        <g data-item="">
          <Shadow x={98} y={46} r={32} />
          <Cyl x={98} y={46} r={26} h={44} tone={T.steel} cap="dome" capH={9} />
          <Ring x={98} y={46} z={30} r={26} stroke="#8A8A8F" w={2} detail />
        </g>
      </g>

      <g data-part="checks">
        <CheckBadge at={[70, -50, 104]} r={11} />
      </g>
    </IsoSvg>
  );
}
