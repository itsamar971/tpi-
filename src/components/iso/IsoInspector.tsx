import { Box, Cyl, Face, IsoSvg, Shadow, T, type IsoProps } from './core';

/** Minimal inspector in a hard hat, holding a tablet with a gold check. */
export function IsoInspector({ className, compact }: IsoProps) {
  return (
    <IsoSvg viewBox="-46 -132 92 150" className={className} compact={compact}>
      <Shadow x={2} y={0} r={26} opacity={0.22} />
      <g data-part="body">
        <Box x={-6} y={-12} w={10} d={9} h={46} tone={T.navy} />
        <Box x={-6} y={3} w={10} d={9} h={46} tone={T.navy} />
        <Box x={-8} y={-14} z={46} w={14} d={28} h={44} tone={T.royal} />
        <Box x={-8.2} y={-14.2} z={66} w={14.4} d={28.4} h={4} tone={T.steelD} detail />
        <Cyl x={-1} y={0} z={90} r={4} h={4} tone={T.steelD} />
        <Cyl x={-1} y={0} z={93} r={8} h={10} tone={T.steel} cap="dome" capH={5} />
      </g>
      <g data-part="hat">
        <Cyl x={-1} y={0} z={104} r={10.5} h={1.5} tone={T.gold} />
        <Cyl x={-1} y={0} z={105} r={8.6} h={2} tone={T.gold} cap="dome" capH={8} />
      </g>
      <g data-part="arms">
        <Box x={6} y={-14} z={70} w={13} d={5} h={6} tone={T.royal} />
        <Box x={6} y={9} z={70} w={13} d={5} h={6} tone={T.royal} />
      </g>
      <g data-part="tablet">
        <Box x={18} y={-15} z={66} w={3} d={30} h={26} tone={T.ink} />
        <Face face="right" at={[21, 15, 92]}>
          <rect x="2.5" y="2.5" width="25" height="21" rx="1.5" fill="#F4F4F1" />
          <path data-part="check" d="M8,13 L13,18 L22,7" fill="none" stroke="#1E4FA8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </Face>
      </g>
    </IsoSvg>
  );
}
