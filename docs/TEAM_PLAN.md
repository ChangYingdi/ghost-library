# Team plan — 3 people, 5 days (Nov 29 – Dec 4, 2026)

Deadline: Dec 5, 2026, 06:00 Beijing time. Judging Dec 16 – Jan 29, 2027.
Winners announced about Feb 3, 2027. Prize pool $100,000+ USD.

## Division of labour

### Teammate A — Data & engine
- Book model, lending state machine, overdue math, seed data (12 books).
- localStorage load / save + corrupt-data fallback.
- Export / import JSON round-trip; Node test harness for pure helpers.
- Owns `app.js` core + `data/seed-books.json`.

### Teammate B — Frontend
- Shelf UI: cards, status stamps, search, filters (All / Available / Lent /
  Overdue / Lost).
- Add / lend / return / mark-lost flows; borrower-name validation.
- Design: card-catalogue theme, readable at 16px, mobile at 720px.
- Owns `index.html` + `styles.css`.

### Teammate C — Polish & submission
- Print due-date slip, PWA manifest, offline check.
- README, Kiro write-up, demo video script + recording, Devpost draft.
- Double review (two passes, see below). Owns `docs/` + submission.

## Day-by-day
- **Nov 29 (today):** skeleton done — this workspace. Category: Frankenstein.
  Product: Ghost Library. Checklibrary done (see docs/CHECKLIBRARY.md).
- **Nov 30:** A finishes the engine + tests. B starts the shelf UI.
  C starts the submission checklist. Kiro credits request deadline is
  Dec 1, 12:00 PM Pacific — dad must do this himself.
- **Dec 1:** B finishes frontend. A + B integrate; first end-to-end run:
  add → lend → overdue → return → export.
- **Dec 2:** C polishes (print slip, manifest, offline check), records a
  rehearsal video. Review pass 1 against `.kiro/specs/.../requirements.md`.
- **Dec 3:** push to public GitHub, deploy, test the live URL cold.
  Record the final demo video (< 3 min). Save a Devpost draft early.
- **Dec 4:** review pass 2 (fresh eyes — one person reviews a part they did
  not build). Fix, re-test, submit before 06:00 Beijing on Dec 5. Then
  re-check the Devpost status page.

## Double review (复检两遍)
- Pass 1 (Dec 2): every requirement ticked against the running app; every
  link clicked; every date and prize figure re-checked against Devpost.
- Pass 2 (Dec 4): a different teammate re-checks; dead links, wrong dates,
  missing /.kiro, untested flows. Any fault found → fix, re-verify, then report.

## What dad still has to do (cannot be delegated)
- GitHub repo creation + push (his account), deploy (his account).
- Devpost account, team of 3, submission form, YouTube upload.
- Kiro account / credits request (by Dec 1, 12:00 PM Pacific).
- Region check for Kiro features (see submission checklist).
- If we win: payout details — only receive, never sign, confirm with dad first.
