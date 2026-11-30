# Phoronomic Studios

The GitHub Pages portfolio for Omari Bell — independent engineer and founder of Phoronomic Studios.

Live at [phoronomicstudios.com](https://phoronomicstudios.com).

## Structure

One founder, three companies:

- `index.html` — **Phoronomic Studios** (the parent): websites & apps, games, content, AI workshops, plus the three-company directory
- `phora-solutions/index.html` — **Phora Solutions**: in-home tech, Geek Squad comparison, plans, strategy calls
- `p99-training/index.html` — **P99 Training**: coaching sessions by sport, market comparisons, monthly programs, remote coaching
- `styles.css` — one stylesheet; each company themes itself with a body class (`theme-studios`, `theme-solutions`, `theme-p99`)
- `script.js` — enhancements only (picker, sport tabs, reveals, form → email); every page works without it
- `404.html`, `favicon.svg`, `CNAME`

No build step. Edit, commit, push to `main`. Use root-relative paths (`/styles.css`) so the company pages resolve.

## Design rules

- Brand name is always **Phoronomic Studios**.
- Phoronomic Studios: cream grounds, warm near-black sections, blue for actions, orange as the accent.
- Phora Solutions: void ground, portal blue. P99 Training: forest green (`#0F3D28`) and gold (`#F4B63F`).
- Anton for uppercase display headings, one Instrument Serif italic phrase per heading, Chivo for body, Chivo Mono for labels and navigation.
- Hairline rules and grids — no rounded cards or pills. Body copy stays under ~36em wide.
- Orange text only on dark grounds (it fails contrast on cream); on cream the accent is an orange underline.
- Every interactive element is a real link or button with the orange focus ring.
- All motion sits inside `prefers-reduced-motion: no-preference` and is never needed to read content.
- No invented testimonials, clients, or metrics.
