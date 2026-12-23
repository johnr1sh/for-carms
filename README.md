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

Keep the 11 original photos in `assets/`. The build creates two WebP sizes for each photo:

- 960px maximum dimension for smaller screens.
- 1920px maximum dimension for larger screens.

The page uses responsive `srcset` values. It also loads story photos as the visitor scrolls, with the next photos prepared ahead of time. The original files remain in the repository so they can be replaced later.

## Motion

The opening photo moves with the scroll. The story then stays pinned while each photo is revealed with a circular mask. The text moves in and out with the same scroll progress. Scrolling backwards reverses the sequence.

The site uses plain HTML, CSS and JavaScript. There are no animation frameworks or external font requests. Reduced-motion settings show the photos as regular full-screen scenes.

## Deploy

Vercel uses the build command and output directory in `vercel.json`. No environment variables are needed.
