# Submission checklist — Kiroween 2026, Frankenstein

Prize pool: $100,000+ USD · 1st $30,000 USD · 2nd $20,000 USD · 3rd $10,000 USD
Best Frankenstein $5,000 USD · Best Startup $10,000 USD (only if eligible)
Deadline: **December 5, 2026, 06:00 Beijing time** (Dec 4, 2026, 2:00 PM Pacific)
Official page: https://kiroween.devpost.com/

## Before you submit (dad must do these himself)
- [ ] Devpost account created; team of 3 added (max 3 — we are exactly 3).
- [ ] Kiro account / Kiro user ID ready. Kiro credits: request the 4,000 free
      Kiroween credits on the Devpost Resources tab by **Dec 1, 12:00 PM Pacific
      Time** — needs dad's own Kiro / AWS account, do not share passwords.
- [ ] Region check: China is NOT on the exclusion list (excluded: Quebec,
      Argentina, Brazil, Italy, Philippines, Russia, Cuba, Iran, North Korea,
      Syria, Belarus, Crimea, Donetsk / Luhansk, UAE, US-sanctioned states).
      BUT: some Kiro features / models may be region-limited — verify on the
      official rules page. If a feature is blocked, say so in the write-up;
      do not guess and do not claim a feature you could not use.
- [ ] GitHub account ready. Repo must be PUBLIC, GitHub only (not GitLab /
      Bitbucket), with an open-source license file (MIT included here).

## Repo (push this folder)
- [ ] Public GitHub repo, MIT LICENSE visible.
- [ ] `/.kiro` directory at the repo root, NOT in `.gitignore` (check: our
      `.gitignore` lists node_modules / .DS_Store / *.log / dist only).
- [ ] `index.html` + `styles.css` + `app.js` + `sw.js` + `icon.svg` + `manifest.json`
      + `data/seed-books.json` + `test/pure.test.mjs` all present.
- [ ] README.md is the English README for judges.
- [ ] Tests pass before pushing: `node --check app.js` and
      `node test/pure.test.mjs` (13 checks, all green on 2026-11-30).

## Working app
- [ ] Deployed (GitHub Pages / Netlify) and opened cold in a fresh browser:
      12 seed books load, add / lend / return works, data survives reload.
- [ ] Test in airplane mode / offline after first load (localStorage only).
      Note: this workspace could only do an HTTP 200 smoke test + a
      zero-external-URL check (both passed 2026-11-29); a real-browser
      cold-start render has NOT been done yet and must happen on the live
      URL before submitting.
- [ ] URL pasted in Devpost. No login needed — say so in the description.

## Demo video
- [ ] Public YouTube video, under 3 minutes, script in docs/DEMO_SCRIPT.md.
- [ ] Stage the overdue shot before recording: a fresh seed has NO overdue
      book, so backdate one loan in the browser console first (exact steps
      in docs/DEMO_SCRIPT.md). Do not fake the stamp — the overdue math
      itself is real; only the loan date is staged.
- [ ] No copyrighted music, no third-party trademarks in frame.
- [ ] Link pasted in Devpost; watch it back once.

## Before you submit — Kiro credits deadline (urgent)
- [ ] **Kiro 4,000 free credits: request on the Devpost Resources tab by
      Dec 1, 2026, 12:00 PM Pacific Time** (2026-12-02 04:00 Beijing time).
      Dad must do this himself with his own Kiro / AWS account. Credits
      must be redeemed by Dec 4, 2026; unredeemed codes expire and are not
      replaced. This is optional for submitting — the app needs no Kiro
      credits to run — but the deadline passes before the submission
      deadline, so decide by Dec 1.
- [ ] **Dec 4 re-check:** search Devpost once more for "library / lending"
      (see docs/CHECKLIBRARY.md §5). If a highly similar entry appears,
      make a substantive difference within 24 hours.

## Devpost form
- [ ] Category: **Frankenstein**.
- [ ] Text description: features + functionality (use README's "What it does").
- [ ] Write-up on how Kiro was used (use docs/KIRO_USAGE.md).
- [ ] Bonus prizes: only tick ones you actually qualify for. Do NOT tick
      Best Startup unless the project is a real startup; do not tick student
      prizes unless eligible.
- [ ] Save a draft early; submit before the deadline; then re-open the
      Devpost status page and confirm the entry is listed — a receipt is not
      the same as an accepted entry.

## Money
- All prizes in USD. No wallet is needed to enter. If we win, the payout
  wallet / bank details are confirmed with dad first — only receive, never
  sign. No payment, no deposit, no fee is needed to enter.
