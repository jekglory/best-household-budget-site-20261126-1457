// HomeLedger app: hash router, shared state, and every control on the site.
// State starts from data.js and lives in memory; a copy is kept in
// localStorage so a refresh keeps added transactions and goal top-ups.

import { CATEGORIES, TRANSACTIONS, BILLS, GOALS, money } from './data.js';
import { VIEWS, NAV } from './views.js';

const STORE_KEY = 'homeledger-state-v1';

function defaultState() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    budgets: CATEGORIES.map((c) => ({ ...c })),
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
    filterCat: '',
    filterText: '',
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const saved = JSON.parse(raw);
    const base = defaultState();
    if (Array.isArray(saved.transactions)) base.transactions = saved.transactions;
    if (Array.isArray(saved.budgets)) base.budgets = saved.budgets;
    if (Array.isArray(saved.bills)) base.bills = saved.bills;
    if (Array.isArray(saved.goals)) base.goals = saved.goals;
    return base;
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      transactions: state.transactions,
      budgets: state.budgets,
      bills: state.bills,
      goals: state.goals,
    }));
  } catch {
    // Private mode or no storage: the site still works for this visit.
  }
}

const state = loadState();
const app = document.getElementById('app');
const navEl = document.getElementById('nav');

function route() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  const view = VIEWS[path] || VIEWS['/'];
  const current = VIEWS[path] ? path : '/';
  navEl.innerHTML = NAV.map(([p, label]) =>
    `<a href="#${p}"${p === current ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  app.innerHTML = view(state);
  wirePage(current);
  window.scrollTo(0, 0);
}

function rerender() {
  saveState();
  route();
}

// ---- per-page controls -----------------------------------------------------

function wirePage(path) {
  if (path === '/budget') {
    app.querySelectorAll('[data-budget]').forEach((input) => {
      input.addEventListener('change', () => {
        const cat = state.budgets.find((c) => c.id === input.dataset.budget);
        const v = Math.max(0, Number(input.value) || 0);
        if (cat) cat.budget = v;
        rerender();
      });
    });
  }

  if (path === '/transactions') {
    const cat = document.getElementById('f-cat');
    const text = document.getElementById('f-text');
    cat.addEventListener('change', () => { state.filterCat = cat.value; rerender(); });
    text.addEventListener('input', () => {
      state.filterText = text.value;
      const q = text.value.toLowerCase();
      const list = [...state.transactions]
        .filter((t) => (!state.filterCat || t.category === state.filterCat) && (!q || t.merchant.toLowerCase().includes(q)))
        .sort((a, b) => (a.date < b.date ? 1 : -1));
      const sum = list.reduce((s, t) => s + t.amount, 0);
      const body = app.querySelector('table.tx tbody');
      const count = app.querySelector('.count');
      const catName = (id) => (CATEGORIES.find((c) => c.id === id) || { name: id }).name;
      body.innerHTML = list.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${t.merchant.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</td><td>${catName(t.category)}</td><td class="num">${money(t.amount)}</td></tr>`).join('')
        || '<tr><td colspan="4">Nothing matches — clear the filters.</td></tr>';
      count.textContent = `${list.length} shown · ${money(sum)}`;
    });
    const form = document.getElementById('add-tx');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const amount = Number(fd.get('amount'));
      if (!amount || amount <= 0) return;
      state.transactions.push({
        date: String(fd.get('date') || '2026-11-26'),
        merchant: String(fd.get('merchant') || '').trim(),
        category: String(fd.get('category')),
        amount: Math.round(amount * 100) / 100,
      });
      document.getElementById('add-msg').textContent = 'Added — the list above and every total on the site now include it.';
      rerender();
    });
  }

  if (path === '/bills') {
    app.querySelectorAll('[data-bill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bill = state.bills[Number(btn.dataset.bill)];
        if (bill) bill.paid = !bill.paid;
        rerender();
      });
    });
  }

  if (path === '/goals') {
    app.querySelectorAll('[data-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const goal = state.goals[Number(btn.dataset.goal)];
        if (goal) goal.saved = Math.min(goal.target, goal.saved + Number(btn.dataset.add));
        rerender();
      });
    });
  }

  if (path === '/calculator') {
    const pay = document.getElementById('pay');
    const updateSplit = () => {
      const p = Math.max(0, Number(pay.value) || 0);
      document.getElementById('out-needs').textContent = money(p * 0.5);
      document.getElementById('out-wants').textContent = money(p * 0.3);
      document.getElementById('out-save').textContent = money(p * 0.2);
    };
    pay.addEventListener('input', updateSplit);
    const amount = document.getElementById('goal-amount');
    const saved = document.getElementById('goal-saved');
    const monthly = document.getElementById('goal-monthly');
    const updateGoal = () => {
      const target = Math.max(0, Number(amount.value) || 0);
      const have = Math.max(0, Number(saved.value) || 0);
      const per = Math.max(1, Number(monthly.value) || 1);
      const left = Math.max(0, target - have);
      const months = Math.ceil(left / per);
      const when = new Date(2026, 10 + months, 26);
      const label = when.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      document.getElementById('out-goal').textContent =
        left === 0 ? 'Goal reached — nothing left to save.' : `${months} month${months === 1 ? '' : 's'} — around ${label}`;
    };
    [amount, saved, monthly].forEach((el) => el.addEventListener('input', updateGoal));
    updateSplit();
    updateGoal();
  }
}

window.addEventListener('hashchange', route);
route();
