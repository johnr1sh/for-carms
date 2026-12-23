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

Keep the 11 original photos in `assets/`. The build creates two compressed WebP versions for each photo:

- 800px maximum width at quality 70 for smaller screens.
- 1600px maximum width at quality 76 for larger screens.

The page uses responsive `srcset` values. It loads the opening image first, then prepares the next story photo as the visitor scrolls. The original photos remain in the repository so they can be replaced later.

## Motion

The opening photo moves with the scroll. A pinned horizontal-reading section follows it. Vertical scrolling moves one large sentence from right to left. The section measures its travel distance from the text width and viewport size, and it becomes a normal text block when reduced motion is enabled.

The photo story uses three non-circular reveals: a rising wipe, a side wipe and a diagonal wipe. Text entrances alternate direction. Each photo settles before its words appear, and the words remain visible through most of each scene. Scrolling backwards reverses the sequence.

The site uses plain HTML, CSS and JavaScript. There are no animation frameworks or external font requests. Reduced-motion settings show the photos as regular full-screen scenes.

## Deploy

Vercel uses the build command and output directory in `vercel.json`. No environment variables are needed.
