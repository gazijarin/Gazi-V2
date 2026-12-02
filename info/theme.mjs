// Shared look for the standalone pages (/links and /art): your site's navy +
// green palette and NTR font, plus small helpers.

import { icons } from "./icons.mjs";

export const SITE = "https://www.gazijarin.com";

export const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const svg = (name, cls = "") => {
  const d = icons[name];
  if (!d) throw new Error(`Unknown icon "${name}". Options: ${Object.keys(icons).join(", ")}`);
  return `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
};

export const BASE_CSS = /* css */ `
@font-face{font-family:"NTR";src:url(/info-assets/ntr-latin.woff2) format("woff2");font-display:swap;ascent-override:88%;descent-override:30%;line-gap-override:0%}
:root{--dark-navy:#020c1b;--navy:#0a192f;--light-navy:#112240;--lightest-navy:#233554;--slate:#8892b0;--light-slate:#a8b2d1;--lightest-slate:#ccd6f6;--white:#e6f1ff;--green:#64ffda;--green-tint:rgba(100,255,218,.1);--pad:clamp(16px,5.4vw,24px);color-scheme:dark}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%;background:var(--navy)}
body{margin:0;min-height:100vh;min-height:100svh;background:var(--navy);color:var(--lightest-slate);font-family:"NTR",system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;font-size:1.125rem;line-height:1.3;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-tap-highlight-color:transparent;overflow-x:hidden}
a{color:var(--green);text-decoration:none}
svg{fill:currentColor}
ul{list-style:none;margin:0;padding:0}
p,h1,h2{margin:0}
.bg{position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(420px 220px at 18% -30px,rgba(100,255,218,.10),transparent 70%),radial-gradient(rgba(204,214,246,.07) 1px,transparent 1.3px) 0 0/22px 22px;-webkit-mask-image:linear-gradient(#000,transparent 420px);mask-image:linear-gradient(#000,transparent 420px)}
.sec h2,.title{display:flex;align-items:center;gap:10px;font-size:1.55rem;line-height:1.1;font-weight:700;color:var(--lightest-slate)}
.sec h2>span,.title>span{color:var(--green);font-weight:400}
.sec h2::after,.title::after{content:"";flex:1;height:1px;background:var(--lightest-navy);margin-left:6px}
.dot{display:inline-block;width:4px;height:4px;margin:0 .55em;border-radius:50%;background:var(--green);opacity:.8;vertical-align:.3em}
.home{display:flex;align-items:center;justify-content:center;gap:6px;width:max-content;max-width:100%;margin:48px auto 0;padding:12px 6px;font-size:1.1rem;color:var(--light-slate);transition:color .2s}
.home svg{width:18px;height:18px;transition:transform .2s}
footer{text-align:center;font-size:1rem;color:var(--slate)}
.toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));z-index:30;padding:10px 18px 9px;border-radius:99px;background:var(--lightest-slate);color:var(--navy);font-size:1.1rem;transform:translate(-50%,16px);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toast.show{opacity:1;transform:translate(-50%,0)}
a:focus-visible,button:focus-visible{outline:2px solid var(--green);outline-offset:3px;border-radius:12px}
@media (hover:hover){.home:hover{color:var(--green)}.home:hover svg{transform:translateX(-3px)}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
`;

// <head> tags both pages share.
export function headTags({ title, description, url, image, imageWidth = 1200, imageHeight = 630 }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
<meta name="theme-color" content="#0a192f">
<meta name="color-scheme" content="dark">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:site_name" content="gazijarin.com">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="${imageWidth}">
<meta property="og:image:height" content="${imageHeight}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon2.ico">
<link rel="preload" href="/info-assets/ntr-latin.woff2" as="font" type="font/woff2" crossorigin>`;
}
