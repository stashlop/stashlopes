# Stash Lopes — Portfolio

> Full-Stack Developer & UI/UX Designer · Mumbai, India

A hand-made scrapbook portfolio for **Stash Lopes** (`stashlop`). The visual style follows the
*Spider-Man: Far From Home* end-title sequence: torn notebook paper, red-and-gold marker lettering,
magazine-scrap collage, masking tape, sticky notes, polaroids and ballpoint doodles.

---

## Internships & experience
- **UI/UX & Full-Stack Design Intern — Horizon View** *(2026 – Present)* — Figma websites and product UI for international clients (USA, UAE and more), from research and wireframes to developer-ready handoff.
- **Software Development Intern — Voltic Amp Technologies** *(Mar 2025 – Oct 2025, Mumbai, 8 months)* — built and maintained production web apps across front-end and back-end.
- **UI/UX Designer — VEARME** *(2025, Remote)* — interfaces, interaction flows and prototypes.

## Client work (Horizon View)
- **[Hem Engineers](https://horizonview.global/projects/hem-engineers)** — company website, and a custom CRM
- **[Jaspreet Singh Chawla](https://horizonview.global/projects/jaspreet-singh-chawla)** — film and photography portfolio
- **[Amaira](https://horizonview.global/projects/amaira)** — ERP, CRM and field sales Android app
- **[Elite Fleet](https://horizonview.global/projects/elite-fleet)** — rental CRM and B2B booking portal
- **[S&P USA](https://horizonview.global/projects/sandp-usa)** — commerce platform with distributor portal and rewards
- **[Woohoo Media](https://horizonview.global/projects/woohoo-media)** — agency website
- **[Branded Doctor](https://horizonview.global/projects/branded-doctor)** — agency website
- **[RNA Regency Park](https://horizonview.global/projects/rna-regency-park)** — housing society admin portal

## Projects
- **HeroBid** — real-time multiplayer auction & battle arena (Flutter · Node/TS · Firebase)
- **CyberQore** — retrieval-grounded SOC copilot (Python · TypeScript · multi-agent AI)
- **Karigar** — GenAI marketplace assistant for Indian artisans (Gemini · Vertex AI · Cloud Run) · [repo](https://github.com/stashlop/Karigar)
- **ExamGEN** — automated exam-paper generator (Next.js · FastAPI · Prisma)
- **VendorConnect** — sourcing platform for street-food vendors (Flask · Render)
- **Itihaas** — heritage-tourism platform, 1st Place Colloquium 2025 · [repo](https://github.com/stashlop/Itihaas)
- **Project Drishti**, **Archive & Arcade**, **Jarvis-MLX**, **Stash Pipeline**

## Features
- Cut-out stop-motion reveals (pieces jump between hand-placed poses) and blinking live/REC indicators.
- Torn paper edges generated per element (`clip-path`), ransom-note section labels and "pasted-in" scroll reveals (`js/animations.js`).
- Stop-motion "boil" wobble on marker lettering via SVG turbulence filters.
- Client files: an index beside one open manila folder per Horizon View project, with the problem, what was made,
  a contact sheet of screens and a full-size viewer. Every folder has its own link, such as `#client-elite-fleet`
  (`js/client-work.js`; images in `assets/images/clients/`).
- Project notebook modal, project filters, sticky-note skills board and a ticket-stub journey.
- Live GitHub stats and repos from the GitHub REST API (with offline fallback).
- Little terminal (`help`, `whoami`, `internships`, `projects`, `sudo hire stash`…).
- Postcard contact form that opens your mail app with the message filled in.
- Outro end scene in the footer credits: real footage that blinks (flickers) into a stop-motion paper
  cut-out of Stash on a scrapbook collage, with the title slapping in and comic-red blink frames. Plays
  once when scrolled into view, then shows a "the end?" card with replay.
  Files live in `assets/video/` (`outro.webm`, `outro.mp4`, `outro-poster.jpg`).
- Background song (`js/music.js`): fades in on the first click, with an off switch in the header that is remembered.
- Optional Web Audio sound effects; respects `prefers-reduced-motion` (no video autoplay).

## Credits

- Music: [Chill lofi inspired](https://opengameart.org/content/chill-lofi-inspired) by omfgdude,
  [loop edit](https://opengameart.org/content/chill-lofi-inspired-loop-edit) by qubodup. Both CC0.
- Project photos are from [Unsplash](https://unsplash.com) (Unsplash License). Client work images are from
[Horizon View](https://horizonview.global/portfolio). Fonts: Permanent Marker,
Kalam, Caveat and Special Elite from Google Fonts.

## Local development
```bash
git clone https://github.com/stashlop/stashlopes.git
cd stashlopes
python -m http.server 3000   # or: npx serve .
```
Open `http://localhost:3000/`.
