# Demo video script — Ghost Library (under 3 minutes)

Target: 2 minutes 30 seconds. Record the screen, speak the English lines.
Each English line is followed by its Chinese对照. No copyrighted music.
Show the live app, not slides. One continuous take per section is fine.

## 0:00–0:15 — The problem
EN: "Every family loses books. You lend one to a friend, and three months later nobody remembers who has it."
ZH: “每个家庭都会弄丢书。你借给朋友一本，三个月后谁都不记得书在谁手里了。”
EN: "Ghost Library is a card catalogue, back from the dead — for lending books and getting them back."
ZH: “Ghost Library 就是复活的图书卡片目录——用来借书、还书，把书要回来。”

## 0:15–0:50 — Add and lend (live)
EN: "Twelve public-domain books are already on the shelf. I add one more — Frankenstein, by Mary Shelley, Shelf A."
ZH: “书架上已经有 12 本公版书。我再加一本——玛丽·雪莱的《弗兰肯斯坦》，A 架。”
EN: "Now I lend it to a friend for 14 days. The card flips to OUT ON LOAN, and the due date is stamped 14 days from today."
ZH: “现在我把它借给朋友 14 天。卡片翻成‘已借出’，到期日盖上章，就是从今天起 14 天后。”
[On screen: fill the add form, click Add; type a borrower name, pick 14 days, click Lend it. The on-screen due date depends on the recording day — e.g. recorded Nov 29, it reads December 13. Do not say a fixed date in the voiceover.]

## 0:50–1:20 — The overdue ghost
EN: "Here is the Frankenstein stitch. One book is three things at once: a catalogue card, a loan in a ledger, and a date on a calendar."
ZH: “这就是弗兰肯斯坦式的缝合。一本书同时是三样东西：目录卡、账本里的一笔借出、一张日历上的日期。”
EN: "If the date passes, the card turns red — OVERDUE, nine days late. Nothing here is guessed; a due date is arithmetic."
ZH: “如果过了期，卡片变红——‘逾期 9 天’。这里没有任何东西是猜的，到期日就是算术。”
[On screen: filter to Overdue; point at the red stamp and the days-overdue count.]

## 1:20–1:50 — Return, history, take it with you
EN: "One click returns it. The loan goes into history, and the book is available again."
ZH: “点一下就还回来了。这笔借出进了历史记录，书又可以借了。”
EN: "Everything is saved in your browser — no account, no server. Export it as JSON, or print a due-date slip for the fridge."
ZH: “所有东西都存在你的浏览器里——没有账号、没有服务器。可以导出成 JSON，也可以打印一张到期单贴冰箱上。”
[On screen: click Mark returned; scroll history; click Export JSON; click Print a due-date slip.]

## 1:50–2:30 — Close
EN: "Ghost Library was built spec-first with Kiro: requirements, design, and tasks in .kiro, steering docs, and a save hook that checks the code. The repo, the live app, and this video are linked in the submission."
ZH: “Ghost Library 是用 Kiro 按规范先行的办法做的：需求、设计、任务都在 .kiro 里，还有 steering 文档和保存时检查代码的 hook。仓库、线上应用和这个视频都在提交材料里。”
EN: "Lend a book. Stamp a due date. Get it back."
ZH: “借出一本书。盖上到期日。把它要回来。”

## Staging the overdue shot (do this BEFORE recording)
A fresh seed has NO overdue book — nothing is lent yet, so the Overdue
filter is empty. To film the 0:50–1:20 section, stage one loan by
backdating it in the browser console (the overdue math is real; only
the loan date is staged — this is set-up, not a fake stamp):

```js
const s = JSON.parse(localStorage.getItem('ghost-library-v1'));
const b = s.books.find(x => x.title === 'Dracula');
b.status = 'lent'; b.borrower = 'Mina';
b.lentDate = new Date(Date.now() - 23 * 864e5).toISOString(); // lent 23 days ago
b.dueDate = new Date(Date.now() - 9 * 864e5).toISOString();   // due 9 days ago
localStorage.setItem('ghost-library-v1', JSON.stringify(s));
location.reload();
```

After reload, Dracula shows OVERDUE, 9 days late. Film the section,
then click "Reset to the 12 seed books" so the demo ends clean.

## Recording checklist
- [ ] Overdue shot staged first (see staging section above); reset to the
      12 seed books after filming it.
- [ ] Live app open, seed data loaded (12 books), browser zoom 100%.
- [ ] No personal data on screen: use the seed borrower names, not real friends.
- [ ] No copyrighted music, no third-party logos in frame.
- [ ] Video is public on YouTube, under 3 minutes, link pasted in Devpost.
- [ ] Watch it back once: every click in the script must actually happen on screen.
