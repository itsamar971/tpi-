/**
 * Builds public/world-dots.svg: a dotted world map from Natural Earth land (via world-atlas).
 * Run: node scripts/build-world-dots.mjs
 * The projection MUST match src/lib/worldMap.ts (equirectangular, same bounds and size).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';

const W = 1000;
const NORTH = 80;
const SOUTH = -58; // Antarctica left out
const H = (W * (NORTH - SOUTH)) / 360;
const STEP = 6.2; // px between dots
const R = 1.7;

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-50m.json', import.meta.url)));
const land = feature(topo, topo.objects.land);

// Every ring of every polygon; the even-odd rule over all of them handles holes.
const rings = [];
for (const f of land.features ?? [land]) {
  const g = f.geometry;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  for (const p of polys) for (const r of p) rings.push(r);
}
// Bounding boxes make the test fast.
const boxes = rings.map((r) => {
  let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
  for (const [x, y] of r) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
  return [a, b, c, d];
});

function onLand(lon, lat) {
  let inside = false;
  for (let k = 0; k < rings.length; k++) {
    const [a, b, c, d] = boxes[k];
    if (lon < a || lon > c || lat < b || lat > d) continue;
    const r = rings[k];
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [xi, yi] = r[i], [xj, yj] = r[j];
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
    }
  }
  return inside;
}

const dots = [];
let row = 0;
for (let y = STEP / 2; y < H; y += STEP * 0.866, row++) {
  for (let x = (row % 2 ? STEP : STEP / 2); x < W; x += STEP) {
    const lon = (x / W) * 360 - 180;
    const lat = NORTH - (y / H) * (NORTH - SOUTH);
    if (onLand(lon, lat)) dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R}"/>`);
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H.toFixed(2)}" fill="#C9C9C4">${dots.join('')}</svg>\n`;
writeFileSync(new URL('../public/world-dots.svg', import.meta.url), svg);
console.log(`world-dots.svg: ${dots.length} dots, ${(svg.length / 1024).toFixed(0)} KB, ${W}×${H.toFixed(1)}`);
