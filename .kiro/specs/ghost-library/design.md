# Ghost Library — design (Kiro spec)

## Architecture
Single-page static app. No framework, no bundler, no backend.

```
index.html   structure + forms (add / search / filters / history / export)
styles.css   card-catalogue theme + print styles for the due-date slip
app.js       model + state machine + overdue math + storage + rendering
data/seed-books.json   12 public-domain books (title, author, shelf, ISBN, cost USD)
```

## Data model
Book:
- `id` (string, generated), `title`, `author`, `shelf` (A–F),
  `isbn` (optional), `costUsd` (number, 0 if unknown)
- `status`: `available` | `lent` | `lost`
- `borrower` (string, only when lent), `lentDate` (ISO), `dueDate` (ISO)

History entry: `{ text, at }`, newest first, capped at 100.

## State machine
- `available` --lend(borrower, days)--> `lent`
- `lent` --return--> `available` (borrower / dates cleared)
- `lent` --mark lost--> `lost` (replacement cost stays visible)
- `lost` --found--> `available` (borrower / dates cleared, loan logged)

## Overdue math
`daysUntilDue = round((startOfDay(due) - startOfDay(today)) / 86400000)`.
Overdue iff status is `lent` and `daysUntilDue < 0`. All date math is local
calendar days, never raw 24-hour differences across DST boundaries.

## Storage
`localStorage["ghost-library-v1"]` = `{ books, history }`. Corrupt or missing
data falls back to the 12 seed books. Storage failure (private mode, full)
must not crash the app — it keeps working in memory.

## Rendering
One `render()` redraws stats, cards, history, and the print slip from state.
User input is HTML-escaped before insertion. Status is a text stamp
(AVAILABLE / OUT ON LOAN / OVERDUE / LOST), not colour alone.

## Frankenstein stitch (for the judges)
1. Card catalogue (dead paper tech): shelf code, borrower, date-due stamp.
2. Lending ledger (spreadsheet / shop ledger): one book = one lendable asset
   with a loan state machine and a replacement cost in USD.
3. Due-date calendar + printer: due dates, overdue math, printable slip.
One object is all three at once — that is the chimera.
