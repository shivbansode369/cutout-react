# Cutout — React + Vite

This is the React port of the Cutout background-remover tool. Same design,
same features, rebuilt with components and state instead of direct DOM
manipulation.

## Project structure

```
src/
  hooks/
    useBackgroundRemoval.js   — all upload/preview/process/result state & logic
  components/
    Topbar.jsx
    UploadPanel.jsx           — drag & drop, click-to-browse, paste
    PreviewPanel.jsx          — confirm screen + loading/error states
    ResultPanel.jsx           — composes the slider + swatches + download
    CompareSlider.jsx         — draggable before/after slider
    BackgroundSwatches.jsx    — transparent/solid/custom background picker
    Toast.jsx
  App.jsx                     — switches between panels based on stage
  index.css                   — design system (tokens, layout, components)
```

The old `script.js` state machine is now the `useBackgroundRemoval` hook.
Each panel is a "dumb" component that receives props and calls callbacks —
no component reaches into the DOM directly, and there's no manual
`classList`/`dataset` toggling anywhere.

## Setup

```bash
npm install
cp .env.example .env
```

Open `.env` and add your remove.bg key:

```
VITE_REMOVEBG_API_KEY=your_key_here
```

Then run the dev server:

```bash
npm run dev
```

Visit the URL it prints (usually `http://localhost:5173`).

## ⚠️ About the API key

Get a key at [remove.bg/api](https://www.remove.bg/api).

`VITE_REMOVEBG_API_KEY` is convenient for local development, but **Vite
inlines every `VITE_*` variable directly into the JavaScript bundle it
builds** — so if you deploy this site as-is, the key is just as exposed in
the shipped `dist/assets/*.js` file as it would be hardcoded. It's
findable by anyone who opens dev tools.

For a real deployment, don't call remove.bg from the browser at all:

1. Build a small backend (Node/Express, a Cloudflare Worker, a Vercel
   serverless function — anything) that stores the key as a server-side
   environment variable.
2. Point this app's `fetch()` call at your backend endpoint instead of
   `api.remove.bg` directly.
3. Your backend forwards the image to remove.bg using the key, and returns
   the result.

That keeps the key off the client entirely. Happy to build that proxy next
if you want it.

## Building for production

```bash
npm run build
npm run preview   # serve the built dist/ folder locally to sanity-check it
```

## Notes on the conversion from plain JS

- Each "screen" (upload / preview / result) is a component rendered
  conditionally based on a `stage` value in the hook, replacing the old
  `showPanel()` / `dataset.state` toggling.
- The compare slider keeps its drag position in local component state
  (`useState`) rather than writing directly to `style.left`/`style.width`
  on a DOM node.
- The canvas-based "bake the background into the PNG on download" logic
  moved into `ResultPanel.jsx`, triggered from a button's `onClick` instead
  of a global event listener.
- Object URLs created from the API response blob are tracked in a `ref`
  and revoked on reset, to avoid leaking memory if you process several
  images in one session.
