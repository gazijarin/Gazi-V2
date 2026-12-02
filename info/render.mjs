// Renders the /links link-in-bio page as one static HTML file.
// No React, no framework, no third-party scripts, so it loads fast on slow
// mobile networks and inside Instagram / TikTok in-app browsers.
// Content lives in links.config.mjs; this file is layout + styles.

import { BASE_CSS, SITE, esc, svg, headTags } from "./theme.mjs";

const PAGE_URL = `${SITE}/links`;

// Time zones -> country codes, for `hideIn` (no IP lookup or tracking needed).
const TZ_COUNTRY = { "Asia/Kolkata": "IN", "Asia/Calcutta": "IN" };

// "#shorts #vlog" add noise; keep sponsorship disclosures like #ad.
const cleanTitle = (t = "") =>
  t
    .replace(/(^|\s)#(?!ad\b|sponsored\b|partner\b)[\p{L}\p{N}_]+/giu, " ")
    .replace(/\s{2,}/g, " ")
    .trim();

const fmtDate = (iso) =>
  iso
    ? new Date(iso)
        .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/New_York" })
        .toLowerCase()
    : "";

const isExternal = (url) => /^https?:\/\//.test(url) && !url.startsWith(SITE);
const linkAttrs = (url) => (isExternal(url) ? ` target="_blank" rel="noopener"` : "");
const hideAttr = (hideIn) => (hideIn?.length ? ` data-hide-in="${esc(hideIn.join(" "))}"` : "");

const copyButton = (text, label) =>
  `<button class="copy" type="button" data-copy="${esc(text)}" aria-label="Copy ${esc(label)}">${svg("copy")}${svg("check", "ok")}</button>`;

function renderCard(link) {
  const { icon = "web", title, subtitle, url, highlight, hideIn } = link;
  if (!title || !url) throw new Error(`A link in info/links.config.mjs is missing a title or url: ${JSON.stringify(link)}`);
  const card = `<a class="card${highlight ? " hl" : ""}" href="${esc(url)}"${linkAttrs(url)}${hideAttr(hideIn)}>
        <span class="ic">${svg(icon)}</span>
        <span class="txt"><span class="t">${esc(title)}</span>${subtitle ? `<span class="s">${esc(subtitle)}</span>` : ""}</span>
        ${svg("arrow", "go")}
      </a>`;
  // Some in-app browsers (Instagram on Android especially) can't open email
  // apps, so email buttons get a copy button next to them.
  if (url.startsWith("mailto:")) {
    const address = url.slice(7).split("?")[0];
    return `<li class="row">${card}${copyButton(address, `email address ${address}`)}</li>`;
  }
  return `<li>${card}</li>`;
}

function renderContact(contact = []) {
  if (!contact.length) return "";
  return `<ul class="contact" aria-label="Email">
      ${contact
        .map(
          (c) =>
            `<li>${svg(c.icon || "email", "cic")}<span class="cl">${esc(c.label)}</span><a class="ce" href="mailto:${esc(c.email)}">${esc(c.email)}</a>${copyButton(c.email, `${c.label} email ${c.email}`)}</li>`
        )
        .join("\n      ")}
    </ul>`;
}

function renderYouTube(section, config, yt) {
  const featured = yt.pinned ?? yt.videos?.[0];
  if (!featured) return "";
  const channelUrl = `https://www.youtube.com/channel/${config.youtube.channelId}`;
  const id = esc(featured.id);
  const title = esc(cleanTitle(featured.title));
  const srcset = `https://i.ytimg.com/vi/${id}/mqdefault.jpg 320w, https://i.ytimg.com/vi/${id}/hqdefault.jpg 480w${
    featured.sd ? `, https://i.ytimg.com/vi/${id}/sddefault.jpg 640w` : ""
  }`;
  return `<section class="sec" aria-labelledby="s-yt">
    <h2 id="s-yt"><span>/</span> ${esc(section.title ?? "latest on youtube")}</h2>
    <a class="video" href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" target="_blank" rel="noopener" aria-label="Play: ${title}">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" srcset="${srcset}" sizes="(min-width: 560px) 528px, calc(100vw - 32px)" width="480" height="270" alt="" decoding="async" fetchpriority="high">
      <span class="play">${svg("play")}</span>
    </a>
    <div class="vmeta" data-published="${esc(featured.published ?? "")}">
      <p class="vt">${title}</p>
      <p class="vd">${featured.published ? `<span class="new">new</span>${esc(fmtDate(featured.published))}<i class="dot"></i>` : ""}<a class="subs" href="${channelUrl}?sub_confirmation=1" target="_blank" rel="noopener">${svg("youtube")}subscribe</a></p>
    </div>
  </section>`;
}

function renderSection(section, idx) {
  const id = `s-${idx}`;
  return `<section class="sec" aria-labelledby="${id}"><h2 id="${id}"><span>/</span> ${esc(section.title)}</h2>
    <ul class="links">
      ${section.links.map(renderCard).join("\n      ")}
    </ul>
  </section>`;
}

const CSS = /* css */ `
.wrap{max-width:560px;margin:0 auto;padding:max(28px,env(safe-area-inset-top)) max(var(--pad),env(safe-area-inset-right)) calc(32px + env(safe-area-inset-bottom)) max(var(--pad),env(safe-area-inset-left))}
.top{display:flex;align-items:center;gap:16px}
.avatar{flex:none;width:84px;height:84px;border-radius:50%;object-fit:cover;box-shadow:0 10px 28px -10px var(--dark-navy);background:var(--light-navy)}
.who{min-width:0}
h1{font-size:1.95rem;line-height:1.05;font-weight:700;color:var(--lightest-slate);letter-spacing:.01em}
.bio{margin-top:3px;font-size:1.1rem;line-height:1.2;color:var(--light-slate)}
.meta{display:flex;flex-wrap:wrap;column-gap:12px;margin-top:3px;font-size:1.08rem;line-height:1.2}
.meta>*{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.meta svg{flex:none;width:16px;height:16px}
.loc{color:var(--light-slate)}
.loc svg{color:var(--green)}
.site{padding:11px 0;margin:-11px 0}
.bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:16px}
.socials{display:flex;flex-wrap:wrap;gap:4px;margin-left:-10px}
.socials a,.share{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;color:var(--lightest-slate);transition:color .2s,background-color .2s,transform .2s}
.socials svg{width:23px;height:23px}
.share{flex:none;border:1px solid var(--lightest-navy);background:rgba(17,34,64,.7);color:var(--light-slate);cursor:pointer;padding:0}
.share svg{width:20px;height:20px}
.contact{display:flex;flex-wrap:wrap;column-gap:20px;margin-top:8px;font-size:1.05rem;line-height:1.2}
.contact li{display:flex;align-items:center;gap:7px;min-width:0}
.cic{flex:none;width:16px;height:16px;color:var(--slate)}
.cl{color:var(--slate)}
.ce{display:block;padding:9px 0;color:var(--light-slate);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.contact .copy{width:36px;height:36px;margin-left:-6px;color:var(--slate)}
.contact .copy svg{width:16px;height:16px}
.copy{flex:none;position:relative;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:12px;background:none;color:var(--light-slate);cursor:pointer}
.copy svg{width:21px;height:21px;grid-area:1/1;transition:opacity .2s,transform .2s}
.copy .ok{opacity:0;transform:scale(.6);color:var(--green)}
.copy.done svg:not(.ok){opacity:0;transform:scale(.6)}
.copy.done .ok{opacity:1;transform:none}
.row{display:flex;gap:10px}
.row .card{flex:1;min-width:0}
.row .copy{width:56px;height:auto;border:1px solid var(--lightest-navy);border-radius:16px;background:var(--light-navy)}
.sec{margin-top:40px}
.sec h2{margin-bottom:16px}
.links{display:grid;gap:16px}
.card{display:flex;align-items:center;gap:16px;min-height:76px;padding:14px 16px 14px 14px;background:var(--light-navy);border:1px solid var(--lightest-navy);border-radius:16px;color:var(--lightest-slate);box-shadow:0 10px 30px -18px var(--dark-navy);transition:transform .2s,border-color .2s,background-color .2s}
.card.hl{border-color:rgba(100,255,218,.5);background:linear-gradient(135deg,rgba(100,255,218,.09),rgba(100,255,218,0) 60%),var(--light-navy)}
.ic{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:13px;background:var(--green-tint);color:var(--green)}
.ic svg{width:24px;height:24px}
.txt{flex:1;min-width:0;padding:2px 0}
.t{display:block;font-size:1.3rem;line-height:1.15;color:var(--lightest-slate)}
.s{display:block;margin-top:3px;font-size:1.08rem;line-height:1.2;color:var(--light-slate);overflow-wrap:anywhere}
.go{flex:none;width:20px;height:20px;color:var(--slate);transition:color .2s,transform .2s}
.video{position:relative;display:block;height:0;padding-bottom:56.25%;border-radius:16px;overflow:hidden;background:var(--light-navy);border:1px solid var(--lightest-navy);box-shadow:0 14px 34px -18px var(--dark-navy)}
.video img,.video iframe{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}
.play{position:absolute;left:50%;top:50%;width:68px;height:48px;margin:-24px 0 0 -34px;display:grid;place-items:center;border-radius:14px;background:rgba(10,25,47,.78);border:1.5px solid var(--green);color:var(--green);transition:transform .2s,background-color .2s}
.play svg{width:32px;height:32px}
.vmeta{padding:12px 2px 0}
.vt{font-size:1.3rem;line-height:1.2;color:var(--lightest-slate);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.vd{display:flex;flex-wrap:wrap;align-items:center;margin-top:4px;font-size:1.05rem;color:var(--slate)}
.subs{display:inline-flex;align-items:center;gap:5px;padding:9px 0;margin:-9px 0}
.subs svg{width:18px;height:18px}
.new{display:none;margin-right:8px;padding:1px 8px 0;border-radius:99px;background:var(--green);color:var(--navy);font-size:.9rem;vertical-align:1px}
.is-new .new{display:inline-block}
.card:active,.share:active,.copy:active{transform:scale(.97)}
@media (hover:hover){
  .socials a:hover{color:var(--green);background:var(--green-tint);transform:translateY(-2px)}
  .card:hover{border-color:var(--green);transform:translateY(-2px)}
  .card:hover .go{color:var(--green);transform:translate(2px,-2px)}
  .video:hover .play{transform:scale(1.08);background:rgba(10,25,47,.9)}
  .copy:hover,.share:hover{background-color:var(--green-tint)}
  .site:hover,.ce:hover{color:var(--green)}
}
@media (max-width:374px){.avatar{width:76px;height:76px}.top{gap:14px}}
@media (max-width:359px){:root{--pad:14px}.avatar{width:72px;height:72px}.top{gap:12px}h1{font-size:1.75rem}.socials{gap:0}.ic{width:40px;height:40px}.card{gap:12px}.contact{column-gap:14px}}
@media (min-width:600px){.wrap{padding-top:56px}.avatar{width:96px;height:96px}}
`;

// Small enough to inline. Handles: tap-to-play video, share, copy email, "new" badge.
const JS = /* js */ `
(function(){
  var d=document;
  function toast(msg){var t=d.querySelector('.toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},1800)}
  function copy(text,done){
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,function(){legacy(text,done)})}else legacy(text,done);
  }
  function legacy(text,done){var a=d.createElement('textarea');a.value=text;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0';d.body.appendChild(a);a.select();try{d.execCommand('copy');done()}catch(e){prompt('Copy:',text)}a.remove()}
  var warmed=false;
  function warm(){if(warmed)return;warmed=true;['https://www.youtube-nocookie.com','https://www.google.com','https://i.ytimg.com'].forEach(function(h){var l=d.createElement('link');l.rel='preconnect';l.href=h;d.head.appendChild(l)})}
  var v=d.querySelector('.video');
  if(v){v.addEventListener('pointerover',warm,{once:true});v.addEventListener('touchstart',warm,{once:true,passive:true})}
  d.addEventListener('click',function(e){
    var t=e.target;if(!t.closest)return;
    var yt=t.closest('a[data-yt]');
    if(yt){
      e.preventDefault();
      var f=d.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+yt.getAttribute('data-yt')+'?autoplay=1&playsinline=1&rel=0';
      f.title=yt.getAttribute('aria-label')||'YouTube video';
      f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
      f.setAttribute('allowfullscreen','');
      f.referrerPolicy='strict-origin-when-cross-origin';
      var box=d.createElement('div');box.className='video';box.appendChild(f);yt.parentNode.replaceChild(box,yt);
      return;
    }
    var c=t.closest('[data-copy]');
    if(c){copy(c.getAttribute('data-copy'),function(){c.classList.add('done');toast('copied '+c.getAttribute('data-copy'));setTimeout(function(){c.classList.remove('done')},1800)});return}
    if(t.closest('.share')){
      var data={title:d.title,url:location.origin+location.pathname};
      if(navigator.share){navigator.share(data).catch(function(){})}else copy(data.url,function(){toast('link copied')});
    }
  });
  var m=d.querySelector('.vmeta[data-published]');
  if(m){var p=Date.parse(m.getAttribute('data-published'));if(p&&Date.now()-p<12096e5)m.classList.add('is-new')}
})();
`;

export function renderInfoPage(config, yt = {}) {
  const regionCodes = new Set(
    [...config.socials, ...config.sections.flatMap((s) => s.links ?? [])].flatMap((l) => l.hideIn ?? [])
  );
  const tzMap = Object.fromEntries(Object.entries(TZ_COUNTRY).filter(([, c]) => regionCodes.has(c)));
  const regionCss = [...regionCodes].map((c) => `[data-region="${c}"] [data-hide-in~="${c}"]{display:none!important}`).join("");
  const regionJs = Object.keys(tzMap).length
    ? `<script>try{var z=Intl.DateTimeFormat().resolvedOptions().timeZone,r=${JSON.stringify(tzMap)}[z];if(r)document.documentElement.setAttribute("data-region",r)}catch(e){}</script>`
    : "";

  const title = `${config.name} (${config.handle}) · links`;
  const description = `${config.bio} · ${config.location}. latest videos, shop my favorites, contact, and more.`;
  const featured = yt.pinned ?? yt.videos?.[0];
  const site = config.website ?? { label: "gazijarin.com", url: `${SITE}/` };

  const socials = config.socials
    .map(
      (s) =>
        `<a href="${esc(s.url)}"${linkAttrs(s.url)} aria-label="${esc(s.label)}" title="${esc(s.label)}"${hideAttr(s.hideIn)}>${svg(s.icon)}</a>`
    )
    .join("\n      ");

  let n = 0;
  const sections = config.sections
    .map((s) => (s.type === "youtube" ? renderYouTube(s, config, yt) : renderSection(s, ++n)))
    .filter(Boolean)
    .join("\n\n  ");

  return `<!doctype html>
<html lang="en">
<head>
${headTags({ title, description, url: PAGE_URL, image: `${SITE}/info-assets/og.jpg` })}
<link rel="apple-touch-icon" href="${esc(config.avatar)}">
<link rel="preconnect" href="https://i.ytimg.com">
${featured ? `<link rel="preload" as="image" href="https://i.ytimg.com/vi/${esc(featured.id)}/hqdefault.jpg">\n` : ""}${regionJs}
<style>${BASE_CSS.trim()}
${CSS.trim()}${regionCss}</style>
</head>
<body>
<div class="bg" aria-hidden="true"></div>
<main class="wrap">
  <header>
    <div class="top">
      <img class="avatar" src="${esc(config.avatar)}" width="84" height="84" alt="${esc(config.name)}">
      <div class="who">
        <h1>${esc(config.name)}</h1>
        <p class="bio">${esc(config.bio)}</p>
        <p class="meta"><span class="loc">${svg("place")}${esc(config.location)}</span><a class="site" href="${esc(site.url)}">${svg("web")}${esc(site.label)}</a></p>
      </div>
    </div>
    <div class="bar">
      <nav class="socials" aria-label="Social profiles">
      ${socials}
      </nav>
      <button class="share" type="button" aria-label="Share this page">${svg("share")}</button>
    </div>
    ${renderContact(config.contact)}
  </header>

  ${sections}

  <a class="home" href="${esc(site.url)}">${svg("back")} back to ${esc(site.label)}</a>
  <footer>built &amp; designed by gazi jarin<i class="dot"></i>© ${new Date().getFullYear()}</footer>
</main>
<div class="toast" role="status" aria-live="polite"></div>
<script>${JS.trim()}</script>
</body>
</html>
`;
}
