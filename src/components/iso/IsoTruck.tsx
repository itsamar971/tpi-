import { Box, Face, IsoSvg, Shadow, T, type IsoProps } from './core';

/** Delivery truck with a schedule calendar and clock (expediting). */
export function IsoTruck({ className, compact }: IsoProps) {
  return (
    <IsoSvg viewBox="-130 -150 250 220" className={className} compact={compact}>
      <g data-part="calendar">
        <Box x={-70} y={-86} w={56} d={5} h={64} tone={T.steel} />
        <Face face="left" at={[-70, -81, 64]}>
          <rect x="0" y="0" width="56" height="13" fill="#F4F4F1" />
          {[12, 28, 44].map((x) => (
            <rect key={x} x={x - 1} y="-4" width="2.5" height="8" rx="1" fill="#26262A" />
          ))}
          {Array.from({ length: 12 }, (_, i) => {
            const cx = 5 + (i % 4) * 12.5;
            const cy = 19 + Math.floor(i / 4) * 14;
            const hot = i === 6;
            return <rect key={i} x={cx} y={cy} width="9" height="10" rx="1" fill={hot ? '#1E4FA8' : '#EDEDEA'} />;
          })}
          <path data-part="cal-check" d="M32,38 L34.5,41 L39,35" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </Face>
      </g>

      <g data-part="clock">
        <Box x={20} y={-72} w={8} d={8} h={72} tone={T.navy} />
        <Face face="left" at={[0, -64, 90]}>
          <g transform="translate(24 0)">
            <circle r="22" fill="#26262A" />
            <circle r="18" fill="#FFFFFF" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return <circle key={i} cx={Math.cos(a) * 14.5} cy={Math.sin(a) * 14.5} r="1.1" fill="#8A8A8F" data-detail="" />;
            })}
            <g data-part="hand-h">
              <line x1="0" y1="0" x2="0" y2="-9" stroke="#26262A" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <g data-part="hand-m">
              <line x1="0" y1="0" x2="12" y2="0" stroke="#26262A" strokeWidth="2" strokeLinecap="round" />
            </g>
            <circle r="2" fill="#26262A" />
          </g>
        </Face>
      </g>

      <g data-part="truck">
        <Shadow x={-10} y={0} r={66} opacity={0.16} />
        <Box x={-80} y={-20} z={12} w={92} d={40} h={46} tone={T.steel} />
        <Face face="left" at={[-80, 20, 58]} detail>
          <rect x="0" y="34" width="92" height="4" fill="#26262A" />
          <rect x="8" y="8" width="40" height="5" fill="#DCDCD9" />
        </Face>
        <Box x={14} y={-18} z={10} w={32} d={36} h={34} tone={T.royal} />
        <Box x={14} y={-18} z={6} w={34} d={36} h={6} tone={T.ink} />
        <Face face="right" at={[46, 18, 44]}>
          <rect x="4" y="3" width="28" height="13" rx="1.5" fill="#26262A" opacity=".85" />
          <rect x="4" y="25" width="6" height="3" fill="#FFFFFF" />
          <rect x="26" y="25" width="6" height="3" fill="#FFFFFF" />
        </Face>
        <Face face="left" at={[14, 18, 44]}>
          <rect x="16" y="3" width="12" height="11" rx="1.5" fill="#26262A" opacity=".75" />
        </Face>
        <Face face="left" at={[-80, 20, 12]}>
          {[16, 58, 112].map((x) => (
            <g key={x} transform={`translate(${x} 2)`}>
              <circle r="10" fill="#26262A" />
              <circle r="4" fill="#DCDCD9" />
            </g>
          ))}
        </Face>
      </g>
    </IsoSvg>
  );
}
