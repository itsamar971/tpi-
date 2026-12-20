/** Equirectangular projection for the dotted map. MUST match scripts/build-world-dots.mjs. */
export const MAP_W = 1000;
const NORTH = 80;
const SOUTH = -58;
export const MAP_H = (MAP_W * (NORTH - SOUTH)) / 360;

export function project(lat: number, lng: number): [number, number] {
  return [((lng + 180) / 360) * MAP_W, ((NORTH - lat) / (NORTH - SOUTH)) * MAP_H];
}
