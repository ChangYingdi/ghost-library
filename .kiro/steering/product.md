# Product steering

Ghost Library is a tool, not a demo of a chatbot. Every feature must answer:
"does this help someone get a lent book back?"

- One core loop only: add → lend → return. Everything else serves that loop.
- No account, no server, no AI summary. If a feature needs an API key, cut it.
- Never invent data: no invented borrowers, books, or feed URLs. Seed books
  are real public-domain titles; replacement costs are labelled example values.
- The haunted theme serves readability: dark green, amber stamps, large type.
  If a spooky effect hurts legibility, the effect goes.
- A judge must be able to try the app in under a minute, with no setup and
  no explanation from us. Seed data exists for exactly that reason.
