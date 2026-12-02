// Pulls your newest videos (not Shorts) from YouTube's public RSS feed
// (no API key needed) and saves them to info/youtube.json for the /links page.
//
// Run locally with: npm run links:youtube
// The deploy workflow runs it every few hours. If YouTube can't be reached,
// it keeps the last saved list, so the page never breaks.

import { readFile, writeFile, appendFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataFile = path.join(root, "info", "youtube.json");
const { default: config } = await import(path.join(root, "info", "links.config.mjs"));

const channelId = config.youtube?.channelId;
if (!/^UC[\w-]{22}$/.test(channelId || "")) {
  throw new Error(`youtube.channelId in info/links.config.mjs looks wrong: "${channelId}"`);
}
const suffix = channelId.slice(2);
const FEED = "https://www.youtube.com/feeds/videos.xml";
const LIMIT = 5;

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

export function parseFeed(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, e]) => ({
      id: e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1],
      title: decode(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? "").trim(),
      published: e.match(/<published>([^<]+)<\/published>/)?.[1],
      isShort: /<link[^>]+href="https:\/\/www\.youtube\.com\/shorts\//.test(e),
    }))
    .filter((v) => v.id && v.title);
}

async function get(url, { tries = 3, method = "GET" } = {}) {
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetch(url, {
        method,
        headers: { "user-agent": "gazijarin.com link page updater" },
        signal: AbortSignal.timeout(15000),
      });
      if (res.ok) return method === "HEAD" ? res : await res.text();
      if (res.status === 404 && method === "HEAD") return null;
      console.warn(`  ${res.status} from ${url} (try ${i}/${tries})`);
    } catch (err) {
      console.warn(`  ${err.message} for ${url} (try ${i}/${tries})`);
    }
    if (i < tries) await new Promise((r) => setTimeout(r, 1500 * i));
  }
  return null;
}

// YouTube only makes a 640px thumbnail for some videos; check so the page
// never shows a grey "no thumbnail" image.
const hasSdThumb = async (id) => !!(await get(`https://i.ytimg.com/vi/${id}/sddefault.jpg`, { method: "HEAD", tries: 2 }));

const strip = ({ id, title, published }) => ({ id, title, published });

async function fetchVideos() {
  // Hidden per-channel playlist "UULF..." = long videos only (no Shorts).
  const longXml = await get(`${FEED}?playlist_id=UULF${suffix}`);
  let videos = longXml ? parseFeed(longXml) : null;

  // Fallback: the main channel feed (last 15 uploads, Shorts mixed in).
  if (!videos) {
    const allXml = await get(`${FEED}?channel_id=${channelId}`);
    if (allXml) videos = parseFeed(allXml).filter((v) => !v.isShort);
  }
  return videos?.length ? videos.slice(0, LIMIT).map(strip) : null;
}

function videoIdFrom(input) {
  if (!input) return null;
  const s = String(input).trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}

async function fetchPinned(existing) {
  const id = videoIdFrom(config.youtube?.pinnedVideo);
  if (!id) return null;
  if (existing?.id === id) return existing;
  const json = await get(
    `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`
  );
  let title = "featured video";
  try {
    title = JSON.parse(json).title || title;
  } catch {}
  return { id, title };
}

async function main() {
  let previous = null;
  try {
    previous = JSON.parse(await readFile(dataFile, "utf8"));
  } catch {}

  const fresh = await fetchVideos();
  if (!fresh) console.warn("No videos from YouTube this time. Keeping the saved list.");

  // Never swap a saved list for an empty one (e.g. the fallback feed only holds
  // the last 15 uploads, which may all be Shorts).
  const next = {
    channelId,
    videos: fresh ?? previous?.videos ?? [],
    pinned: await fetchPinned(previous?.pinned),
  };

  // Reuse thumbnail checks we already did; only check new videos.
  const knownSd = new Map([...(previous?.videos ?? []), previous?.pinned].filter(Boolean).map((v) => [v.id, v.sd]));
  for (const v of [...next.videos.slice(0, 1), next.pinned].filter(Boolean)) {
    v.sd = knownSd.has(v.id) ? knownSd.get(v.id) : await hasSdThumb(v.id);
  }
  for (const v of next.videos.slice(1)) if (knownSd.has(v.id)) v.sd = knownSd.get(v.id);

  const comparable = (d) => JSON.stringify(d && { ...d, updatedAt: undefined });
  const changed = comparable(previous) !== comparable(next);
  if (changed) {
    next.updatedAt = new Date().toISOString();
    await writeFile(dataFile, JSON.stringify(next, null, 2) + "\n");
  }

  console.log(
    `${changed ? "Updated" : "No change to"} info/youtube.json: ` +
      `featured video "${next.pinned?.title ?? next.videos[0]?.title ?? "none"}"`
  );
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
