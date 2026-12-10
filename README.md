# DashStack Infotech website

Astro static site in Gujarati (`/`, the default), Hindi (`/hi/`) and English (`/en/`). Design: [DESIGN.md](DESIGN.md). Plan: [PLAN.md](PLAN.md).

```bash
nvm use            # Node 22
npm install
npm run dev        # http://localhost:4321
npm run build      # static files in dist/
```

- Automations: `src/data/automations.ts`
- Interface text in three languages: `src/i18n/ui.ts`
- Phone, WhatsApp and Instagram: `CONTACT` in `src/i18n/ui.ts`
- Colours, fonts, spacing: `src/styles/tokens.css`; components and motion: `src/styles/global.css`
- Add `?still` to any URL to see it without animation (used for screenshots).

## Adding a reel video

Compress the reel to a 720p web video (about 4–5 MB), put it in `public/reels/`, and set `video` and `poster` on the automation in `src/data/automations.ts`:

```bash
ffmpeg -i my-reel.mp4 -vf "scale=720:1280:flags=lanczos,fps=30" -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart public/reels/<slug>.mp4
```

Reels start silently when scrolled into view and pause when scrolled away; viewers tap for sound. With reduce motion or data saver on, they wait for a tap.
