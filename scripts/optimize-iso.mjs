// Rewrites the path data of the built figures in fewer bytes, without changing any shape:
// relative commands, implied commands and dropped separators, at the figures' own 0.1 precision.
// Run after rebuilding the figures: `npm run optimize:iso`. Safe to run twice.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { optimize } from 'svgo';

const PUBLIC = new URL('../public/', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const config = {
  multipass: false,
  plugins: [
    {
      name: 'convertPathData',
      params: { floatPrecision: 1, transformPrecision: 3, makeArcs: false, forceAbsolutePath: false, removeUseless: false, collapseRepeated: false, utilizeAbsolute: true },
    },
  ],
};
const shrink = (svg) => optimize(svg, config).data;

let before = 0;
let after = 0;
const report = (name, a, b) => {
  before += a;
  after += b;
  console.log(`${name.padEnd(28)} ${String(a).padStart(9)} -> ${String(b).padStart(9)}  ${(100 - (b / a) * 100).toFixed(0)}%`);
};

for (const f of readdirSync(join(PUBLIC, 'iso')).filter((f) => f.endsWith('.svg'))) {
  const p = join(PUBLIC, 'iso', f);
  const src = readFileSync(p, 'utf8');
  const out = shrink(src);
  writeFileSync(p, out);
  report(`iso/${f}`, src.length, out.length);
}

// The hero plant page: optimise each inline <svg> and leave the rest of the page as it is.
const plantPath = join(PUBLIC, 'plant-inspection.html');
const page = readFileSync(plantPath, 'utf8');
// Only the markup before the first <script>: the scripts hold <svg templates of their own.
const cut = page.indexOf('<script');
const head = cut < 0 ? page : page.slice(0, cut);
const plant =
  head.replace(/<svg\b[^>]*>(?:(?!<svg\b)[\s\S])*?<\/svg>/g, (svg) => {
    try {
      return shrink(svg);
    } catch {
      return svg;
    }
  }) + (cut < 0 ? '' : page.slice(cut));
writeFileSync(plantPath, plant);
report('plant-inspection.html', page.length, plant.length);
console.log(`total ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);

// The first-visit loader: its drawings are JSON string constants (`const STAGE = "<svg…"`).
const loaderPath = join(PUBLIC, 'loader', 'plasma-loader.js');
const loader = readFileSync(loaderPath, 'utf8');
const lean = loader.replace(/^(const [A-Z_]+ = )(".*");$/gm, (line, head, str) => {
  const value = JSON.parse(str);
  if (!value.includes("<svg")) return line;
  const svgs = value.replace(/<svg\b[^>]*>(?:(?!<svg\b)[\s\S])*?<\/svg>/g, (svg) => {
    try {
      // HTML-style boolean attributes (data-hole) are not XML: give them an empty value.
      return shrink(svg.replace(/(<[^>]*?\s)(data-[\w-]+)(?=[\s/>])(?!=)/g, '$1$2=""'));
    } catch {
      return svg;
    }
  });
  return head + JSON.stringify(svgs) + ';';
});
writeFileSync(loaderPath, lean);
report('loader/plasma-loader.js', loader.length, lean.length);
