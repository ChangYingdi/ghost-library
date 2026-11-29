/* Ghost Library — The Lending Crypt.
   Vanilla JS, no dependencies, no server, no API key.
   State machine: AVAILABLE -> LENT -> RETURNED (AVAILABLE) / LOST.
   Storage: localStorage, key "ghost-library-v1". */
'use strict';

var STORAGE_KEY = 'ghost-library-v1';
var LOAN_DAYS = [7, 14, 21];

/* ---------- pure helpers (testable without the DOM) ---------- */
function addDays(date, days) {
  var d = new Date(date.getTime());
  d.setDate(d.getDate() + days);
  return d;
}
function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
function daysUntilDue(dueIso, today) {
  if (!dueIso) return null;
  var due = startOfDay(new Date(dueIso));
  var now = startOfDay(today || new Date());
  return Math.round((due.getTime() - now.getTime()) / 86400000);
}
function isOverdue(book, today) {
  return book.status === 'lent' && daysUntilDue(book.dueDate, today) < 0;
}
function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}
function fmtMoney(n) {
  return '$' + (Number(n) || 0).toFixed(2).replace(/\.00$/, '');
}
function uid() {
  return 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* ---------- seed data ---------- */
var SEED_BOOKS = [
  { author: 'Jane Austen', costUsd: 12, isbn: '9780141439518', shelf: 'A', title: 'Pride and Prejudice' },
  { author: 'Mary Shelley', costUsd: 10, isbn: '9780141439471', shelf: 'A', title: 'Frankenstein' },
  { author: 'Bram Stoker', costUsd: 11, isbn: '9780141439846', shelf: 'A', title: 'Dracula' },
  { author: 'Arthur Conan Doyle', costUsd: 9, isbn: '9780141439822', shelf: 'B', title: 'The Adventures of Sherlock Holmes' },
  { author: 'Lewis Carroll', costUsd: 8, isbn: '9780141439761', shelf: 'B', title: "Alice's Adventures in Wonderland" },
  { author: 'H. G. Wells', costUsd: 9, isbn: '9780141439976', shelf: 'C', title: 'The Time Machine' },
  { author: 'Oscar Wilde', costUsd: 10, isbn: '9780141439570', shelf: 'C', title: 'The Picture of Dorian Gray' },
  { author: 'Charlotte Bronte', costUsd: 12, isbn: '9780141441146', shelf: 'D', title: 'Jane Eyre' },
  { author: 'Emily Bronte', costUsd: 11, isbn: '9780141439556', shelf: 'D', title: 'Wuthering Heights' },
  { author: 'Robert Louis Stevenson', costUsd: 8, isbn: '9780141439730', shelf: 'E', title: 'The Strange Case of Dr Jekyll and Mr Hyde' },
  { author: 'Herman Melville', costUsd: 14, isbn: '9780142437247', shelf: 'E', title: 'Moby-Dick' },
  { author: 'Louisa May Alcott', costUsd: 10, isbn: '9780141439662', shelf: 'F', title: 'Little Women' }
];

function seedState() {
  return {
    books: SEED_BOOKS.map(function (b) {
      return { id: uid(), title: b.title, author: b.author, shelf: b.shelf, isbn: b.isbn, costUsd: b.costUsd, status: 'available', borrower: '', dueDate: '', lentDate: '' };
    }),
    history: [{ text: 'Ghost Library opened. 12 public-domain seed books shelved.', at: new Date().toISOString() }]
  };
}

/* ---------- storage ---------- */
function loadState() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    var parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.books)) return seedState();
    parsed.history = Array.isArray(parsed.history) ? parsed.history : [];
    return parsed;
  } catch (e) {
    return seedState();
  }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage full / private mode: app still works in memory */ }
}

var state = loadState();
var currentFilter = 'all';
var currentQuery = '';
var lendHintId = null; // book id whose card shows the "borrower name first" hint

/* ---------- actions ---------- */
function addBook(title, author, shelf, isbn, costUsd) {
  var book = { id: uid(), title: String(title == null ? '' : title).trim(), author: String(author == null ? '' : author).trim(), shelf: shelf, isbn: (isbn || '').trim(), costUsd: Math.max(0, Number(costUsd) || 0), status: 'available', borrower: '', dueDate: '', lentDate: '' };
  if (!book.title || !book.author) return null;
  state.books.unshift(book);
  logHistory('Shelved "' + book.title + '" by ' + book.author + ' (Shelf ' + book.shelf + ').');
  saveState();
  return book;
}
function lendBook(id, borrower, days, today) {
  var book = state.books.find(function (b) { return b.id === id; });
  if (!book || book.status !== 'available' || !String(borrower == null ? '' : borrower).trim()) return null;
  var now = today || new Date();
  book.status = 'lent';
  book.borrower = String(borrower).trim();
  book.lentDate = now.toISOString();
  book.dueDate = addDays(now, days).toISOString();
  logHistory('Lent "' + book.title + '" to ' + book.borrower + ' — due ' + fmtDate(book.dueDate) + ' (' + days + ' days).');
  saveState();
  return book;
}
function returnBook(id) {
  var book = state.books.find(function (b) { return b.id === id; });
  if (!book || book.status !== 'lent') return null;
  logHistory('Returned "' + book.title + '" from ' + book.borrower + '.');
  book.status = 'available'; book.borrower = ''; book.dueDate = ''; book.lentDate = '';
  saveState();
  return book;
}
function markLost(id) {
  var book = state.books.find(function (b) { return b.id === id; });
  if (!book || book.status === 'lost') return null;
  logHistory('Marked "' + book.title + '" LOST' + (book.borrower ? ' (last with ' + book.borrower + ')' : '') + ' — replacement cost ' + fmtMoney(book.costUsd) + ' USD.');
  book.status = 'lost';
  saveState();
  return book;
}
function markFound(id) {
  // A lost book that turns up again goes back on the shelf as AVAILABLE.
  var book = state.books.find(function (b) { return b.id === id; });
  if (!book || book.status !== 'lost') return null;
  logHistory('Found "' + book.title + '" — back on the shelf as AVAILABLE.');
  book.status = 'available'; book.borrower = ''; book.dueDate = ''; book.lentDate = '';
  saveState();
  return book;
}
function logHistory(text) {
  state.history.unshift({ text: text, at: new Date().toISOString() });
  state.history = state.history.slice(0, 100);
}

/* ---------- rendering ---------- */
function $(id) { return document.getElementById(id); }
function statusLabel(book) {
  if (book.status === 'lost') return { cls: 'lost', text: 'LOST' };
  if (isOverdue(book)) return { cls: 'overdue', text: 'OVERDUE' };
  if (book.status === 'lent') return { cls: 'lent', text: 'OUT ON LOAN' };
  return { cls: 'available', text: 'AVAILABLE' };
}
function filteredBooks() {
  var q = currentQuery.trim().toLowerCase();
  return state.books.filter(function (b) {
    // "Out on loan" includes overdue books (they are still lent);
    // "Overdue" is the subset that is past its due date.
    if (currentFilter === 'overdue') { if (!isOverdue(b)) return false; }
    else if (currentFilter !== 'all' && b.status !== currentFilter) return false;
    if (!q) return true;
    return [b.title, b.author, b.borrower, b.shelf, b.isbn].join(' ').toLowerCase().indexOf(q) !== -1;
  });
}
function render() {
  var total = state.books.length;
  var available = state.books.filter(function (b) { return b.status === 'available'; }).length;
  var lent = state.books.filter(function (b) { return b.status === 'lent'; }).length;
  var overdue = state.books.filter(function (b) { return isOverdue(b); }).length;
  var value = state.books.reduce(function (s, b) { return s + (Number(b.costUsd) || 0); }, 0);
  $('stat-total').textContent = total;
  $('stat-available').textContent = available;
  $('stat-lent').textContent = lent;
  $('stat-overdue').textContent = overdue;
  $('stat-value').textContent = fmtMoney(value);

  var list = filteredBooks();
  $('list-msg').textContent = list.length + ' book(s) shown of ' + total + '.';
  $('book-list').innerHTML = list.map(function (b) {
    var st = statusLabel(b);
    var due = '';
    if (b.status === 'lent') {
      var d = daysUntilDue(b.dueDate);
      due = '<p>With <strong>' + esc(b.borrower) + '</strong> · due ' + esc(fmtDate(b.dueDate)) +
        (d < 0 ? ' · <strong>' + (-d) + ' day(s) overdue</strong>' : ' · ' + d + ' day(s) left') + '</p>';
    }
    var actions = '';
    if (b.status === 'available') {
      actions = '<div class="row"><input data-borrower="' + b.id + '" placeholder="Borrower name" maxlength="60" aria-label="Borrower name">' +
        '<select data-days="' + b.id + '" aria-label="Loan length in days">' +
        LOAN_DAYS.map(function (n) { return '<option value="' + n + '"' + (n === 14 ? ' selected' : '') + '>' + n + ' days</option>'; }).join('') +
        '</select><button data-lend="' + b.id + '">Lend it</button></div>' +
        (lendHintId === b.id ? '<p class="fineprint" data-lend-hint="' + b.id + '" role="alert">Please enter a borrower name first.</p>' : '');
    } else if (b.status === 'lent') {
      actions = '<div class="row"><button data-return="' + b.id + '">Mark returned</button>' +
        '<button data-lost="' + b.id + '" class="danger">Mark lost</button></div>';
    } else if (b.status === 'lost') {
      actions = '<p>Replacement cost: ' + esc(fmtMoney(b.costUsd)) + ' USD.</p>' +
        '<div class="row"><button data-found="' + b.id + '">Found it — back on shelf</button></div>';
    }
    return '<article class="card"><h3>' + esc(b.title) + '</h3>' +
      '<p>' + esc(b.author) + ' · Shelf ' + esc(b.shelf) + (b.isbn ? ' · ISBN ' + esc(b.isbn) : '') + '</p>' +
      '<span class="stamp ' + st.cls + '">' + st.text + '</span>' + due + actions + '</article>';
  }).join('') || '<p>No books match this filter yet.</p>';

  $('history').innerHTML = state.history.map(function (h) {
    return '<li>' + esc(h.text) + ' <span>(' + esc(fmtDate(h.at)) + ')</span></li>';
  }).join('') || '<li>No loans yet.</li>';

  var out = state.books.filter(function (b) { return b.status === 'lent'; });
  $('slip-body').innerHTML = out.length ? '<ol>' + out.map(function (b) {
    return '<li><strong>' + esc(b.title) + '</strong> — ' + esc(b.borrower) + ', due ' + esc(fmtDate(b.dueDate)) + '</li>';
  }).join('') + '</ol>' : '<p>Nothing out on loan right now.</p>';
}

/* ---------- wiring (browser only; skipped under Node test harness) ---------- */
if (typeof document !== 'undefined') {
document.addEventListener('DOMContentLoaded', function () {
  render();

  $('add-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var book = addBook($('f-title').value, $('f-author').value, $('f-shelf').value, $('f-isbn').value, Number($('f-cost').value) || 0);
    $('add-msg').textContent = book ? 'Added "' + book.title + '" to Shelf ' + book.shelf + '.' : 'Title and author are required.';
    if (book) e.target.reset();
    render();
  });

  $('q').addEventListener('input', function (e) { currentQuery = e.target.value; render(); });

  document.querySelectorAll('.filters button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filters button').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      render();
    });
  });

  $('book-list').addEventListener('click', function (e) {
    var lendId = e.target.getAttribute('data-lend');
    var retId = e.target.getAttribute('data-return');
    var lostId = e.target.getAttribute('data-lost');
    var foundId = e.target.getAttribute('data-found');
    if (lendId) {
      var nameInput = document.querySelector('[data-borrower="' + lendId + '"]');
      var daysSel = document.querySelector('[data-days="' + lendId + '"]');
      var borrower = nameInput ? nameInput.value : '';
      if (!borrower.trim()) {
        lendHintId = lendId; // the render() below shows the hint inside this card
      } else {
        lendBook(lendId, borrower, daysSel ? Number(daysSel.value) : 14);
        if (lendHintId === lendId) lendHintId = null;
      }
    }
    if (retId) returnBook(retId);
    if (lostId && confirm('Mark this book LOST? Its replacement cost stays on the record.')) markLost(lostId);
    if (foundId) markFound(foundId);
    render();
  });

  // Typing a borrower name clears that card's hint right away.
  // No render() here: rebuilding the list would lose the text being typed.
  $('book-list').addEventListener('input', function (e) {
    var bid = e.target.getAttribute('data-borrower');
    if (bid && bid === lendHintId) {
      lendHintId = null;
      var hint = document.querySelector('[data-lend-hint="' + bid + '"]');
      if (hint) hint.remove();
    }
  });

  $('btn-export').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ghost-library-export.json';
    a.click();
    URL.revokeObjectURL(a.href);
    $('io-msg').textContent = 'Exported ' + state.books.length + ' book(s) as JSON.';
  });
  $('btn-import').addEventListener('click', function () { $('import-file').click(); });
  $('import-file').addEventListener('change', function (e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        if (!parsed || !Array.isArray(parsed.books)) throw new Error('bad file');
        state = parsed;
        state.history = Array.isArray(state.history) ? state.history : [];
        saveState(); render();
        $('io-msg').textContent = 'Imported ' + state.books.length + ' book(s).';
      } catch (err) {
        $('io-msg').textContent = 'Import failed: that file is not a Ghost Library export.';
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
  $('btn-print').addEventListener('click', function () { window.print(); });
  $('btn-reset').addEventListener('click', function () {
    if (!confirm('Reset to the 12 seed books? Your current books and history will be replaced.')) return;
    state = seedState();
    saveState(); render();
    $('io-msg').textContent = 'Reset to the 12 seed books.';
  });
});

/* Offline shell: register the service worker on http/https only.
   Failure is silent — the app works without it, just less offline-sturdy. */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline is a bonus, not a requirement */ });
  });
}
} // end: browser-only wiring

/* Export pure helpers for the test harness in docs/ (Node only). */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { addDays: addDays, daysUntilDue: daysUntilDue, isOverdue: isOverdue, fmtMoney: fmtMoney, addBook: addBook, lendBook: lendBook, returnBook: returnBook, markLost: markLost, markFound: markFound, seedState: seedState, filteredBooks: filteredBooks, getState: function () { return state; }, resetState: function () { state = seedState(); saveState(); return state; }, setFilter: function (f) { currentFilter = f; }, setQuery: function (q) { currentQuery = q; } };
}
