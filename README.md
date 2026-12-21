<p align="center">
  <img src="https://music-ai-multi-tool-hub.pages.dev/favicon.ico" alt="Music AI Multi-Tool Hub" width="80">
</p>

# 🎵 Music AI Multi-Tool Hub

A premium suite of **20+ specialized tools** for AI music creators, producers, and enthusiasts — deployed as a static web app on **Cloudflare Pages**.

> **Live**: [music-ai-multi-tool-hub.pages.dev](https://music-ai-multi-tool-hub.pages.dev)

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🎵 **20+ Music Tools** | From shufflers and cutters to theory generators |
| 🤖 **AI Integration** | Suno, Flow Music/Riffusion, and Google Gemini |
| 🎨 **Creative Studio** | Cover art, lyric processing, karaoke sync |
| ☁️ **Cloudflare Powered** | Zero-server static deployment with Worker-side AI proxy |
| 🔒 **Secrets in Worker** | Gemini API key never touches the frontend bundle |
| ⚡ **Modern Stack** | React 19, Vite, TypeScript |
| 🌍 **Live Stats** | Public dashboard for site telemetry and global reach |
| 📱 **Mobile Optimized** | Seamless experience on all screen sizes (320px+) |

---

## 🛠 Tools

### 🤖 AI Music Platforms
- **Music Shuffler** — Play Suno/Riffusion/Flow Music libraries with 10-band EQ
- **Suno User Stats** — Creator metrics and activity trends
- **Hub Stats** — Interactive global activity dashboard and site telemetry
- **Song Compliance Checker** — AI-powered title, duration, and lyrics verification via Gemini

### ✍️ Creative AI & Content
- **Lyric Processor** — Text cleaning, syllable counting, AI-prompt formatting
- **Lyrics Synchronizer** — LRC karaoke file generation
- **Song Cover Art Creator** — Artwork with text overlays and image filters
- **MP3 Cutter & Cropper** — Visual waveform-based audio editing
- **Song Structure Builder** — Visualize musical arrangements

### 🎼 Theory & Inspiration
- **Music Style Generator** — Multi-layered genre/mood/sound design prompts
- **Creative Concept Blender** — Mix artistic concepts into unique themes
- **Chord Progression Generator** — Diatonic progressions in any key/mode with MIDI export
- **Scale & Chord Viewer** — Interactive ear training and harmonic mapping
- **Music Theory Wiki** — Searchable guide on arrangement and AI prompting

### 🎲 Community & Fun
- **Magic Spin Wheel** — Mini-challenges for the Suno community
- **Song Deck Picker** — Card-based collection manager
- **SparkTune Challenge** — Formatted community posts for timed challenges

---

## 🚀 Quick Start (Local Dev)

```bash
git clone https://github.com/spupuz/music-ai-multi-tool-hub.git
cd music-ai-multi-tool-hub
cp .env.example .env   # Add GEMINI_API_KEY
npm install
npm run dev            # http://localhost:3000
```

---

## 🏗 Architecture

```
Browser → Cloudflare Pages (static SPA)
              ↓ (AI requests + Suno API calls)
         Cloudflare Worker (gemini-proxy)
              ↓ (API key as Worker secret)
         Google Gemini API / Suno API (cached)
```

- **All secrets** (`GEMINI_API_KEY`, `COMMITTEE_PASSWORD`) live as **Worker secrets** — never in the JS bundle, never in `wrangler.toml`, never in a committed `.env`
- **SPA routing** handled via `public/_redirects`
- **Gemini + Suno proxy** at `gemini-proxy.spupuz.workers.dev` (Suno endpoints are cached per-endpoint)

### Suno Audio Playback (TOS-Compliant)

Per Suno's Terms of Service (verified against the 2026-08-10 revision, effective 2026-09-03), obtaining a copy of an Output "by any means other than a download channel made available by Suno" is prohibited, and streaming is only permitted *on/through Suno*. Consequently the app **never loads raw Suno CDN media** (`.m4a`, `.mp3` `audio_url`, or `.mp4` `video_url`) into its own players or analysis tools, because that is equivalent to stream-ripping.

Two compliant playback paths are used:

- **Music Player** renders the official Suno player via the iframe embed (`https://suno.com/embed/<clipId>`) for every Suno clip.
- **Analysis tools** (MP3 Cutter, BPM Tapper, Lyrics Synchronizer) never auto-fetch Suno audio — they populate the song's metadata and ask the user to download an MP3 via Suno's official button and upload it.

Riffusion / Flow Music is separate and still streams via its own accessible GCS `.m4a` URLs. See `services/sunoService.ts` and `CONTEXT.md` for full details.

---

## 💬 Support & Feedback

- Reach out to **@spupuz** or **@flickerlog** on Discord
- Email us via the **Email Feedback** link in the app sidebar

---

## 📄 License

For personal and creative use. **PROVIDED "AS IS"** without warranty.
## 🐳 Docker (Self-Host)

Build and run the static SPA locally with Docker (no Node.js install required):

```bash
docker build -t music-ai-multi-tool-hub .
docker run --rm -p 8080:80 music-ai-multi-tool-hub
# open http://localhost:8080
```

The container serves the Vite `dist/` build via nginx with SPA routing fallback. AI/Suno features still use the configured Worker proxy (`gemini-proxy.spupuz.workers.dev`) the same way as the Cloudflare Pages deployment.
