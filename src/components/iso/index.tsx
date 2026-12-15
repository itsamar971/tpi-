import type { ComponentType } from 'react';
import type { IsoKey } from '@/data/site';
import type { IsoProps } from './core';
import { IsoRefinery } from './IsoRefinery';
import { IsoInspector } from './IsoInspector';
import { IsoFlange } from './IsoFlange';
import { IsoFactory } from './IsoFactory';
import { IsoWeld } from './IsoWeld';
import { IsoUTProbe } from './IsoUTProbe';
import { IsoCrate } from './IsoCrate';
import { IsoClipboard } from './IsoClipboard';
import { IsoGlobe } from './IsoGlobe';
import { IsoTruck } from './IsoTruck';
import { IsoPharma, IsoPower, IsoTransport, IsoFood } from './IsoIndustry';

export {
  IsoRefinery,
  IsoInspector,
  IsoFlange,
  IsoFactory,
  IsoWeld,
  IsoUTProbe,
  IsoCrate,
  IsoClipboard,
  IsoGlobe,
  IsoTruck,
  IsoPharma,
  IsoPower,
  IsoTransport,
  IsoFood,
};

export const ISO: Record<IsoKey, ComponentType<IsoProps>> = {
  refinery: IsoRefinery,
  inspector: IsoInspector,
  flange: IsoFlange,
  factory: IsoFactory,
  weld: IsoWeld,
  utprobe: IsoUTProbe,
  crate: IsoCrate,
  clipboard: IsoClipboard,
  globe: IsoGlobe,
  truck: IsoTruck,
  pharma: IsoPharma,
  power: IsoPower,
  transport: IsoTransport,
  food: IsoFood,
};

/** Render any illustration by key. `compact` drops fine detail for small sizes. */
export function Iso({ name, ...props }: { name: IsoKey } & IsoProps) {
  const C = ISO[name];
  return <C {...props} />;
}
