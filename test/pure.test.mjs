/* Ghost Library — Node test harness for the pure helpers + state machine.
   Run: node test/pure.test.mjs   (exit 0 = all pass, exit 1 = failure)
   No dependencies, no DOM, no network. localStorage is absent under Node,
   so loadState()/saveState() fall back to in-memory seed state by design. */
'use strict';

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import m from '../app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const NOV29 = new Date(2026, 10, 29); // Nov 29, 2026 (local calendar day)
let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log('ok - ' + name);
}

// --- date math (the demo's numbers: lend Nov 29 for 14 days -> due Dec 13) ---
check('addDays: Nov 29 + 14 days = Dec 13, 2026', () => {
  const d = m.addDays(NOV29, 14);
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 11);
  assert.equal(d.getDate(), 13);
});
check('addDays: Nov 29 + 7 / +21 days', () => {
  assert.equal(m.addDays(NOV29, 7).getDate(), 6); // Dec 6
  assert.equal(m.addDays(NOV29, 21).getDate(), 20); // Dec 20
});
check('daysUntilDue: due Dec 13 vs Nov 29 = 14; same day = 0; past due = -9', () => {
  assert.equal(m.daysUntilDue('2026-12-13T00:00:00.000Z', NOV29), 14);
  assert.equal(m.daysUntilDue('2026-11-29T00:00:00.000Z', NOV29), 0);
  assert.equal(m.daysUntilDue('2026-11-20T00:00:00.000Z', NOV29), -9);
  assert.equal(m.daysUntilDue('', NOV29), null);
  assert.equal(m.daysUntilDue(null, NOV29), null);
});
check('isOverdue: lent+past due = true; lent+future = false; available/lost = false', () => {
  assert.equal(m.isOverdue({ status: 'lent', dueDate: '2026-11-20T00:00:00.000Z' }, NOV29), true);
  assert.equal(m.isOverdue({ status: 'lent', dueDate: '2026-12-13T00:00:00.000Z' }, NOV29), false);
  assert.equal(m.isOverdue({ status: 'available', dueDate: '' }, NOV29), false);
  assert.equal(m.isOverdue({ status: 'lost', dueDate: '2026-11-20T00:00:00.000Z' }, NOV29), false);
});

// --- money (USD only) ---
check('fmtMoney: 12 -> $12; 12.5 -> $12.50; 0/undefined -> $0', () => {
  assert.equal(m.fmtMoney(12), '$12');
  assert.equal(m.fmtMoney(12.5), '$12.50');
  assert.equal(m.fmtMoney(0), '$0');
  assert.equal(m.fmtMoney(undefined), '$0');
});

// --- seed data: 12 books, all available, matches data/seed-books.json ---
check('seedState: 12 books, all available, unique ids, matches seed-books.json', () => {
  const s = m.seedState();
  assert.equal(s.books.length, 12);
  assert.ok(s.books.every((b) => b.status === 'available'));
  assert.equal(new Set(s.books.map((b) => b.id)).size, 12);
  const file = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'seed-books.json'), 'utf8'));
  assert.equal(file.length, 12);
  assert.deepEqual(s.books.map((b) => b.title).sort(), file.map((b) => b.title).sort());
  assert.deepEqual(s.books.map((b) => b.author).sort(), file.map((b) => b.author).sort());
});

// --- state machine (fresh state per group) ---
check('addBook: adds to front, trims, clamps negative cost to 0; empty title/author -> null', () => {
  m.resetState();
  const before = m.getState().books.length;
  const b = m.addBook('  Dune  ', ' Frank Herbert ', 'B', '9780441172719', 15);
  assert.ok(b);
  assert.equal(b.title, 'Dune');
  assert.equal(m.getState().books.length, before + 1);
  assert.equal(m.getState().books[0].id, b.id);
  assert.equal(m.addBook('Bad', 'Author', 'A', '', -5).costUsd, 0);
  assert.equal(m.addBook('', 'Author', 'A', '', 0), null);
  assert.equal(m.addBook('Title', '', 'A', '', 0), null);
  assert.equal(m.addBook(null, 'Author', 'A', '', 0), null);
});

check('lendBook: available -> lent, borrower trimmed, due = lent + days; guards hold', () => {
  m.resetState();
  const book = m.getState().books[0];
  const lent = m.lendBook(book.id, '  Ana  ', 14, NOV29);
  assert.ok(lent);
  assert.equal(lent.status, 'lent');
  assert.equal(lent.borrower, 'Ana');
  assert.equal(m.daysUntilDue(lent.dueDate, NOV29), 14);
  assert.equal(m.lendBook(book.id, 'Bob', 7, NOV29), null); // already lent
  assert.equal(m.lendBook('no-such-id', 'Bob', 7, NOV29), null);
  const other = m.getState().books[1];
  assert.equal(m.lendBook(other.id, '   ', 7, NOV29), null); // borrower required
  assert.equal(m.lendBook(other.id, null, 7, NOV29), null);
});

check('returnBook: lent -> available, borrower/dates cleared; available -> null', () => {
  m.resetState();
  const book = m.getState().books[0];
  m.lendBook(book.id, 'Ana', 7, NOV29);
  const back = m.returnBook(book.id);
  assert.ok(back);
  assert.equal(back.status, 'available');
  assert.equal(back.borrower, '');
  assert.equal(back.dueDate, '');
  assert.equal(back.lentDate, '');
  assert.equal(m.returnBook(book.id), null);
});

check('markLost + markFound: lent -> lost (cost kept) -> available; guards hold', () => {
  m.resetState();
  const book = m.getState().books[0];
  const lost = m.markLost(book.id); // lost from the shelf is allowed
  assert.ok(lost);
  assert.equal(lost.status, 'lost');
  assert.equal(lost.costUsd, 12);
  assert.equal(m.markLost(book.id), null); // already lost
  assert.equal(m.markFound('no-such-id'), null);
  const found = m.markFound(book.id);
  assert.ok(found);
  assert.equal(found.status, 'available');
  assert.equal(found.borrower, '');
  assert.equal(m.markFound(book.id), null); // not lost any more
});

check('history: newest first, capped at 100 entries', () => {
  m.resetState();
  for (let i = 0; i < 105; i += 1) m.addBook('Book ' + i, 'Author', 'A', '', 1);
  const h = m.getState().history;
  assert.ok(h.length <= 100);
  assert.equal(h.length, 100);
  assert.ok(h[0].text.indexOf('Book 104') !== -1);
});

check('export/import round-trip: state JSON survives stringify -> parse with books + history intact', () => {
  m.resetState();
  m.lendBook(m.getState().books[0].id, 'Ana', 14, NOV29);
  const exported = JSON.stringify(m.getState());
  const imported = JSON.parse(exported); // same validation the import handler does
  assert.ok(imported && Array.isArray(imported.books));
  assert.equal(imported.books.length, 12);
  assert.equal(imported.books[0].status, 'lent');
  assert.equal(imported.books[0].borrower, 'Ana');
  assert.ok(Array.isArray(imported.history) && imported.history.length >= 2);
  assert.deepEqual(imported.books.map((b) => b.title).sort(), m.getState().books.map((b) => b.title).sort());
  assert.equal(JSON.parse('{"books": "nope"}').books instanceof Array, false); // bad file rejected by the Array check
});

check('filters: lent filter includes overdue books; overdue filter is the past-due subset', () => {
  m.resetState();
  const [b1, b2] = m.getState().books;
  m.lendBook(b1.id, 'Ana', 7, NOV29); // due Dec 6, not overdue on Nov 29
  m.lendBook(b2.id, 'Bo', 7, new Date(2026, 10, 10)); // due Nov 17 -> overdue on Nov 29
  m.setQuery('');
  m.setFilter('lent');
  const lentIds = m.filteredBooks().map((b) => b.id);
  assert.ok(lentIds.includes(b1.id), 'lent filter shows current loan');
  assert.ok(lentIds.includes(b2.id), 'lent filter shows overdue loan too');
  m.setFilter('overdue');
  const odIds = m.filteredBooks().map((b) => b.id);
  assert.deepEqual(odIds, [b2.id]);
  m.setFilter('available');
  assert.ok(!m.filteredBooks().map((b) => b.id).includes(b1.id));
  m.setFilter('all');
  m.setQuery('frankenstein');
  assert.equal(m.filteredBooks().length, 1);
  assert.equal(m.filteredBooks()[0].title, 'Frankenstein');
  m.setQuery('');
  m.setFilter('all');
});

console.log('\n' + passed + ' checks passed.');
