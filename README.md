# Pikiran Piksel

Alat meditasi gratis 60 detik untuk menjernihkan pikiran Anda dari pikiran-pikiran yang membuat stres.

## Features

- **Meditasi 60 detik** — durasi pas untuk mencerna stres
- **Musik ambient procedural** — tidak ada file eksternal, berfungsi offline
- **Starfield background** — 220 bintang yang bergerak dinamis
- **Pesan menenangkan** — rotating affirmations dalam Bahasa Indonesia
- **Audio synthesis** — Web Audio API dengan modulating drone dan harmonic bells
- **Rating feedback** — beri tahu bagaimana perasaanmu setelah meditasi
- **Share button** — bagikan ketenangan ke teman
- **Responsive design** — desktop & mobile friendly
- **Auto-music start** — musik mulai otomatis (dengan gesture unlock untuk browser)

## Tech Stack

- HTML5 + CSS3 + Vanilla JavaScript
- Web Audio API untuk ambient music
- No dependencies — pure front-end
- Static site — deploy ke Vercel atau GitHub Pages

## Development

```bash
# Clone repo
git clone https://github.com/mail-eth/pikiran-piksel.git
cd pikiran-piksel

# Run local dev server
npx http-server . -p 3000

# Visit http://localhost:3000
```

## File Structure

```
pikiran-piksel/
├── index.html          # HTML structure
├── css/
│   └── style.css       # Styling
├── js/
│   ├── audio.js        # Web Audio API engine
│   ├── starfield.js    # Starfield generation
│   └── app.js          # App logic & event handlers
├── package.json        # Metadata
├── README.md           # This file
└── .gitignore
```

## How It Works

1. **Title screen fades** → starfield & meditation star revealed
2. **Music auto-starts** → ambient drone begins (gesture unlock if needed)
3. **Enter your thought** → ketik pikiran yang mengganggu, tekan SELESAI
4. **60-second meditation** → star shrinks, calming messages cycle
5. **Completion** → rate your experience & share

## Audio Engine

Generates a warm, therapeutic drone using:
- 4 sine-wave oscillators at A minor intervals (110Hz, 164.8Hz, 220Hz, 329.6Hz)
- Low-pass filter (800Hz cutoff, Q=0.7)
- Breathing-rate LFO modulation (~0.08Hz)
- Singing bowl harmonics on meditation start
- Smooth fade in/out transitions

No streaming audio, no copyright, works offline.

## Deployment

### Vercel (Recommended)

```bash
# Already connected to GitHub
# Push to main → auto-deploys to https://pikiran-piksel.vercel.app
```

### GitHub Pages

```bash
git push origin main
# Enable Pages in GitHub repo settings → Deploy from main branch
```

## License

MIT — free to use, modify, share

## Created with ❤️

For a clearer mind, one breath at a time.
