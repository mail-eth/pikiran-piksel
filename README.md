# Pikiran Piksel

A serene, animated meditation app—60 seconds to clear your mind. Built with smooth animations, glowing circle, twinkling stars, and procedural ambient music.

**[Live Demo](https://your-username.github.io/pikiran-piksel)**

## Features

- ✨ **Smooth Circle Glow** — Multi-layer, pulsing halos (white core, blue, purple, orange)
- 🌟 **Twinkling Stars** — Staggered parallax starfield with dynamic opacity flickers
- 🌠 **Shooting Stars** — Bright periodic streaks across the night sky
- 🎵 **Ambient Soundscape** — Web Audio API generative drone + singing bowl chimes
- 🎬 **60-Second Flow** — Smooth eased shrinking circle with mindful messages
- 📱 **Fully Responsive** — Mobile-first design with viewport-optimized touch
- ♿ **Accessible** — Semantic HTML, ARIA labels, high contrast

## Visual Improvements

**From the original:**
- Circle glow is **much brighter** with multi-layer halos
- Stars now **twinkle and pulse**, not static
- **Parallax depth** for immersive background
- **Shooting stars** spawn periodically every 8–12s
- **RequestAnimationFrame** smooth shrink (60 fps, not CSS 60s jank)
- Extracted audio engine for easier maintenance
- Separated CSS into modules (design tokens, animations)

## Project Structure

```
pikiran-piksel/
├── index.html              # Semantic HTML structure
├── styles/
│   ├── main.css           # Design tokens, layout, responsive
│   └── animations.css     # @keyframes for stars, glow, shrink
├── js/
│   ├── audio-engine.js    # Web Audio API drone & bell chimes
│   └── app.js             # Flow control, RAF animations, parallax
├── README.md              # This file
└── .gitignore            # Standard Node/IDE ignores
```

## Getting Started

### Local

```bash
git clone https://github.com/your-username/pikiran-piksel.git
cd pikiran-piksel
python -m http.server 8000
# Open http://localhost:8000
```

### GitHub Pages

1. **Fork/Clone** this repo
2. **Enable Pages**: Settings → Pages → Source: `main` branch → root
3. Visit `https://your-username.github.io/pikiran-piksel`

No build step required—vanilla HTML/CSS/JS, static hosting ready.

## Usage

1. Open the app
2. Read the intro—"Pikiran Piksel"
3. Type a worry or stressful thought (max 200 chars)
4. Click **SELESAI** (Done)
5. Breathe and watch the thought shrink over 60 seconds
6. Listen to calming messages and ambient drone
7. Rate the experience and optionally share

**Music widget** (bottom right):
- 🔇 / 🎵 — Toggle ambient music
- Slider — Volume control (0–100%)

## Design Tokens

See `styles/main.css` `:root`:
- Colors: `--color-bg-deep`, `--glow-core`, `--glow-blue`, etc.
- Fonts: `--font-title`, `--font-body`, `--font-ui`
- Timing: `--ease-out`, `--ease-in-out`
- Z-indices: `--z-stars`, `--z-circle`, etc.

All CSS custom properties for easy theming.

## Browser Support

- Modern Chrome, Firefox, Safari, Edge (ES2020)
- Web Audio API required for music
- Tested on iOS 12+ and Android 8+

## Animations

### Stars
- **Twinkle**: 2–6s cycles with staggered delays
- **Parallax**: Background layer moves slower than foreground
- **Brightness**: Large stars twinkle brighter (4x scale)

### Circle
- **Glow Pulse**: 5–10s breathing halos (opacity + scale)
- **Shrink**: 60s easeInOutQuart decay via requestAnimationFrame
- **Box-shadow Breathing**: Multi-color halo pulses

### Shooting Stars
- **Wave Pattern**: 5–8 stars per wave, 8–12s between waves
- **Angle & Distance**: Each randomized for natural scatter

## Audio

**Drone** (continuous):
- A2 (110 Hz), E3 (164.8 Hz), A3 (220 Hz), D#4 (329.6 Hz)
- Sine waves with LFO modulation at breathing rate (~0.08 Hz)
- Low-pass filter (800 Hz) for warmth

**Bell Chime** (on meditation start):
- Harmonic series: [1, 2, 3, 4.2, 5.4] × base frequency (432 Hz)
- Fast attack, 4.5s decay (singing-bowl character)
- Trigged once per session

## Customization

### Change Colors
Edit `styles/main.css` `:root`:
```css
--glow-core: #e0f7ff;          /* lighter core */
--color-accent: #ff6b35;       /* warmer button */
```

### Change Messages
Edit `js/app.js`, `messages` array:
```javascript
const messages = [
  'আপনার শ্বাস অনুভব করুন...',
  'মুক্তি দিন...',
  // ...
];
```

### Change Duration
In `js/app.js`, update `MEDITATION_DURATION`:
```javascript
const MEDITATION_DURATION = 120000; // 2 minutes
```

## Accessibility

- Semantic HTML: `<header>`, `<h1>`, `<h2>`, `<button>`, `<input>`
- ARIA labels on interactive elements
- High contrast (white on dark bg)
- Focus visible outlines
- Reduced motion support (graceful degradation)

## Performance

- **Parallax**: Single RAF loop, CSS transforms (GPU-accelerated)
- **Stars**: CSS animations, staggered delays (not JS loops)
- **Circle Shrink**: RAF-driven easing, 60 FPS smooth
- **Shooting Stars**: DOM recycled, cleared on completion
- Bundle size: ~15 KB (no dependencies)

## License

Free to fork, host, and modify. Inspired by [Pixel Thoughts](https://pixelthoughts.co/).

## Contributing

Found a bug? Smoothness issue? Fork and PR!

```bash
git checkout -b fix/issue
# Make changes
git commit -m "fix: shooting stars z-order on mobile"
git push origin fix/issue
```

Then open a PR on GitHub.

## Changelog

### v1.1.0 (Current)
- ✨ **Modular build**: Separated HTML, CSS (main + animations), JS (audio + app)
- ✨ **Smooth RAF shrinking**: easeInOutQuart easing, 60 FPS (replaces CSS transition jank)
- ✨ **Glowing circle**: Multi-layer halos, pulsing box-shadow breathing
- ✨ **Twinkling stars**: Staggered opacity flickers, parallax depth
- ✨ **Shooting stars**: Periodic bright streaks every 8–12s
- 🎨 **Design tokens**: CSS custom properties for easy theming
- ♿ **Accessibility**: Semantic HTML, ARIA labels

### v1.0.0
- Original single-file implementation (CSS 60s shrink, static stars)

---

**Made with ❤️ for a calmer mind.**
