import { Box, CheckBadge, Cyl, Face, IsoSvg, Line, Ring, Shadow, T, type IsoProps, type Tone } from './core';

const GLASS: Tone = { top: '#FFFFFF', left: '#F4F4F1', right: '#E5E5E2' };

/** Pharmaceuticals: process vessel and vials on a tray. */
export function IsoPharma({ className, compact }: IsoProps) {
  const vials: [number, number][] = [[34, -22], [48, 4], [24, 22], [56, 32]];
  return (
    <IsoSvg viewBox="-110 -150 215 210" className={className} compact={compact}>
      <Shadow x={0} y={0} r={80} opacity={0.12} />
      <g data-part="tray">
        <Box x={-70} y={-50} w={140} d={100} h={8} tone={T.steelD} />
      </g>
      <g data-part="vessel">
        <Cyl x={-24} y={-12} z={8} r={28} h={62} tone={T.steel} cap="dome" capH={16} />
        <Ring x={-24} y={-12} z={48} r={28.5} stroke="#26262A" w={2.5} />
        <Cyl x={-24} y={-12} z={92} r={4} h={10} tone={T.steelD} />
      </g>
      <g data-part="vials">
        {vials.map(([x, y]) => (
          <g key={`${x}${y}`} data-item="">
            <Cyl x={x} y={y} z={8} r={6} h={22} tone={GLASS} />
            <Cyl x={x} y={y} z={30} r={6.4} h={5} tone={T.gold} />
          </g>
        ))}
      </g>
      <g data-part="check">
        <CheckBadge at={[-24, -12, 118]} r={10} />
      </g>
    </IsoSvg>
  );
}

/** Power & utilities: transmission pylon and transformer. */
export function IsoPower({ className, compact }: IsoProps) {
  const base: [number, number][] = [[30, -70], [56, -70], [56, -44], [30, -44]];
  const top: [number, number, number] = [43, -57, 170];
  return (
    <IsoSvg viewBox="-90 -215 210 255" className={className} compact={compact}>
      <Shadow x={0} y={0} r={80} opacity={0.12} />
      <g data-part="pylon" stroke="#DCDCD9">
        {base.map(([x, y]) => (
          <Line key={`${x}${y}`} pts={[[x, y, 0], [43 + (x - 43) * 0.3, -57 + (y + 57) * 0.3, 120], top]} stroke="#DCDCD9" w={2.5} />
        ))}
        <Line pts={[[30, -70, 0], [56, -44, 60]]} stroke="#B4B4B8" w={1.5} detail />
        <Line pts={[[56, -44, 0], [30, -70, 60]]} stroke="#B4B4B8" w={1.5} detail />
        <Line pts={[[43, -90, 140], [43, -24, 140]]} stroke="#DCDCD9" w={3} />
        <Line pts={[[43, -80, 118], [43, -34, 118]]} stroke="#DCDCD9" w={3} />
      </g>
      <g data-part="lines">
        <Line pts={[[43, -90, 140], [-40, -90, 118]]} stroke="#26262A" w={1.5} />
        <Line pts={[[43, -24, 140], [-40, -24, 118]]} stroke="#26262A" w={1.5} />
      </g>
      <g data-part="transformer">
        <Box x={-50} y={-10} w={56} d={44} h={40} tone={T.steelD} />
        <Face face="left" at={[-50, 34, 40]} detail>
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={5 + i * 5.6} y="6" width="2.4" height="28" fill="#8A8A8F" />
          ))}
        </Face>
        {[-36, -22, -8].map((x) => (
          <g key={x}>
            <Cyl x={x} y={6} z={40} r={3.4} h={16} tone={T.royal} />
            <Cyl x={x} y={6} z={56} r={4} h={3} tone={T.gold} />
          </g>
        ))}
      </g>
    </IsoSvg>
  );
}

/** Transportation: rail wagon on bogies and track. */
export function IsoTransport({ className, compact }: IsoProps) {
  return (
    <IsoSvg viewBox="-125 -110 235 175" className={className} compact={compact}>
      <g data-part="track">
        {Array.from({ length: 9 }, (_, i) => (
          <Box key={i} x={-100 + i * 24} y={-26} w={8} d={52} h={3} tone={T.steelD} />
        ))}
        <Line pts={[[-104, -14, 4], [104, -14, 4]]} stroke="#8A8A8F" w={3} />
        <Line pts={[[-104, 14, 4], [104, 14, 4]]} stroke="#8A8A8F" w={3} />
      </g>
      <g data-part="wagon">
        <Box x={-64} y={-12} z={10} w={18} d={24} h={8} tone={T.ink} />
        <Box x={30} y={-12} z={10} w={18} d={24} h={8} tone={T.ink} />
        <Box x={-76} y={-20} z={18} w={136} d={40} h={44} tone={T.royal} />
        <Box x={-74} y={-18} z={62} w={132} d={36} h={4} tone={T.navy} />
        <Face face="left" at={[-76, 20, 62]}>
          <rect x="0" y="30" width="136" height="3.5" fill="#26262A" />
          <g data-detail="">
            {[10, 40, 70, 100].map((x) => (
              <rect key={x} x={x} y="8" width="22" height="12" rx="1.5" fill="#26262A" opacity=".55" />
            ))}
          </g>
        </Face>
        <Face face="left" at={[-76, 14, 14]}>
          {[6, 22, 100, 116].map((x) => (
            <circle key={x} cx={x} cy="0" r="6" fill="#26262A" />
          ))}
        </Face>
      </g>
      <g data-part="check">
        <CheckBadge at={[-8, 0, 96]} r={10} />
      </g>
    </IsoSvg>
  );
}

/** Food & beverage: silos and a hygienic mixing tank. */
export function IsoFood({ className, compact }: IsoProps) {
  return (
    <IsoSvg viewBox="-100 -165 200 215" className={className} compact={compact}>
      <Shadow x={0} y={0} r={80} opacity={0.12} />
      <g data-part="silos">
        <g data-item="">
          <Cyl x={-36} y={-36} r={22} h={84} tone={T.steel} cap="cone" capH={22} />
          <Ring x={-36} y={-36} z={60} r={22.4} stroke="#8A8A8F" w={1.5} detail />
        </g>
        <g data-item="">
          <Cyl x={16} y={-56} r={18} h={70} tone={T.steel} cap="cone" capH={18} />
          <Ring x={16} y={-56} z={48} r={18.4} stroke="#8A8A8F" w={1.5} detail />
        </g>
      </g>
      <g data-part="pipe">
        <Line pts={[[-36, -14, 20], [-36, 20, 20], [20, 20, 20]]} stroke="#B4B4B8" w={4} />
      </g>
      <g data-part="tank">
        <Cyl x={34} y={26} r={22} h={40} tone={T.steel} cap="dome" capH={10} />
        <Ring x={34} y={26} z={28} r={22.4} stroke="#26262A" w={2.5} />
        <Cyl x={34} y={26} z={50} r={3} h={14} tone={T.navy} />
      </g>
    </IsoSvg>
  );
}
