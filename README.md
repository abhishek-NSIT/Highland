# Highland Estate — conversion prototype

Private sketch for Aravind / Panache. **Not a live booking site.**

## For Abhishek

Pitch copy (email, WhatsApp, verbal, demo, call commercials): [`PITCH_PACK.md`](./PITCH_PACK.md)  
Phase 1 research: [`PHASE1_HIGHLAND_ESTATE.md`](./PHASE1_HIGHLAND_ESTATE.md)

## Prototype

- Photo-led, **one primary CTA**: Enquire for a stay quote  
- Hash routes (`#/stay/...`, `#/enquire`)  
- Enquire **does not email** reservations; optional WhatsApp handoff to their public number  
- **No invented tariffs** — “reservations will quote”  
- Photos from [highlandestate.in](https://highlandestate.in/) (their gallery / rooms)

```bash
npm install
npm run dev
```

Build: `npm run build` (static files in `dist/`, open with any static host).

### Share URL for Aravind

The `gh-pages` branch is already pushed. Turn on Pages once (repo **Settings → Pages → Deploy from a branch → `gh-pages` / root**). Then the share link is:

**https://abhishek-NSIT.github.io/Highland/#/**

Until Pages is on, that URL 404s. Do not send Aravind a 404.

A GitHub Actions workflow (`.github/workflows/pages.yml`) can also publish from this branch if Pages source is set to **GitHub Actions**.
