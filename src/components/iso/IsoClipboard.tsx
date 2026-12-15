import { Box, Face, IsoSvg, Shadow, T, type IsoProps } from './core';

const SHIELD = 'M25,0 L50,8 L50,30 C50,46 38,56 25,62 C12,56 0,46 0,30 L0,8 Z';
const ROWS = [16, 36, 56, 76];

/** Upright checklist on a clipboard, with a shield in front (QA/QC, audits). */
export function IsoClipboard({ className, compact }: IsoProps) {
  return (
    <IsoSvg viewBox="-75 -140 175 190" className={className} compact={compact}>
      <Shadow x={0} y={10} r={62} opacity={0.14} />
      <g data-part="board">
        <Box x={-50} y={0} w={78} d={6} h={110} tone={T.navy} />
        <Face face="left" at={[-50, 6, 110]}>
          <rect x="5" y="8" width="68" height="96" fill="#FFFFFF" />
          <rect x="26" y="2" width="26" height="9" rx="2" fill="#26262A" />
          {ROWS.map((y) => (
            <g key={y}>
              <rect x="12" y={y + 4} width="10" height="10" rx="1.5" fill="none" stroke="#8A8A8F" strokeWidth="1.6" />
              <rect x="28" y={y + 6} width="34" height="2.4" fill="#DCDCD9" />
              <rect x="28" y={y + 11} width="22" height="2" fill="#EDEDEA" data-detail="" />
            </g>
          ))}
          <g data-part="checks">
            {ROWS.slice(0, 3).map((y) => (
              <path key={y} d={`M13.5,${y + 9} L17,${y + 12.5} L23,${y + 3}`} fill="none" stroke="#1E4FA8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </g>
        </Face>
      </g>
      <g data-part="shield">
        <Face face="right" at={[40, 52, 70]}>
          <path d={SHIELD} fill="#26262A" />
        </Face>
        <Face face="right" at={[46, 52, 70]}>
          <path d={SHIELD} fill="#F4F4F1" />
          <path d={SHIELD} fill="none" stroke="#26262A" strokeWidth="2" transform="translate(5 5) scale(.8)" />
          <path data-part="shield-check" d="M15,31 L22,38 L36,22" fill="none" stroke="#1E4FA8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </Face>
      </g>
    </IsoSvg>
  );
}
