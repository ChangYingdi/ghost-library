# Structure steering

```
index.html          single page, all sections labelled
styles.css          theme + print styles (slip only when printing)
app.js              model + state machine + math + storage + rendering
data/seed-books.json  12 public-domain seed books
.kiro/specs/        requirements → design → tasks (spec-first)
.kiro/steering/     product / tech / structure (this file)
.kiro/hooks/        save hook: syntax-check app.js
docs/               demo script, submission checklist, team plan, Kiro write-up
```

- Keep the app in three files (index / styles / app). Do not split into a
  framework to look bigger.
- `.kiro` lives at the repo root and is never added to `.gitignore`.
- Docs are in English for the judges; the Chinese对照 lives in README_ZH.md
  and in the demo script (each English line followed by its Chinese line).
