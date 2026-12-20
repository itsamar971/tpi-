import type { ComponentType } from 'react';
import type { IsoKey } from '@/data/site';
import type { IsoProps } from './core';
import { IsoArt } from './IsoArt';
import { FIGURES } from './figures.gen';
import { IsoRefinery as OldRefinery } from './IsoRefinery';
import { IsoInspector as OldInspector } from './IsoInspector';
import { IsoFlange as OldFlange } from './IsoFlange';
import { IsoFactory as OldFactory } from './IsoFactory';
import { IsoWeld as OldWeld } from './IsoWeld';
import { IsoUTProbe as OldUTProbe } from './IsoUTProbe';
import { IsoCrate as OldCrate } from './IsoCrate';
import { IsoClipboard as OldClipboard } from './IsoClipboard';
import { IsoGlobe as OldGlobe } from './IsoGlobe';
import { IsoTruck as OldTruck } from './IsoTruck';
import { IsoPharma as OldPharma, IsoPower as OldPower, IsoTransport as OldTransport, IsoFood as OldFood } from './IsoIndustry';

/** The detailed anatomy figure when it has been built, else the earlier drawing. */
function figure(name: string, Old: ComponentType<IsoProps>): ComponentType<IsoProps> {
  const Fig = (props: IsoProps) => (FIGURES[name] ? <IsoArt name={name} className={props.className} /> : <Old {...props} />);
  Fig.displayName = `Iso(${name})`;
  return Fig;
}
const IsoRefinery = figure('refinery', OldRefinery);
const IsoInspector = figure('inspector', OldInspector);
const IsoFlange = figure('flange', OldFlange);
const IsoFactory = figure('factory', OldFactory);
const IsoWeld = figure('weld', OldWeld);
const IsoUTProbe = figure('utprobe', OldUTProbe);
const IsoCrate = figure('crate', OldCrate);
const IsoClipboard = figure('clipboard', OldClipboard);
const IsoGlobe = figure('globe', OldGlobe);
const IsoTruck = figure('truck', OldTruck);
const IsoPharma = figure('pharma', OldPharma);
const IsoPower = figure('power', OldPower);
const IsoTransport = figure('transport', OldTransport);
const IsoFood = figure('food', OldFood);

export {
  IsoArt,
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
