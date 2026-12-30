# YAM YAM

A Persian, right-to-left product story built with Next.js 16, React, GSAP and Framer Motion. Vazirmatn is bundled locally.

## Run locally

```powershell
npm install
npm run dev
```

Open [http://127.0.0.1:3003](http://127.0.0.1:3003). The development command binds to the local machine on port 3003.

## Check and build

```powershell
npm run typecheck
npm run build
```

The project uses Next.js static export. The production files are generated in `out/` and can be served by a static web host. The animations run in the browser.

## Experience

- Scroll in either direction to seek through the product video. Framer Motion renders the progress line and the opening and closing copy.
- Readers who prefer reduced motion can use the video’s native controls.
- The videos in `public/videos/` use the supplied 30 fps landscape and 24 fps portrait clips, with frequent keyframes for seeking.
- Portrait playback uses 240 frames at 400 × 800, grouped into 15 sheets. The opening frame uses the higher resolution poster. When replacing the sheets, update the cache version in `components/portrait-frames.ts`.

## Publishing a journal article

1. Add an entry to `kitchenPosts` in [lib/journal.ts](lib/journal.ts) with a unique URL slug, publication date, photo name, Persian copy, and descriptive alternative text. List the newest posts first. The first three appear on the home page.
2. Save the article photo in `public/images/journal/` as `<photo>-720.webp` (720 × 480) and `<photo>-1440.webp` (1440 × 960). Keep the main subject in the centre for the narrower home page cards.
3. Run `npm run build`. Check the exported article, canonical URL, and `out/sitemap.xml` before publishing. The site URL is configured in `lib/seo.ts`.

The [photo prompts](docs/journal-photography.md) describe the style used for the first three stories.

## Search and localisation

The Persian root lives under `app/(fa)`. The other languages use `app/[lang]` and the same catalogue, case calculator and structured data components. Edit `lib/routes.ts` for routes and labels. Market copy is in `lib/market.ts`, `lib/international.ts`, `lib/market-ar.ts` and `lib/market-ru.ts`. Untranslated Persian guides have their own canonical URLs without speculative translations. The catalogue specifications follow the 800 g label and the two case sizes provided by Yam Yam. Offer and rating values must come from published commercial data.

Add editorial guides to `lib/guides.ts`. Run `npm run build` then `python scripts/check-seo.py` to validate the sitemap against the export, internal links, fragments, headings, language alternates, canonical URLs, media and JSON-LD. Use real production URLs in Search Console. The sitemap is available at [www.yamyamgroup.com/sitemap.xml](https://www.yamyamgroup.com/sitemap.xml).

## Product assets

The hero model is `public/models/yam-yam.glb`; the simplified shelf model is `public/models/yam-yam-shelf.glb`. Both use metres, +Y up and the English label facing +Z. To face the Persian label toward a +Z camera, rotate the model around Y by `-2.342189069` radians.

Transparent WebP renders are in `public/images/`. The asset dimensions, byte sizes, triangle counts and glTF validation results are recorded in `scripts/assets-info.json`.

To rebuild the web copies, run `scripts/build-web-assets.py` with Python, Pillow and NumPy. It reads the sibling `yam-yam-3d/` source model, textures and renders, plus `../output/tomato-hero-photoreal-transparent.png`. Original source assets are preserved.

## Main files

- `components/video-story.tsx`: scroll-driven video with responsive sources and product information over the final frames.
- `app/globals.css`: shared layout and visual styles.
