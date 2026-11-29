# Ghost Library — The Lending Crypt

> **Kiroween 2026 · Frankenstein category · Built with Kiro**
> Total prize pool: $100,000+ USD · 1st $30,000 USD · 2nd $20,000 USD · 3rd $10,000 USD · Best Frankenstein $5,000 USD
> Submission deadline: **December 5, 2026, 06:00 Beijing time** (December 4, 2026, 2:00 PM Pacific Time)

The card catalogue, back from the dead. Ghost Library stitches three things that
never lived in the same place — a dead library card catalogue, a household lending
ledger, and a due-date calendar — into one offline app that answers a real,
repeated question: **who has my book, and when is it coming back?**

No sign-up. No server. No API key. Your books never leave your browser.

## What it does (the 60-second loop)

1. **Add a book** — title, author, shelf (A–F), optional ISBN and replacement cost in USD.
2. **Lend it** — pick a borrower, pick 7 / 14 / 21 days. The app stamps a due date,
   flips the card to LENT, and starts the overdue clock.
3. **Get it back** — one click returns it to AVAILABLE and logs the loan in history.
   Lost a book? Mark it LOST (replacement cost stays on the record); if it
   turns up, "Found it" puts it back on the shelf.
4. **Catch the ghosts** — overdue books get a red OVERDUE stamp with days overdue.
   Lost books keep their replacement cost in USD, so you know what a loss costs.
5. **Take it with you** — export / import JSON, print a due-date slip. Works offline.

## Why this is Frankenstein, not a notes app

| Body part | Dead / incompatible origin | What it does here |
|---|---|---|
| Card catalogue | Paper Dewey cards, date-due stamps (dead since the 1990s) | Every book is a card: shelf code, borrower, due stamp |
| Lending ledger | A household spreadsheet / shop ledger | One book = one lendable asset with a loan state machine: AVAILABLE → LENT → RETURNED / LOST |
| Due-date calendar | A wall calendar + a printer | Due dates, overdue math, and a printable due-date slip |

The stitch is the point: the same object is a catalogue entry, a loan, and a date
at once. Remove any one part and the question "who has my book?" has no answer.

## Run it

No build step. No dependencies. Any static host works (GitHub Pages, Netlify, or
just open the file).

```bash
# Option 1: open it directly
open index.html

# Option 2: serve it locally
python3 -m http.server 8000
# then open http://localhost:8000
```

Seed data (12 public-domain books) loads on first run. Add, lend, return, and
everything is saved in `localStorage` under the key `ghost-library-v1`.

## Project layout

```
index.html          Working app (single page, no framework)
styles.css          Card-catalogue design, print styles for the due-date slip
app.js              Book model, lending state machine, overdue math, storage
icon.svg            PWA icon, referenced by manifest.json
manifest.json       PWA manifest (standalone, offline-capable)
test/pure.test.mjs  Node test harness — 13 checks, run `node test/pure.test.mjs`
sw.js               Service worker: caches the app shell so the deployed app works offline
data/seed-books.json  12 public-domain seed books
.kiro/              Kiro specs, steering, hooks (required by Kiroween rules)
docs/               Demo script, submission checklist, team plan, Kiro write-up
LICENSE             MIT
```

## How Kiro was used

See [docs/KIRO_USAGE.md](docs/KIRO_USAGE.md). In short: spec-first in
`.kiro/specs/ghost-library/` (`requirements.md` → `design.md` → `tasks.md`),
steering docs in `.kiro/steering/` (product / tech / structure), and a save hook
in `.kiro/hooks/` that runs a syntax check on `app.js`. The `.kiro` directory is
at the repo root and is **not** in `.gitignore`, as the rules require.

## Judging — where this scores

- **Potential impact:** every family, teacher, and small club loses books. A lending
  ledger is a weekly pain, not a demo-only problem.
- **Technological implementation:** a real state machine + date math + offline
  persistence + export/import + print, all client-side, no server to hide behind.
- **Design:** a haunted card catalogue that stays readable — large type, clear
  status stamps, one primary action per card.
- **Innovation:** the Frankenstein stitch above; no chatbot, no RSS reader, no
  AI-summary slop. The matching is deterministic and testable.
- **Presentation:** demo video under 3 minutes, script in `docs/DEMO_SCRIPT.md`.

## Differentiation (checked before building)

Before choosing this direction we checked public Kiroween 2026 work and ruled out
two crowded directions — see [docs/CHECKLIBRARY.md](docs/CHECKLIBRARY.md):

- **RSS readers are taken:** GhostFeed (Resurrection, RSS back from the dead,
  graveyard + digest) and Revenant Reader (Resurrection, RSS + MCP) already do
  "RSS, back from the dead". A third RSS reader would be a duplicate.
- **Pantry / kitchen matching is taken:** Party Cauldron (Kiroween 2026, offline
  kitchen: fridge → expiry → recipe matching → shopping list, 47 recipes) already
  does pantry-to-recipe matching. A pantry app would be a duplicate.
- **Forensic pipelines are taken:** PhantomGlass (Frankenstein, 7-organ forensic
  pipeline) already occupies that corner.

Ghost Library shares no core loop with any of them: catalogue + lending ledger +
due-date calendar, for physical books lent to real people.

## Team (3 people)

- **A — Data & engine:** book model, lending state machine, overdue math, seed data,
  export/import, tests.
- **B — Frontend:** shelf UI, add / lend / return flows, search & filters, design.
- **C — Polish & submission:** print slip, PWA manifest, README, Kiro write-up,
  demo video script, Devpost draft, double review.

See [docs/TEAM_PLAN.md](docs/TEAM_PLAN.md) for the 5-day plan (Nov 29 – Dec 4).

## What the judges still need from us (not done by this skeleton)

- [ ] Push this folder to a **public GitHub repo** (not GitLab / Bitbucket), MIT
  license visible, `/.kiro` at the root.
- [ ] Deploy the working app (GitHub Pages / Netlify) and put the URL in Devpost.
- [ ] Record the **public YouTube demo video, under 3 minutes**, using
      `docs/DEMO_SCRIPT.md`.
- [ ] Enter the submission on Devpost (`https://kiroween.devpost.com/`),
      category **Frankenstein**, before **Dec 5, 2026, 06:00 Beijing time**.
- [ ] Kiro credits: registered participants can request 4,000 free Kiro credits on
      the Devpost Resources tab by **Dec 1, 12:00 PM Pacific Time** — dad must do
      this himself if he wants the credits; it needs his Kiro / AWS account.
- [ ] Region check: China is **not** on the Kiroween exclusion list, but some Kiro
      features / models may be region-limited — verify on the official rules page
      before submitting; if a Kiro feature is blocked, note it in the write-up
      rather than guessing.

## License

MIT — see [LICENSE](LICENSE).
