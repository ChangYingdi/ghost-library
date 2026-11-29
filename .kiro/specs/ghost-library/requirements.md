# Ghost Library — requirements (Kiro spec)

## Problem
Families, teachers, and small clubs lend physical books and lose track of them.
The question is always the same: who has my book, and when is it coming back?
Existing tools are either a plain list (no lending state), a spreadsheet (no
due-date math), or a cloud account (overkill, and the data leaves home).

## Users
- A family with one shared bookshelf.
- A teacher with a classroom library.
- A small club / dorm with books that circulate.

## Functional requirements
1. Add a book: title (required), author (required), shelf A–F, optional ISBN,
   optional replacement cost in USD.
2. Seed data: 12 public-domain books load on first run, so judges can try the
   app in under a minute with no setup.
3. Lending state machine: AVAILABLE → LENT → AVAILABLE (returned) / LOST.
   A book can only be lent when AVAILABLE; a borrower name is required.
   A LOST book that turns up again goes back to AVAILABLE ("Found it").
4. Due dates: loan lengths 7 / 14 / 21 days; due date = lent date + loan length.
   Overdue = LENT and due date is before today. Show days overdue.
5. Search and filter: by title / author / borrower / shelf / ISBN; filters
   All / Available / Out on loan / Overdue / Lost.
6. Loan history: newest first, capped at 100 entries, stored locally.
7. Stats: total books, available, out on loan, overdue, total replacement
   value in USD.
8. Export / import JSON (the whole backup system); reset to the 12 seed books.
9. Print a due-date slip listing books currently out on loan (print CSS only).
10. Offline, no account, no server, no API key. All data in localStorage
    under `ghost-library-v1`.

## Non-functional requirements
- Zero dependencies, zero build step. Open `index.html` or serve statically.
- Readable first: large type, clear status stamps (text, not emoji icons).
- Deterministic: no AI summary, no invented data. A due date is arithmetic,
  not a guess. Never invent a feed URL, a borrower, or a book.
- Accessibility: labels on every input, status conveyed by text as well as colour.
