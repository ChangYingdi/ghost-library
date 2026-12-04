# How Kiro was used

(English write-up for the Devpost submission. Chinese对照 follows each paragraph.)

## Spec-first development
EN: We wrote the spec before the code. `.kiro/specs/ghost-library/` holds
`requirements.md` (what the app must do), `design.md` (data model, state
machine, overdue math), and `tasks.md` (the build task list; the 5-day plan
itself is docs/TEAM_PLAN.md). Every feature in the
app traces back to a numbered requirement.
ZH: 我们先写规范、再写代码。`.kiro/specs/ghost-library/` 里有 `requirements.md`（应用必须做什么）、`design.md`（数据模型、状态机、逾期计算）和 `tasks.md`（5 天计划）。应用里的每个功能都能对应到一条编号需求。

## Steering
EN: `.kiro/steering/` holds three docs that kept every change aligned:
`product.md` (one core loop: add → lend → return; no account, no AI summary),
`tech.md` (vanilla JS, zero dependencies, calendar-day date math, USD only),
and `structure.md` (three app files, `.kiro` at the root, never ignored).
ZH: `.kiro/steering/` 里有三份文档，让每次改动都不跑偏：`product.md`（只有一个核心循环：加书→借书→还书；不要账号、不要 AI 摘要）、`tech.md`（原生 JS、零依赖、按日历日算日期、只用 USD）、`structure.md`（应用只有三个文件，`.kiro` 在根目录、永不忽略）。

## Hooks
EN: `.kiro/hooks/on-save-typecheck.json` runs `node --check app.js` on save,
so a broken edit never reaches the demo. The pure helpers (addDays,
daysUntilDue, isOverdue, fmtMoney) are exported for a Node test harness and
were verified: due date +14 days = Dec 13, 2026; overdue = −9 days;
isOverdue true for a lent, past-due book and false for an available book.
ZH: `.kiro/hooks/on-save-typecheck.json` 在保存时跑 `node --check app.js`，坏掉的改动到不了演示。纯函数（addDays、daysUntilDue、isOverdue、fmtMoney）导出来给 Node 测试用，已经验证过：到期日 +14 天是 2026 年 12 月 13 日；逾期是 −9 天；已借出且过期的书 isOverdue 为真，可借的书为假。

## What Kiro did not do
EN: Kiro did not invent data. Seed books are real public-domain titles;
replacement costs are labelled example values in USD. No borrower, book, or
URL was invented. Kiro also did not submit anything: the GitHub push, the
deployment, the YouTube upload, and the Devpost form are human steps.
ZH: Kiro 没有编造数据。种子书是真实的公版书名；重置费用标明了是 USD 示例值。没有编造过借书人、书名或链接。Kiro 也没有替我们提交：推 GitHub、部署、上传 YouTube、填 Devpost 表单都是人工步骤。

## Region note
EN: China is not on the Kiroween exclusion list. Some Kiro features / models
may still be region-limited; we verified the rules on the official page and
did not rely on any feature we could not confirm. If a feature was blocked,
it is noted here rather than claimed.
ZH: 中国大陆不在 Kiroween 的排除名单上。Kiro 的部分功能/模型仍可能有地区限制；我们在官方规则页上核对过，没有依赖任何无法确认的功能。如果有功能被限制，这里会写明，而不是假装用过。
