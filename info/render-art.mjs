// Renders gazijarin.com/art as one static HTML file: same theme as /links,
// no React, resized images that load as you scroll, tap to view full size.
// The list of pieces lives in art.config.mjs.

import { BASE_CSS, SITE, esc, svg, headTags } from "./theme.mjs";

const PAGE_URL = `${SITE}/art`;

const CSS = /* css */ `
.wrap{max-width:1040px;margin:0 auto;padding:max(20px,env(safe-area-inset-top)) max(var(--pad),env(safe-area-inset-right)) calc(32px + env(safe-area-inset-bottom)) max(var(--pad),env(safe-area-inset-left))}
.back{display:inline-flex;align-items:center;gap:6px;padding:10px 4px 10px 0;font-size:1.1rem;color:var(--light-slate);transition:color .2s}
.back svg{width:18px;height:18px;transition:transform .2s}
.title{margin-top:10px;font-size:1.9rem}
.desc{max-width:600px;margin-top:8px;font-size:1.15rem;line-height:1.3;color:var(--slate)}
.grid{margin-top:24px;column-count:2;column-gap:12px}
.grid.js{display:flex;align-items:flex-start;gap:12px;column-count:auto}
.col{flex:1;min-width:0;display:flex;flex-direction:column;gap:12px}
.piece{position:relative;display:block;margin-bottom:10px;border-radius:10px;overflow:hidden;background:var(--light-navy);break-inside:avoid;transition:transform .25s;margin-bottom:12px}
.js .piece{margin-bottom:0}
.piece img{display:block;width:100%;height:auto;transition:opacity .45s}
.js .piece img{opacity:0}
.js .piece img.ld{opacity:1}
.lb{position:fixed;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;background:rgba(2,12,27,.94);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);touch-action:pan-y}
.lb[hidden]{display:none}
.lb figure{margin:0;display:flex;flex-direction:column;align-items:center;max-width:100%;padding:56px max(12px,env(safe-area-inset-left)) calc(16px + env(safe-area-inset-bottom))}
.lb img{display:block;max-width:min(100%,1100px);max-height:calc(100vh - 130px);max-height:calc(100svh - 130px);width:auto;height:auto;border-radius:8px;background:var(--light-navy);object-fit:contain}
.lb figcaption{margin-top:12px;font-size:1.2rem;color:var(--light-slate)}
.lb figcaption span{color:var(--slate);margin-left:8px;font-size:1rem}
.lbb{position:absolute;display:grid;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:rgba(17,34,64,.75);color:var(--lightest-slate);cursor:pointer}
.lbb svg{width:26px;height:26px}
.lbx{top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right))}
.lbp,.lbn{top:50%;margin-top:-24px}
.lbp{left:max(8px,env(safe-area-inset-left))}
.lbn{right:max(8px,env(safe-area-inset-right))}
footer{margin-top:2px}
@media (hover:hover){.back:hover{color:var(--green)}.back:hover svg{transform:translateX(-3px)}.piece:hover{transform:translateY(-3px)}.lbb:hover{color:var(--green)}}
@media (hover:none){.lbp,.lbn{display:none}}
@media (min-width:720px){.grid{column-count:3;column-gap:16px}.grid.js,.col{gap:16px}.piece{margin-bottom:16px}.title{font-size:2.3rem;margin-top:20px}.wrap{padding-top:28px}}
`;

// Lays pieces out in balanced columns (keeping your order across the top rows),
// fades images in as they load, and runs the full-size viewer.
const JS = /* js */ `
(function(){
  var d=document,grid=d.querySelector('.grid'),items=[].slice.call(grid.querySelectorAll('.piece')),n=0;
  function layout(){
    var want=innerWidth>=720?3:2;if(want===n)return;n=want;
    var cols=[],h=[];for(var i=0;i<n;i++){var c=d.createElement('div');c.className='col';cols.push(c);h.push(0)}
    items.forEach(function(p){var k=h.indexOf(Math.min.apply(null,h));cols[k].appendChild(p);h[k]+=p.getAttribute('data-h')/p.getAttribute('data-w')});
    grid.textContent='';cols.forEach(function(c){grid.appendChild(c)});grid.classList.add('js');
  }
  layout();addEventListener('resize',layout);
  items.forEach(function(p){var im=p.querySelector('img');function done(){im.classList.add('ld')}if(im.complete&&im.naturalWidth)done();else{im.addEventListener('load',done);im.addEventListener('error',done)}});

  var lb=d.querySelector('.lb'),big=lb.querySelector('img'),cap=lb.querySelector('figcaption'),cur=-1,pushed=false,last=null;
  function full(p){return innerWidth*(devicePixelRatio||1)>1300?p.getAttribute('href'):p.getAttribute('data-large')}
  function show(i){
    cur=(i+items.length)%items.length;var p=items[cur],t=p.querySelector('img');
    big.removeAttribute('srcset');big.src=t.currentSrc||t.src;big.alt=t.alt;
    var src=full(p),pre=new Image();pre.onload=function(){if(items[cur]===p)big.src=src};pre.src=src;
    cap.innerHTML='';cap.appendChild(d.createTextNode(t.alt));var s=d.createElement('span');s.textContent=(cur+1)+' / '+items.length;cap.appendChild(s);
    [cur+1,cur-1].forEach(function(j){var q=items[(j+items.length)%items.length];(new Image()).src=full(q)});
  }
  function open(i){last=d.activeElement;show(i);lb.hidden=false;d.documentElement.style.overflow='hidden';try{history.pushState({lb:1},'');pushed=true}catch(e){pushed=false}lb.querySelector('.lbx').focus()}
  function hide(){if(lb.hidden)return;lb.hidden=true;d.documentElement.style.overflow='';if(last)last.focus()}
  function close(){if(pushed){pushed=false;history.back()}else hide()}
  addEventListener('popstate',function(){pushed=false;hide()});
  grid.addEventListener('click',function(e){var p=e.target.closest&&e.target.closest('.piece');if(!p)return;e.preventDefault();open(items.indexOf(p))});
  lb.addEventListener('click',function(e){var b=e.target.closest('button');if(b){if(b.classList.contains('lbx'))close();else show(cur+(b.classList.contains('lbn')?1:-1));return}if(e.target===lb||e.target.tagName==='FIGURE')close()});
  d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1)});
  var x0=null,y0=0;
  lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))show(cur+(dx<0?1:-1));else if(dy>90&&Math.abs(dy)>Math.abs(dx))close()},{passive:true});
})();
`;

// pieces: [{ title, src, large, thumb, srcset, w, h, color }]
export function renderArtPage(config, pieces, { year = new Date().getFullYear() } = {}) {
  const title = `${config.title} · Gazi Jarin`;
  const first = pieces[0];
  const grid = pieces
    .map(
      (p, i) =>
        `<a class="piece" href="${esc(p.src)}" data-large="${esc(p.large)}" data-w="${p.w}" data-h="${p.h}" aria-label="View ${esc(p.title)}"${
          p.color ? ` style="background:${esc(p.color)}"` : ""
        }><img src="${esc(p.thumb)}"${p.srcset ? ` srcset="${esc(p.srcset)}" sizes="(min-width: 1040px) 330px, (min-width: 720px) 31vw, 47vw"` : ""} width="${p.w}" height="${p.h}" alt="${esc(p.title)}" ${
          i < 4 ? `decoding="async"${i < 2 ? ' fetchpriority="high"' : ""}` : 'loading="lazy" decoding="async"'
        }></a>`
    )
    .join("\n    ");

  return `<!doctype html>
<html lang="en">
<head>
${headTags({
  title,
  description: config.description,
  url: PAGE_URL,
  image: first ? `${SITE}${first.large}` : `${SITE}/info-assets/og.jpg`,
  imageWidth: first ? 1200 : 1200,
  imageHeight: first ? Math.round((1200 * first.h) / first.w) : 630,
})}
<style>${BASE_CSS.trim()}
${CSS.trim()}</style>
</head>
<body>
<div class="bg" aria-hidden="true"></div>
<main class="wrap">
  <a class="back" href="/">${svg("back")} gazijarin.com</a>
  <h1 class="title"><span>/</span> ${esc(config.title)}</h1>
  <p class="desc">${esc(config.description)}</p>
  <div class="grid">
    ${grid}
  </div>
  <a class="home" href="/">${svg("back")} back to gazijarin.com</a>
  <footer>built &amp; designed by gazi jarin<i class="dot"></i>© ${year}</footer>
</main>
<div class="lb" hidden role="dialog" aria-modal="true" aria-label="Artwork viewer">
  <button class="lbb lbx" type="button" aria-label="Close">${svg("close")}</button>
  <button class="lbb lbp" type="button" aria-label="Previous">${svg("prev")}</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button class="lbb lbn" type="button" aria-label="Next">${svg("next")}</button>
</div>
<script>${JS.trim()}</script>
</body>
</html>
`;
}
