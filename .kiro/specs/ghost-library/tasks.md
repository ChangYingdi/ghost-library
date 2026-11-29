# Ghost Library — tasks (Kiro spec)

## Day 1 (Nov 29) — skeleton [done in this workspace]
- [x] Category decision: Frankenstein (not Resurrection — RSS is taken).
- [x] Checklibrary: GhostFeed / Revenant Reader (RSS), Party Cauldron (pantry),
      PhantomGlass (forensic) — see docs/CHECKLIBRARY.md.
- [x] Repo skeleton: README, LICENSE (MIT), .gitignore (does NOT ignore .kiro),
      manifest.json, data/seed-books.json (12 books).
- [x] `.kiro/specs/ghost-library/` requirements / design / tasks (this file).
- [x] `.kiro/steering/` product / tech / structure.
- [x] `.kiro/hooks/on-save-typecheck.json`.

## Day 2 (Nov 30) — engine (Teammate A) [done 2026-11-29, ahead of schedule]
- [x] Book model + lending state machine + overdue math in app.js.
- [x] localStorage load / save + corrupt-data fallback to seed.
- [x] Node test harness for pure helpers: `test/pure.test.mjs`, 12 checks,
      all pass (addDays, daysUntilDue, isOverdue, fmtMoney, seed = 12 books
      matching `data/seed-books.json`, add / lend / return / lost / found,
      history cap 100, filters). Run: `node test/pure.test.mjs`.
- [x] Export / import JSON round-trip test (export → reset → import → same books).
- [x] Bug fixes found in review pass 1 (2026-11-29):
  - "Out on loan" filter hid overdue books (they were reclassified as
    `overdue` only). Fixed: lent filter matches `status === 'lent'`,
    overdue is the past-due subset. Covered by a test.
  - Lost books were a dead end. Added "Found it — back on shelf"
    (`markFound`: lost → available, borrower / dates cleared, logged).
  - `addBook` / `lendBook` crashed on null title / borrower; negative
    replacement cost was accepted. Fixed: null-safe trims, cost clamped ≥ 0.
  - PWA manifest had no icon. Added `icon.svg` and wired it into
    `manifest.json`.

## Day 3 (Dec 1) — frontend (Teammate B) [done 2026-11-29, ahead of schedule]
- [x] Shelf UI: cards, status stamps, search, filters.
- [x] Add / lend / return / mark-lost / mark-found flows with borrower-name validation.
- [x] Design pass: readable at 16px, stamps legible, mobile layout at 720px.

## Day 4 (Dec 2) — polish (Teammate C) [done 2026-11-29, ahead of schedule]
- [x] Print due-date slip (print CSS, slip only).
- [x] PWA manifest + offline check (no external URLs in `index.html` /
      `app.js` / `styles.css` / `manifest.json`; HTTP 200 smoke on all
      files, 2026-11-29 — see review log below).
- [x] README + Kiro write-up + demo script rehearsal (under 3 minutes).
      Demo script now includes the overdue staging step (see
      `docs/DEMO_SCRIPT.md` — a fresh seed has no overdue book, so the
      overdue shot must be staged by backdating one loan in localStorage).
- [x] Review pass 1: every requirement in requirements.md ticked against the app.

## Day 5 (Dec 3–4) — submit (all three)
- [ ] Push to a public GitHub repo (MIT license visible, /.kiro at root).
- [ ] Deploy the working app (GitHub Pages / Netlify), test the live URL cold.
- [ ] Record the public YouTube demo video (< 3 min) from docs/DEMO_SCRIPT.md.
- [ ] Enter the Devpost submission (Frankenstein) and save a draft early.
- [ ] Review pass 2 (fresh eyes, one person who did not build that part):
      dead links, wrong dates, wrong prize figures, missing /.kiro.
- [ ] Submit before Dec 5, 2026, 06:00 Beijing time. Then re-check the
      Devpost status page — a receipt is not the same as an accepted entry.

## Review log
- **Pass 1 — 2026-11-29 (code + tests):** `node --check app.js` OK;
  `node test/pure.test.mjs` 12/12 checks pass; HTTP 200 smoke on `/`,
  `index.html`, `app.js`, `styles.css`, `manifest.json`, `icon.svg`,
  `data/seed-books.json`, `README.md` (local server, 2026-11-29);
  manifest + seed JSON parse OK; zero external URLs in app files
  (offline claim holds). Requirements 1–10 all ticked against the app.
  Fixes made: lent filter, mark-found, null/negative-cost guards, icon.
- **Pass 2 — 2026-11-29 (fresh-eyes re-check, same day):** re-ran
  `node --check` + full test suite + HTTP smoke after every fix — all
  green. Re-verified prize figures ($100,000+ USD pool; 1st $30,000 USD;
  2nd $20,000 USD; 3rd $10,000 USD; Best Frankenstein $5,000 USD),
  deadline (Dec 5, 2026, 06:00 Beijing = Dec 4, 14:00 Pacific), team max
  3, category Frankenstein, `/.kiro` at root and NOT in `.gitignore`,
  MIT LICENSE present. No dead links found in README/docs (all links are
  `kiroween.devpost.com` or relative). **Not yet done in a real browser:**
  no live-browser cold-start render was possible from this workspace —
  after deploying, dad must open the live URL in a fresh browser and
  confirm 12 seed books load, add / lend / return works, and data
  survives reload (see `docs/SUBMISSION_CHECKLIST.md`).
