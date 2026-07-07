# Fave 🌸

A proposal site, built by **Chill**. Dark, romantic, four sections behind a
persistent nav bar: **Home · Gallery · Love Letter · Surprise**.

React + Vite + CSS Modules (no Tailwind), with Three.js / React Three Fiber
and a WebGL shader (Lightfall) for the floating flowers, hearts, falling
petals, light streaks, and the assembling heart on the celebration screen.

## Open this in VS Code (start here)

1. Download **`fave-source.zip`** — that's the one with all the code. (Skip
   `fave-dist.zip`; that one's a pre-built, already-compiled copy for hosting,
   not for editing.)
2. Unzip it. You'll get a `fave/` folder.
3. In VS Code: **File → Open Folder…** → select `fave/`.
4. Open a terminal in VS Code (`` Ctrl+` `` / `` Cmd+` ``) and run:
   ```bash
   npm install
   npm run dev
   ```
5. Ctrl/Cmd-click the `localhost` link the terminal prints. That opens it in
   your browser with hot-reload — any file you edit updates instantly.

**To hear sound on the videos:** the video player is unmuted by default —
tap any video's play button and sound plays normally, no extra step needed.
The speaker icon in the nav bar controls the *background score* only
(separate from video sound); it starts muted because browsers block
autoplaying audio until you interact with the page — click it once to turn
the ambient piano on.

## Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

Output goes to `dist/`.

## Deploy

`vercel.json` is included and ready — connect the repo to Vercel and it
builds automatically. Any static host that serves `dist/` works too
(Netlify, GitHub Pages, Cloudflare Pages, etc.).

## The one file you'll actually want to edit

`src/data.js` is the single source of truth: her name, the exact lines, the
love letter, her answer, memory captions/dates, the WhatsApp number, and
which photos/videos appear where. Swap photos in `public/assets/photos/`,
videos in `public/assets/videos/`, and update the paths in `data.js` —
nothing else needs to change.

## The four sections

Navigation is free — she can jump between sections in any order via the
nav bar, not locked into a forced sequence. `src/App.jsx` holds a simple
`active` section state; `src/components/NavBar.jsx` is the fixed top bar
(mobile gets a hamburger menu at narrow widths).

**Home** (`src/sections/HomeSection.jsx`) — the hero. Your last photo as
the background, a WebGL light-streak wash over it (Lightfall, recolored
rose-gold/burgundy), a typing greeting, and a "see our story" button into
Gallery.

**Gallery** (`src/sections/GallerySection.jsx`) — everything visual, in
one place:
- A 4-tile bento grid (big photo, a wax-seal quote card, a small photo, a
  wide "note" card with a circular portrait) — content lives in
  `bentoMemories` in `data.js`.
- An auto-advancing slideshow with an overlay line.
- A custom video player (volume, seek, mute) cycling all 6 clips.
- A full tap-to-expand lightbox of every photo (`src/components/Gallery.jsx`)
  — arrow keys, next/prev, escape to close.

**Love Letter** (`src/sections/LetterSection.jsx`) — the full letter,
typewriter reveal on vintage paper, with a candle-flicker glow and a skip
button for repeat visits.

**Surprise** (`src/sections/SurpriseSection.jsx`) — the proposal. Falling
petals, floating hearts, a light-streak base layer, the question, and an
escalating "no" that turns into "yes" on the fourth tap. Once she says
yes: a shattering-to-whole 3D heart, confetti, her full reply on its own
paper, a photo gallery, a closing video, and a "relive it" menu (glass
icon buttons) back to Home / Gallery / the letter.

## When she says YES

The moment "YES" is tapped (or "NO" is escalated into a "YES"), the app
opens WhatsApp in a new tab addressed to **Chill's number**
(`+234 913 763 2195`), pre-filled with her full written reply from
`herAnswer` in `data.js` — ready for her to hit send. This is a `wa.me`
deep link, the same mechanism WhatsApp's own "click to chat" buttons use.
It **can't send silently in the background** — browsers don't allow that,
and it wouldn't be right to build it that way even if they did — she still
taps Send herself inside WhatsApp. If the tab gets blocked by a pop-up
blocker (occasionally happens on some mobile browsers), a fallback link
appears in the on-screen popup so nothing silently fails.

## Videos

Six clips live in `public/assets/videos/`. Two of the originals were `.MOV`
files shot in HEVC, which most browsers (Chrome, Firefox, Edge, most
Android phones) can't play — they were transcoded to H.264/AAC `.mp4` here
so playback and sound work everywhere, not just on Apple devices.

## React Bits components

Three components from [React Bits](https://reactbits.dev) are integrated
and restyled to Fave's palette (rose gold / burgundy / gold, not their
default blue/purple/green):

- **Lightfall** (`src/reactbits/Lightfall.jsx`, needs `ogl`) — the WebGL
  light-streak shader used on Home and Surprise.
- **GlassIcons** (`src/reactbits/GlassIcons.jsx`) — the frosted-glass
  "relive it" buttons on the celebration screen. Note: the original React
  Bits source doesn't wire clicks to anything (no `onClick` in its API) —
  it's been extended to accept an optional `onClick` per item so it can
  actually navigate.
- **BounceCards** (`src/reactbits/BounceCards.jsx`, needs `gsap`) — not
  currently wired into any section (it didn't fit the bento-grid gallery
  layout), but the component is in the project if you want to use it
  somewhere.

## About the music

`src/components/AudioManager.jsx` expects three tracks in
`public/assets/audio/`:

| File | Used on |
|---|---|
| `piano-ambient.mp3` | Home, Gallery, Love Letter |
| `swell.mp3` | Surprise, once "YES" is picked |
| `joyful.mp3` | Surprise, celebration |

No royalty-free tracks are bundled — drop your own in and the paths in
`data.js` (`audio` object) already point at them. If the files aren't
there, the app still works perfectly; it just plays silently and hides
the mute button automatically.

## Notes

- All copy lives in `data.js`, written in first person as Chill (and her
  own words for `herAnswer`).
- Reduced-motion is respected throughout (typing effects, confetti, and
  animations shortcut instantly if the visitor has that OS setting on).
- Mobile-first, touch-friendly controls, safe-area padding for notches.
- Proper `apple-touch-icon` / favicon PNGs generated from the heart mark,
  `theme-color` set for the mobile browser chrome, and the page is marked
  `noindex, nofollow` since this is a private, personal page, not something
  meant to turn up in search results.
- The mobile nav menu closes on outside click, on Escape, and its exit
  animation now actually plays (it was missing an `AnimatePresence`
  wrapper before, so it used to just vanish instead of fading out).

Made with care. 🌸
