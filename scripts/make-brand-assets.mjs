// Generates cropped web-ready SVGs and raster fallbacks from the official
// brand identity SVGs in brand/SYNCJS_BRAND_IDENTITY/02_Logo_Files/.
// Outputs:
//   public/brand/syncjs-mark.svg   tightly cropped geometric mark
//   public/brand/syncjs-logo.svg   tightly cropped primary horizontal lockup
//   public/brand/syncjs-mark.png   256x256 transparent mark (for OG cards & manifest)
//   public/brand/syncjs-logo.png   1200px wide transparent primary lockup (for JSON-LD)
//   src/app/icon.svg               adaptive light/dark favicon
//   src/app/icon.png               256x256 transparent favicon
//   src/app/apple-icon.png         180x180 iOS icon on #F5FAFA canvas
// Run: npm run brand:assets
import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const MARK_SRC =
  "brand/SYNCJS_BRAND_IDENTITY/02_Logo_Files/03_Logo_Mark/SyncJS_Logo-Mark_On-Light_Transparent.svg";
const LOGO_SRC =
  "brand/SYNCJS_BRAND_IDENTITY/02_Logo_Files/01_Primary_Logo/SyncJS_Primary-Logo_On-Light_Transparent.svg";

const INK = "#172b2d";
const CANVAS_HEX = "#f5fafa";
const CANVAS = { r: 0xf5, g: 0xfa, b: 0xfa, alpha: 1 };

function extractShapes(svgText) {
  const shapes = [];
  for (const match of svgText.matchAll(/<(path|rect)\b[^>]*\/?>/g)) {
    const cleaned = match[0].replace(/\s+class="[^"]*"/g, "").replace(/\s*\/>$/, "/>");
    shapes.push(`  ${cleaned}`);
  }
  return shapes.join("\n");
}

function buildSvg({ viewBox, body, fill = INK, style }) {
  const styleBlock = style ? `\n  <style>${style}</style>` : "";
  const groupOpen = fill ? `<g fill="${fill}">` : `<g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${styleBlock}\n  ${groupOpen}\n${body}\n  </g>\n</svg>\n`;
}

async function measureSvgBounds(svgBuffer, artboardSize = 1080) {
  const { data, info } = await sharp(svgBuffer, { density: 144 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 5) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const scale = artboardSize / width;
  return {
    x: minX * scale,
    y: minY * scale,
    w: (maxX - minX + 1) * scale,
    h: (maxY - minY + 1) * scale,
  };
}

function paddedSquareViewBox(bounds, paddingFraction) {
  const cx = bounds.x + bounds.w / 2;
  const cy = bounds.y + bounds.h / 2;
  const maxDim = Math.max(bounds.w, bounds.h);
  const side = Math.round(maxDim / (1 - 2 * paddingFraction));
  const x = +(cx - side / 2).toFixed(3);
  const y = +(cy - side / 2).toFixed(3);
  return `${x} ${y} ${side} ${side}`;
}

const [markSrcText, logoSrcText] = await Promise.all([
  readFile(MARK_SRC, "utf8"),
  readFile(LOGO_SRC, "utf8"),
]);

const markShapes = extractShapes(markSrcText);
const logoShapes = extractShapes(logoSrcText);

// Exact geometric bounds of the 3-piece mark on its 1080x1080 artboard (5:6 ratio).
const markBounds = { x: 294.545, y: 245.455, w: 490.91, h: 589.09 };

// Measure primary lockup bounds and add a 1-unit safety margin so no curve edge clips.
const measuredLogo = await measureSvgBounds(Buffer.from(logoSrcText));
const margin = 1;
const logoBounds = {
  x: +(measuredLogo.x - margin).toFixed(2),
  y: +(measuredLogo.y - margin).toFixed(2),
  w: +(measuredLogo.w + margin * 2).toFixed(2),
  h: +(measuredLogo.h + margin * 2).toFixed(2),
};

const markCroppedSvg = buildSvg({
  viewBox: `${markBounds.x} ${markBounds.y} ${markBounds.w} ${markBounds.h}`,
  body: markShapes,
});

const logoCroppedSvg = buildSvg({
  viewBox: `${logoBounds.x} ${logoBounds.y} ${logoBounds.w} ${logoBounds.h}`,
  body: logoShapes,
});

const adaptiveFaviconSvg = buildSvg({
  viewBox: paddedSquareViewBox(markBounds, 0.08),
  fill: null,
  style: `.m{fill:${INK}}@media(prefers-color-scheme:dark){.m{fill:${CANVAS_HEX}}}`,
  body: markShapes.replace(/<(path|rect)\b/g, '<$1 class="m"'),
});

await mkdir("public/brand", { recursive: true });

await Promise.all([
  writeFile("public/brand/syncjs-mark.svg", markCroppedSvg, "utf8"),
  writeFile("public/brand/syncjs-logo.svg", logoCroppedSvg, "utf8"),
  writeFile("src/app/icon.svg", adaptiveFaviconSvg, "utf8"),
]);

// Raster fallbacks rendered at high vector density.
const markOgSvg = buildSvg({
  viewBox: paddedSquareViewBox(markBounds, 0.04),
  body: markShapes,
});

const markFaviconPngSvg = buildSvg({
  viewBox: paddedSquareViewBox(markBounds, 0.08),
  body: markShapes,
});

const appleIconSvg = buildSvg({
  viewBox: paddedSquareViewBox(markBounds, 0.18),
  body: markShapes,
});

await Promise.all([
  sharp(Buffer.from(markOgSvg), { density: 300 })
    .resize(256, 256)
    .png({ palette: true, quality: 95, compressionLevel: 9 })
    .toFile("public/brand/syncjs-mark.png"),
  sharp(Buffer.from(logoCroppedSvg), { density: 300 })
    .resize({ width: 1200 })
    .png({ compressionLevel: 9 })
    .toFile("public/brand/syncjs-logo.png"),
  sharp(Buffer.from(markFaviconPngSvg), { density: 300 })
    .resize(256, 256)
    .png({ palette: true, quality: 95, compressionLevel: 9 })
    .toFile("src/app/icon.png"),
  sharp(Buffer.from(appleIconSvg), { density: 300 })
    .resize(180, 180)
    .flatten({ background: CANVAS })
    .png({ compressionLevel: 9 })
    .toFile("src/app/apple-icon.png"),
]);

console.log("markBounds", markBounds, "logoBounds", logoBounds);
