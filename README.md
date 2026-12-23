# For Carms

A standalone, one-page second-monthsary experience for Chang.

## Run locally

Open `index.html` in a browser. There is no build step, framework, backend, or environment configuration.

## Required photo assets

The page reuses three personal photographs throughout the story. Place the optimized images at these exact paths:

- `assets/bench.webp` — the bench photograph
- `assets/playful.webp` — the playful selfie
- `assets/together.webp` — the photograph together

The current page references these paths repeatedly so replacing an image later only requires replacing its corresponding file.

## Motion and accessibility

- Full-viewport cinematic image scenes with scroll-linked parallax and masking.
- Scroll-triggered image clipping, scale reveals, and line-by-line type movement.
- A pinned horizontal photo journey driven by vertical scrolling.
- A layered, sticky photo stack and continuous filmstrip.
- Scroll progress indicators and chapter position.
- Reduced-motion handling and responsive mobile layouts.

Motion is implemented with native CSS and JavaScript; no animation framework or external runtime is required.

## Deployment

Deploy the repository root as a static site on Vercel or GitHub Pages. No build command is needed.
