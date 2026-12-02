<p align="center">
  <img src="https://img.icons8.com/color/48/000000/magritte.png"/>
</p>
<h1 align="center">
  gazijarin.com - v2
</h1>
<p align="center">
  The second iteration of <a href="https://gazijarin.com" target="_blank">gazijarin.com</a> built with Vite and React 19, leveraging Material UI v6 and Bootstrap 5.
</p>
<p align="center">
  <img src="src/assets/view.png" width="100%" alt="gazi-v2-view"/>
</p>

## 🛠 set-up

1. Install the dependencies

   ```sh
   npm install
   ```

2. Start the development server

   ```sh
   npm run dev
   ```

## 🚀 build and run for production

1. Generate a full static production build

   ```sh
   npm run build
   ```


## 🔗 link-in-bio page (/links) and art gallery (/art)

Two lightweight standalone pages (no React) built alongside the site, so they load fast everywhere, including Instagram and TikTok in-app browsers.

- **Edit links, sections, socials and emails:** `info/links.config.mjs`
- **Add art:** drop the image in `public/assets/art/` and add a line to `info/art.config.mjs`. Phone- and desktop-sized copies are made automatically at build time.
- **Latest YouTube video:** updates automatically. The deploy workflow checks the channel every 3 hours and redeploys only when there's a new video. To feature a specific one, set `youtube.pinnedVideo` in the links config.
- **Preview locally:** `npm run dev`, then open http://localhost:5173/links or /art
- **Refresh the video by hand:** `npm run links:youtube`, or run the workflow from the Actions tab

## 🎨 color codes

| Color          | Hex                                                                |
| -------------- | ------------------------------------------------------------------ |
| Navy           | ![#0a192f](https://placehold.co/15/0a192f/0a192f.png) `#0a192f` |
| Light Navy     | ![#112240](https://placehold.co/15/112240/112240.png) `#112240` |
| Lightest Navy  | ![#233554](https://placehold.co/15/233554/233554.png) `#233554` |
| Slate          | ![#8892b0](https://placehold.co/15/8892b0/8892b0.png) `#8892b0` |
| Light Slate    | ![#a8b2d1](https://placehold.co/15/a8b2d1/a8b2d1.png) `#a8b2d1` |
| Lightest Slate | ![#ccd6f6](https://placehold.co/15/ccd6f6/ccd6f6.png) `#ccd6f6` |
| White          | ![#e6f1ff](https://placehold.co/15/e6f1ff/e6f1ff.png) `#e6f1ff` |
| Green          | ![#64ffda](https://placehold.co/15/64ffda/64ffda.png) `#64ffda` |
