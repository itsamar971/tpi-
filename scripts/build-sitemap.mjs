/**
 * Writes public/sitemap.xml from the site's own data, so new pages are never missed.
 * Runs before every build (see "prebuild" in package.json). Needs Node 22.6+ (type stripping).
 */
import { writeFileSync } from 'node:fs';
import { BRAND, INDUSTRIES, SERVICES } from '../src/data/site.ts';

const pages = [
  ['/', 1.0],
  ['/services', 0.9],
  ...SERVICES.map((s) => [`/services/${s.slug}`, 0.8]),
  ['/industries', 0.8],
  ...INDUSTRIES.map((i) => [`/industries/${i.slug}`, 0.7]),
  ['/how-we-work', 0.7],
  ['/about', 0.7],
  ['/about/quality', 0.6],
  ['/about/locations', 0.6],
  ['/sample-report', 0.5],
  ['/contact', 0.8],
  ['/privacy', 0.2],
  ['/terms', 0.2],
];
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p, pr]) => `  <url><loc>${BRAND.url}${p}</loc><lastmod>${today}</lastmod><priority>${pr.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`sitemap.xml: ${pages.length} pages`);
