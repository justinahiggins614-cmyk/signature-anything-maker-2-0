Singularity 2.0 — README

A conversational AI front door that answers first, then builds on yes. Free to use.

OPEN IT
Open index.html in any browser, or put this whole folder on any
static host (GitHub Pages works as-is). Relative paths only; no build step.

FILES
- index.html
- design-tokens.css
- design-system.css
- components.css
- animations.css
- responsive.css
- accessibility.css
- theme.js
- navigation.js
- app.js
- favicon.svg
- accessible.txt
- site-config.json
- README.txt

CHANGE IT
Edit site-config.json, then regenerate with Website Maker 2.0,
or edit the CSS variables in design-tokens.css directly.
The workspace module lives in app.js.

STACK DECISION — JAH-N Web Development Kit
Chosen (smallest appropriate set):
- Static chat shell (labelled local demo brain)
- Cloudflare Worker + encrypted server-side key ONLY when a cloud brain is connected
Why: The shell works free and offline today; a real model needs a backend so the key never ships in public source — browser-only is never pretended to be a cloud AI.
Not yet: No key in the page, no fake cloud claim, no auth until accounts exist.
Smallest appropriate set; do not install everything. Learn principles, never copy; licensing checked before adopting any library.
The same decision is recorded in site-config.json (stackDecision).

IDENTITY
JAH-N Boundless Ecosystem by default (navy/blue/gold, infinity
logo/favicon, orbit hero, bento cards, snapshot-labelled stats).
Personality: jah-n-boundless. Change it in site-config.json.

2.0 UPDATE TEMPLATE v2.1 — WEBSITE TRICKS AUTO-APPLIED
- github-pages-ready relative paths
- enforced-https host note
- sitemap/canonical/robots checklist
- prerendered real HTML
- structured-data ready
- performance budget
- transform/opacity animation
- lazy media
- reduced-motion
- accessibility landmarks/focus
- seo title/description/OG
- pwa manifest ready
- mobile-first breakpoints
- no secrets in public source
- plain-text version
- free-stack plan
Full library (220 tricks, GitHub + free options): tricks/ in Anything Maker 2.0.
Update path: regenerate with Maker to pick up new template tricks; your content/config carry over.

HONEST LABELS
Sample data is labelled sample. Any AI chat here is a local
demo brain unless you connect a cloud backend yourself; nothing here
claims a backend it does not have.

By Anonymous of Peace. Free to use. No payment needed, no upsells.
