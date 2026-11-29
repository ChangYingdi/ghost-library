# Tech steering

- Vanilla HTML / CSS / JS. Zero dependencies, zero build step.
- No framework, no bundler, no backend, no external API calls at runtime.
- Dates: calendar days via startOfDay, never raw millisecond division across
  DST. Due date = lent date + loan days (7 / 14 / 21).
- Money: USD only, formatted with fmtMoney. Never show a bare coin count.
- Storage: localStorage key `ghost-library-v1`. Corrupt data → seed fallback.
  Storage failure must not crash the app.
- Security: escape all user input before inserting into the DOM.
- Testing: pure helpers (addDays, daysUntilDue, isOverdue, fmtMoney) must be
  runnable under Node (`node --check app.js` + the harness in docs).
