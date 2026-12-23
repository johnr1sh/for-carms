# For Carms

A personal second-monthsary page for Carmela.

## Run locally

Use Node.js 22 and npm:

```sh
npm install
npm run build
```

Open `dist/index.html` after the build. The build creates the static site in `dist/`.

## Photos

Keep the original photos in `assets/`. The story currently uses all 15 photos. The build compresses every photo into two WebP versions before deployment:

- 800px maximum width at quality 70 for smaller screens.
- 1600px maximum width at quality 76 for larger screens.

The page uses responsive `srcset` values. It loads the opening image first, then prepares the next story photo as the visitor scrolls. The source photos remain in the repository so they can be replaced later. The deployed `dist/` folder contains the smaller WebP versions, not the original full-size files.

## Motion

The opening photo moves with the scroll. A pinned horizontal-reading section follows it. Vertical scrolling moves one large sentence from right to left. The section measures its travel distance from the text width and viewport size, and it becomes a normal text block when reduced motion is enabled.

The photo story uses five alternating reveals: vertical, side, diagonal, circular and split-panel wipes. Images drift in alternating directions, scale into place and receive a brief soft light sweep. Captions sit in a dedicated layer above every photo, so a new image cannot wipe across a line of text. Headings enter vertically in clipped lines, stay sharp while they are read and fade away before the next scene. Supporting text follows with a short, clear entrance. The opening title rises through separate masks, the scroll cue pulses gently, and the closing note reveals when it enters view. Scrolling backwards reverses the scroll-linked effects.

The site uses GSAP 3.15.1 with ScrollTrigger for the opening sequence, scroll progress, a crisp opacity-only word reveal, floating hearts and closing message. The horizontal sentence moves on whole-pixel positions and does not use blur filters, so the type stays legible while it moves. The framework is loaded from a version-pinned jsDelivr CDN. Cormorant Garamond is used for display text and Manrope for supporting text through Google Fonts, with local system fallbacks if the font service is unavailable. Reduced-motion settings disable the additional motion and keep the story readable. The page also includes canonical, Open Graph, Twitter card, browser theme, search indexing, structured data and SVG favicon metadata. A sitemap and robots.txt are included for search crawlers.

## Visual finish

The story adds five alternating photo reveals, light sweeps, gentle desktop pointer depth, a small scene counter, and a replay link at the end. The reduced-motion layout assigns an image source to every scene and removes added movement while keeping the complete story available.

The closing keepsake uses “Girly Heart in Pinks” by Katze2122 from [Openclipart](https://openclipart.org/detail/308447/girly-heart-in-pinks). Openclipart releases its artwork under the CC0 public-domain dedication. The page includes a CSS heart fallback if the remote SVG cannot load. [Openclipart sharing terms](https://openclipart.org/share).

## Deploy

Vercel uses the build command and output directory in `vercel.json`. No environment variables are needed.
