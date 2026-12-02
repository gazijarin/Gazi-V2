// Builds the standalone pages (/links and /art) alongside the React site.
//
// - `npm run build` writes links.html + links/index.html and art.html +
//   art/index.html, so gazijarin.com/links and gazijarin.com/art (with or
//   without a trailing slash) load directly, with no redirect and no 404.
//   (GitHub Pages can't route React paths on a fresh load.)
// - Art images are resized to phone/desktop sizes during the build (needs the
//   `sharp` dev dependency; without it the page just uses the originals).
// - `npm run dev` serves both live at http://localhost:5173/links and /art.

import { readFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, "..");
const ART_DIR = "/assets/art/";
const fresh = (file) => import(`${pathToFileURL(path.join(dir, file)).href}?t=${Date.now()}`);

async function renderInfo() {
  const [{ default: config }, { renderInfoPage }] = await Promise.all([fresh("links.config.mjs"), fresh("render.mjs")]);
  let yt = {};
  try {
    yt = JSON.parse(await readFile(path.join(dir, "youtube.json"), "utf8"));
  } catch {
    console.warn("[links] info/youtube.json missing; run `npm run links:youtube`.");
  }
  return renderInfoPage(config, yt);
}

// Width/height from a JPEG or PNG header, for when sharp isn't available.
function imageSize(buf) {
  if (buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) return null;
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  return null;
}

async function loadSharp() {
  try {
    return (await import("sharp")).default;
  } catch {
    return null;
  }
}

// Returns piece data for the page, plus resized files to write into the build.
async function prepareArt(config, { optimize }) {
  const sharp = optimize ? await loadSharp() : null;
  if (optimize && !sharp) console.warn("[art] sharp not installed; using full-size images. Run `npm install`.");
  const pieces = [];
  const files = [];
  for (const piece of config.pieces) {
    const src = ART_DIR + piece.file;
    const abs = path.join(root, "public", src);
    let buf;
    try {
      buf = await readFile(abs);
    } catch {
      throw new Error(`[art] info/art.config.mjs lists "${piece.file}" but public${src} doesn't exist.`);
    }
    const out = { title: piece.title, src, large: src, thumb: src, srcset: "", w: 0, h: 0, color: "" };
    if (sharp) {
      const img = sharp(buf, { failOn: "none" }).rotate();
      const meta = await sharp(buf).metadata();
      const swap = (meta.orientation ?? 1) >= 5;
      out.w = swap ? meta.height : meta.width;
      out.h = swap ? meta.width : meta.height;
      const { dominant } = await sharp(buf).stats();
      out.color = `rgb(${dominant.r},${dominant.g},${dominant.b})`;
      const base = path.basename(piece.file, path.extname(piece.file));
      const set = [];
      for (const width of [600, 1200]) {
        if (width >= out.w) {
          set.push({ url: src, w: out.w }); // original is already small enough
          break;
        }
        const fileName = `assets/art/web/${base}-${width}.jpg`;
        const data = await img.clone().resize({ width }).jpeg({ quality: 78, progressive: true, mozjpeg: true }).toBuffer();
        files.push({ fileName, source: data });
        set.push({ url: `/${fileName}`, w: width });
      }
      out.thumb = set[0].url;
      out.large = set[set.length - 1].url;
      out.srcset = set.map((s) => `${s.url} ${s.w}w`).join(", ");
    } else {
      const size = imageSize(buf) ?? { w: 4, h: 5 };
      out.w = size.w;
      out.h = size.h;
    }
    pieces.push(out);
  }
  return { pieces, files };
}

async function renderArt({ optimize }) {
  const [{ default: config }, { renderArtPage }] = await Promise.all([fresh("art.config.mjs"), fresh("render-art.mjs")]);
  const { pieces, files } = await prepareArt(config, { optimize });
  return { html: renderArtPage(config, pieces), files };
}

export default function infoPage() {
  // Must not return anything: Vite treats a returned function as a late hook.
  const serve = (server) => {
    server.middlewares.use(async (req, res, next) => {
      const url = (req.url || "").split("?")[0].replace(/\/$/, "").replace(/\.html$/, "");
      if (url !== "/links" && url !== "/art") return next();
      try {
        const html = url === "/links" ? await renderInfo() : (await renderArt({ optimize: false })).html;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(html);
      } catch (err) {
        next(err);
      }
    });
  };

  return {
    name: "gazi-standalone-pages",
    configureServer: serve,
    async generateBundle() {
      const info = await renderInfo();
      this.emitFile({ type: "asset", fileName: "links.html", source: info });
      this.emitFile({ type: "asset", fileName: "links/index.html", source: info });

      const art = await renderArt({ optimize: true });
      this.emitFile({ type: "asset", fileName: "art.html", source: art.html });
      this.emitFile({ type: "asset", fileName: "art/index.html", source: art.html });
      for (const f of art.files) this.emitFile({ type: "asset", fileName: f.fileName, source: f.source });
    },
  };
}
