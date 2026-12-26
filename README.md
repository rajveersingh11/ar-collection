# AR Collection (`@arcollection_hub`) — Digital Lookbook & Interactive Sneaker Stage

Streetwear & lifestyle footwear boutique website for **AR Collection**, located at **WHH5+38M, Parihara, Rajasthan 331505**.

## Features Included
- **Morphing `@property` Sneaker Stage (`src/components/SneakerStage.tsx`, `src/index.css`)**:
  - Registers `--stage-bg`, `--stage-surface`, `--stage-accent`, `--stage-word`, and `--stage-text` via CSS `@property` for smooth 650ms color morphing across 6 curated pairs.
  - Step-by-step pair transitions: rising giant background word, left/right shoe sprint-in & landing, and staggered material burst cut-outs.
  - Pointer parallax, touch/mouse drag & swipe, and `←` / `→` keyboard navigation.
- **6 Pairs & 14 Material Cut-Outs (`src/data/stagePairs.ts`)**:
  - Single data file defining each pair's color theme, giant word, specs, copy, pricing, and floating material layers.
- **"Pick Your Pair" Configurator (`src/components/PickYourPairPanel.tsx`)**:
  - UK (`UK 6`–`UK 11`) / EU (`EU 40`–`EU 45`) size switcher, width (`Standard (D)` / `Wide (2E)`), insole (`Cloud EVA` / `Ortho Cork`), care add-ons, live pricing (with `DM for Best Price` default), and **fly-to-bag** animation.
- **WhatsApp Bag Drawer & Demo Checkout (`src/components/WhatsAppBagDrawer.tsx`)**:
  - Quantity controls, Pan-India courier vs. Parihara store pickup toggle, Demo Checkout confirmation, and formatted WhatsApp order link (`+91 88241 15887`).
- **Shoe Baseline Alignment Tool (`public/tools/baseline.html`)**:
  - Zero-build HTML5 Canvas tool to align sneaker photos onto a single horizontal baseline and export normalized PNGs.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Image Prompts & Credits
All 9 local studio and lookbook images in `public/images/` were generated for AR Collection (`@arcollection_hub`) using consistent 3/4 side-profile studio lighting on `#ffffff` backgrounds (`mix-blend-multiply` on the morphing stage) and dark boutique sneaker-wall photography for the `@arcollection_hub` showcase.
