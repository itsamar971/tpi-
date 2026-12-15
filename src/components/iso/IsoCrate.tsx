import { Box, Cyl, Face, IsoSvg, Shadow, T, type IsoProps } from './core';

/** Shipping container, export crate and a stamped document stack. */
export function IsoCrate({ className, compact }: IsoProps) {
  return (
    <IsoSvg viewBox="-130 -170 235 245" className={className} compact={compact}>
      <Shadow x={-20} y={0} r={100} opacity={0.12} />
      <g data-part="container">
        <Box x={-120} y={-74} w={150} d={56} h={62} tone={T.royal} />
        <Face face="left" at={[-120, -18, 62]} detail>
          {Array.from({ length: 18 }, (_, i) => (
            <line key={i} x1={6 + i * 8} y1="3" x2={6 + i * 8} y2="59" stroke="#fff" strokeOpacity=".16" strokeWidth="1.5" />
          ))}
        </Face>
        <Face face="right" at={[30, -18, 62]}>
          <line x1="28" y1="4" x2="28" y2="58" stroke="#26262A" strokeWidth="1.5" />
          <rect x="22" y="26" width="3" height="10" fill="#26262A" />
          <rect x="31" y="26" width="3" height="10" fill="#26262A" />
        </Face>
      </g>

      <g data-part="crate">
        <Box x={22} y={-8} w={54} d={54} h={50} tone={T.steel} />
        <Face face="left" at={[22, 46, 50]}>
          <rect x="0" y="0" width="54" height="50" fill="none" stroke="#B4B4B8" strokeWidth="3" />
          <line x1="0" y1="0" x2="54" y2="50" stroke="#B4B4B8" strokeWidth="3" />
          <g data-detail="" fill="#8A8A8F">
            <rect x="8" y="34" width="12" height="2" />
            <rect x="8" y="39" width="18" height="2" />
          </g>
        </Face>
        <Face face="right" at={[76, 46, 50]}>
          <rect x="0" y="0" width="54" height="50" fill="none" stroke="#8A8A8F" strokeWidth="3" />
          <g data-detail="">
            <path d="M20,30 L20,16 M15,21 L20,15 L25,21" stroke="#26262A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M34,30 L34,16 M29,21 L34,15 L39,21" stroke="#26262A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        </Face>
      </g>

      <g data-part="docs">
        {[0, 1, 2].map((i) => (
          <Box key={i} x={-74 + i * 2} y={14 - i * 2} z={i * 4} w={44} d={34} h={3} tone={T.steel} data-item="" />
        ))}
        <Face face="top" at={[-70, 10, 11]} detail>
          {[6, 11, 16, 21].map((y) => (
            <rect key={y} x="6" y={y} width={y === 21 ? 16 : 26} height="1.6" fill="#B4B4B8" />
          ))}
        </Face>
        <Face face="top" at={[-70, 10, 11]}>
          <g data-part="stamp-mark" transform="translate(32 24)">
            <circle r="7" fill="none" stroke="#1E4FA8" strokeWidth="2" />
            <path d="M-3,0 L-1,2.5 L3.5,-2.5" fill="none" stroke="#1E4FA8" strokeWidth="2" strokeLinecap="round" />
          </g>
        </Face>
      </g>
      <g data-part="stamp">
        <Box x={-48} y={22} z={26} w={14} d={10} h={5} tone={T.gold} />
        <Cyl x={-41} y={27} z={31} r={2.4} h={10} tone={T.ink} />
        <Cyl x={-41} y={27} z={41} r={5} h={5} tone={T.ink} cap="dome" capH={3} />
      </g>
    </IsoSvg>
  );
}
