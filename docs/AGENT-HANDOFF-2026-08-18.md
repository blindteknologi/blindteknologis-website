# Agent Handoff — Blind Teknologis website + TekBox landing

**Date:** 2026-08-18  
**Owner:** Tyson (Blind Teknologis)  
**Give this file to the next agent at session start.**

---

## Mission (read first)

Public site is now **two faces on one domain**:

- **Blind Teknologis** (`/`) — software development studio
- **TekBox** (`/tekbox/`) — product landing (in development), linked back as a Blind Teknologis product

Tekmetric API access is still an **execution path**. Do not claim live connectivity.

**Public site:** https://blindteknologis.com  
**Website repo:** `https://github.com/blindteknologi/blindteknologis-website`  
**Product repo:** `https://github.com/blindteknologi/TekBox`

---

## Current git status (2026-08-18)

- Branch: `cursor/dual-brand-site-split-833c` → PR to `main`
- Prior `main` baseline: `470d5bb` — TekBox-first homepage

---

## Completed this session

### Dual-brand split (Option A)
- Studio homepage uses Blind Teknologis red/charcoal and the official BT logo (mark unchanged)
- TekBox landing uses navy/amber tokens, toolbox icon + CSS `TekBox` wordmark (official 3D lockup file was not in this environment; do not treat the generated toolbox crop as a replacement for Tyson’s original PNG)
- Cross-links both ways; contact/legal stay on the studio theme

### Copy honesty
- No fake portfolio, testimonials, or SEO/marketing service claims on the studio home
- TekBox labeled **in development**
- `$1,400` ARO framed as the founder’s service-drive result / methods, not a guaranteed shop outcome
- Tekmetric described as the first integration path, not live

### Media
- Official BT logos copied to `public/logos/`
- Hero stills in `public/images/heroes/studio/` (red accents) and `public/images/heroes/tekbox/` (amber)
- Existing `hero-visual.png` hue-shifted to amber for the TekBox workstation band
- Original conversation PNG attachments were **not on this VM**; cinematic heroes were generated to match the brief. Swap in Tyson’s original files when available.

---

## Homepage / TekBox block order

**Studio `/`:** Header (light) → Hero → What we build → Approach (01–03) → Featured TekBox → Why this studio → Close → Footer  

**TekBox `/tekbox/`:** Header (dark + product lockup) → Hero → Experience → Founder story → SMS/Tekmetric honesty band → Performance / Productivity / Car-count / Advisor → Benefits + Values → Close → Footer

---

## Known follow-ups

- [ ] Tyson visual QA of both faces (logo contrast on headers, hero overlay strength, amber vs official TekBox orange)
- [ ] Replace generated TekBox toolbox crop with the official TekBox logo PNG when the file is in-repo
- [ ] Replace generated heroes with the original attached hero set if Tyson still has those files
- [ ] Footer social links remain absent (no fake URLs)
- [ ] Diligence packet still lists legacy `/products/` `/integrations/` `/about/` paths that are not current routes — Director item to reconcile with `TekBox/docs/tekmetric-application/`
- [ ] `img` vs `next/image` warnings remain (static export; same pattern as before)

---

## How to verify

```bash
npm run lint
npm run build
```

Live site after merge: https://blindteknologis.com and https://blindteknologis.com/tekbox/

---

## One-line status

**Studio home and TekBox product landing are split on one Next.js static site; TekBox remains in development; live Tekmetric integration is still not a public claim.**
