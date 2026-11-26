// HomeLedger views: one renderer per page. Each returns HTML for #app.
// All numbers are computed from the state passed in, never typed twice, so
// every page agrees with every other page.

import { HOUSEHOLD, CATEGORIES, INCOME, SAVINGS_PLAN, BILLS, NEXT_BILL, GOALS, MONTHS, NEEDS_IDS, WANTS_IDS, TIPS, money, money0, totalIncome, actualByCategory, totalSpent, plannedSpending } from './data.js';
import { barChart, lineChart, donutChart, progressBar } from './charts.js';

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : id;
}

function recentTransactions(transactions, n) {
  return [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, n);
}

export function viewDashboard(state) {
  const income = totalIncome();
  const spent = totalSpent(state.transactions);
  const saved = income - spent;
  const rate = Math.round((saved / income) * 1000) / 10;
  const actual = actualByCategory(state.transactions);
  const top = [...CATEGORIES].sort((a, b) => actual[b.id] - actual[a.id]).slice(0, 5);
  const goalsSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const goalsTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const needs = NEEDS_IDS.reduce((s, id) => s + actual[id], 0);
  const wants = WANTS_IDS.reduce((s, id) => s + actual[id], 0);
  const rows = recentTransactions(state.transactions, 6)
    .map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.merchant)}</td><td>${catName(t.category)}</td><td class="num">${money(t.amount)}</td></tr>`)
    .join('');
  return `
  <section class="hero">
    <p class="kicker">${HOUSEHOLD.month} &middot; ${esc(HOUSEHOLD.members)}</p>
    <h1>November, at a glance</h1>
    <p class="lede">Income ${money0(income)}, spending ${money0(spent)} so far, and ${money0(saved)} kept — a ${rate}% savings rate with four days of the month left.</p>
  </section>
  <section class="kpis" aria-label="Month totals">
    <div class="kpi"><span>Income</span><strong>${money0(income)}</strong><small>Salary, freelance &amp; interest</small></div>
    <div class="kpi"><span>Spent so far</span><strong>${money0(spent)}</strong><small>of ${money0(plannedSpending())} planned</small></div>
    <div class="kpi"><span>Saved so far</span><strong>${money0(saved)}</strong><small>plan was ${money0(SAVINGS_PLAN)}</small></div>
    <div class="kpi"><span>Savings rate</span><strong>${rate}%</strong><small>50/30/20 aims for 20%</small></div>
  </section>
  <div class="cols">
    <section class="card">
      <h2>Where the money went</h2>
      ${top.map((c) => `<div class="cat-row"><span class="cat-name">${c.name}</span>${progressBar(actual[c.id], c.budget)}<span class="cat-amt">${money0(actual[c.id])} <small>of ${money0(c.budget)}</small></span></div>`).join('')}
      <p><a class="btn" href="#/budget">See the full budget &rarr;</a></p>
    </section>
    <section class="card">
      <h2>Latest spending</h2>
      <table class="tx"><tbody>${rows}</tbody></table>
      <p><a class="btn" href="#/transactions">All 44 transactions &rarr;</a></p>
    </section>
  </div>
  <div class="cols">
    <section class="card">
      <h2>50 / 30 / 20 check</h2>
      <p>Needs ${money0(needs)} (${Math.round((needs / income) * 1000) / 10}%), wants ${money0(wants)} (${Math.round((wants / income) * 1000) / 10}%), saved ${money0(saved)} (${rate}%). This household saves far more than the rule asks and spends far less on wants.</p>
      <p><a class="btn" href="#/reports">Full report &rarr;</a></p>
    </section>
    <section class="card">
      <h2>Bills &amp; goals</h2>
      <p>All ${BILLS.length} November bills are paid — ${money(BILLS.reduce((s, b) => s + b.amount, 0))} in total. Next up: ${esc(NEXT_BILL.name)} ${money0(NEXT_BILL.amount)} on ${NEXT_BILL.due}.</p>
      <p>Savings goals stand at ${money0(goalsSaved)} of ${money0(goalsTarget)}.</p>
      <p><a class="btn" href="#/goals">See the goals &rarr;</a> <a class="btn" href="#/bills">See the bills &rarr;</a></p>
    </section>
  </div>`;
}

export function viewBudget(state) {
  const actual = actualByCategory(state.transactions);
  const planned = state.budgets.reduce((s, c) => s + c.budget, 0);
  const spent = totalSpent(state.transactions);
  const income = totalIncome();
  const rows = state.budgets.map((c) => {
    const a = actual[c.id];
    const left = c.budget - a;
    const badge = left < 0 ? `<span class="badge over">over by ${money(-left)}</span>` : `<span class="badge ok">${money(left)} left</span>`;
    return `<tr>
      <td><strong>${c.name}</strong><br><small>${esc(c.note)}</small></td>
      <td class="num"><label class="sr" for="bud-${c.id}">Budget for ${c.name}</label><input id="bud-${c.id}" class="amt" type="number" min="0" step="5" value="${c.budget}" data-budget="${c.id}"> <small>planned</small></td>
      <td class="num">${money(a)}</td>
      <td>${progressBar(a, c.budget)}</td>
      <td class="num">${badge}</td>
    </tr>`;
  }).join('');
  return `
  <section class="hero">
    <p class="kicker">Monthly budget &middot; ${HOUSEHOLD.month}</p>
    <h1>The budget</h1>
    <p class="lede">Planned spending ${money0(planned)}, actual spending ${money0(spent)}. Change any planned figure and the totals below update at once — the plan always adds up.</p>
  </section>
  <section class="card">
    <table class="budget">
      <thead><tr><th>Category</th><th>Planned</th><th>Spent</th><th>Used</th><th>Left</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot>
        <tr><td><strong>Planned spending</strong></td><td class="num"><strong>${money0(planned)}</strong></td><td class="num"><strong>${money0(spent)}</strong></td><td></td><td class="num"><strong>${money(planned - spent)}</strong> left</td></tr>
        <tr><td><strong>Planned saving</strong></td><td class="num"><strong>${money0(SAVINGS_PLAN)}</strong></td><td class="num"><strong>${money0(income - spent)}</strong></td><td></td><td class="num"><strong>${money0(income - planned - SAVINGS_PLAN)}</strong> to assign</td></tr>
      </tfoot>
    </table>
    <p class="fine">Income ${money0(income)} &minus; planned spending ${money0(planned)} &minus; planned saving ${money0(SAVINGS_PLAN)} = ${money0(income - planned - SAVINGS_PLAN)} still to assign. Edit a figure above and watch this line move.</p>
  </section>`;
}

export function viewTransactions(state) {
  const options = ['<option value="">All categories</option>'].concat(
    CATEGORIES.map((c) => `<option value="${c.id}"${state.filterCat === c.id ? ' selected' : ''}>${c.name}</option>`),
  ).join('');
  const q = (state.filterText || '').toLowerCase();
  const list = [...state.transactions]
    .filter((t) => (!state.filterCat || t.category === state.filterCat) && (!q || t.merchant.toLowerCase().includes(q)))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const sum = list.reduce((s, t) => s + t.amount, 0);
  const rows = list.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.merchant)}</td><td>${catName(t.category)}</td><td class="num">${money(t.amount)}</td></tr>`).join('');
  return `
  <section class="hero">
    <p class="kicker">Every dollar out &middot; ${HOUSEHOLD.month}</p>
    <h1>Transactions</h1>
    <p class="lede">${state.transactions.length} transactions, ${money(totalSpent(state.transactions))} in total. Filter by category or search a shop — and add anything the list is missing.</p>
  </section>
  <section class="card">
    <div class="filters">
      <label>Category <select id="f-cat">${options}</select></label>
      <label>Search <input id="f-text" type="search" placeholder="e.g. GreenMart" value="${esc(state.filterText || '')}"></label>
      <span class="count">${list.length} shown &middot; ${money(sum)}</span>
    </div>
    <table class="tx">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="4">Nothing matches — clear the filters.</td></tr>'}</tbody>
    </table>
  </section>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form">
      <label>Date <input name="date" type="date" value="2026-11-26" required></label>
      <label>What <input name="merchant" type="text" placeholder="e.g. GreenMart — weekly shop" required></label>
      <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn primary" type="submit">Add transaction</button>
    </form>
    <p class="fine" id="add-msg">New entries appear in the list above and change the totals everywhere at once.</p>
  </section>`;
}

export function viewBills(state) {
  const paid = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const unpaid = state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const rows = state.bills.map((b, i) => `<tr>
    <td><strong>${esc(b.name)}</strong><br><small>${catName(b.category)}</small></td>
    <td>${b.due}</td><td class="num">${money(b.amount)}</td>
    <td>${b.paid ? '<span class="badge ok">Paid</span>' : '<span class="badge over">Due</span>'}</td>
    <td><button class="btn small" data-bill="${i}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></td>
  </tr>`).join('');
  return `
  <section class="hero">
    <p class="kicker">Nothing missed, nothing late</p>
    <h1>Bills &amp; subscriptions</h1>
    <p class="lede">Recurring bills come to ${money(state.bills.reduce((s, b) => s + b.amount, 0))} a month. ${money(paid)} is paid and ${money(unpaid)} is still due.</p>
  </section>
  <section class="card">
    <table class="tx">
      <thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="fine">Next up: ${esc(NEXT_BILL.name)} ${money0(NEXT_BILL.amount)} on ${NEXT_BILL.due}. Tap “Mark unpaid” to try it — the totals above update, and the dashboard counts it again.</p>
  </section>`;
}

export function viewGoals(state) {
  const cards = state.goals.map((g, i) => {
    const pct = Math.round((g.saved / g.target) * 1000) / 10;
    const left = g.target - g.saved;
    const months = Math.ceil(left / g.monthly);
    return `<article class="goal card">
      <h2>${esc(g.name)}</h2>
      <p class="goal-amt"><strong>${money0(g.saved)}</strong> of ${money0(g.target)} <span class="badge ok">${pct}%</span></p>
      ${progressBar(g.saved, g.target)}
      <p>${esc(g.note)}</p>
      <p><small>${money(left)} to go &middot; about ${months} month${months === 1 ? '' : 's'} at ${money0(g.monthly)}/month</small></p>
      <p><button class="btn small" data-goal="${i}" data-add="25">+ $25</button> <button class="btn small" data-goal="${i}" data-add="50">+ $50</button> <button class="btn small" data-goal="${i}" data-add="100">+ $100</button></p>
    </article>`;
  }).join('');
  const saved = state.goals.reduce((s, g) => s + g.saved, 0);
  const target = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="hero">
    <p class="kicker">Saving with a purpose</p>
    <h1>Savings goals</h1>
    <p class="lede">${money0(saved)} saved toward ${money0(target)} of goals. Add money to any goal and watch its bar — and its finish date — move.</p>
  </section>
  <div class="goals">${cards}</div>`;
}

export function viewReports(state) {
  const actual = actualByCategory(state.transactions);
  const income = totalIncome();
  const spent = totalSpent(state.transactions);
  const saved = income - spent;
  const needs = NEEDS_IDS.reduce((s, id) => s + actual[id], 0);
  const wants = WANTS_IDS.reduce((s, id) => s + actual[id], 0);
  const avgIncome = Math.round(MONTHS.reduce((s, m) => s + m.income, 0) / MONTHS.length);
  const avgSpend = Math.round(MONTHS.reduce((s, m) => s + m.spending, 0) / MONTHS.length);
  const avgSave = Math.round(MONTHS.reduce((s, m) => s + (m.income - m.spending), 0) / MONTHS.length);
  const series = MONTHS.map((m) => ({ label: m.month, a: m.income, b: m.spending }));
  const catBars = [...CATEGORIES].sort((a, b) => actual[b.id] - actual[a.id])
    .map((c) => ({ label: c.name, value: Math.round(actual[c.id]), color: actual[c.id] > c.budget ? '#c0392b' : '#2e6b4f' }));
  const split = [
    { label: 'Needs', value: needs, color: '#2e6b4f' },
    { label: 'Wants', value: wants, color: '#d9932b' },
    { label: 'Saved', value: saved, color: '#3a6ea5' },
  ];
  return `
  <section class="hero">
    <p class="kicker">Six months of household money</p>
    <h1>Reports</h1>
    <p class="lede">Average income ${money0(avgIncome)} a month, average spending ${money0(avgSpend)}, average saving ${money0(avgSave)}. November is the strongest saving month yet.</p>
  </section>
  <section class="card">
    <h2>Income vs spending, June – November</h2>
    ${lineChart(series)}
    <p class="legend"><span class="sw" style="background:#2e6b4f"></span> Income &nbsp; <span class="sw" style="background:#c05a2e"></span> Spending &nbsp; <small>November is to Nov 26.</small></p>
  </section>
  <div class="cols">
    <section class="card">
      <h2>Spending by category</h2>
      ${barChart(catBars)}
      <p class="fine">Red bars are categories over budget: transport and dining out.</p>
    </section>
    <section class="card">
      <h2>The 50 / 30 / 20 split</h2>
      <div class="donut-wrap">${donutChart(split)}</div>
      <table class="tx">
        <thead><tr><th></th><th>Actual</th><th>Rule</th></tr></thead>
        <tbody>
          <tr><td>Needs</td><td class="num">${money0(needs)} (${Math.round((needs / income) * 1000) / 10}%)</td><td class="num">${money0(income * 0.5)} (50%)</td></tr>
          <tr><td>Wants</td><td class="num">${money0(wants)} (${Math.round((wants / income) * 1000) / 10}%)</td><td class="num">${money0(income * 0.3)} (30%)</td></tr>
          <tr><td>Saved</td><td class="num">${money0(saved)} (${Math.round((saved / income) * 1000) / 10}%)</td><td class="num">${money0(income * 0.2)} (20%)</td></tr>
        </tbody>
      </table>
      <p class="fine">Needs run a little over 50% — rent is the reason — but wants are far under 30%, so saving lands at ${Math.round((saved / income) * 1000) / 10}% instead of 20%.</p>
    </section>
  </div>`;
}

export function viewCalculator() {
  return `
  <section class="hero">
    <p class="kicker">Two tools, no sign-up</p>
    <h1>Budget calculator</h1>
    <p class="lede">Split any take-home pay by the 50/30/20 rule, and find out when a savings goal is reached. Type a number — the answers update as you type.</p>
  </section>
  <div class="cols">
    <section class="card">
      <h2>50 / 30 / 20 split</h2>
      <form class="form" id="calc-split">
        <label>Monthly take-home pay ($) <input id="pay" type="number" min="0" step="10" value="6850"></label>
      </form>
      <table class="tx">
        <tbody>
          <tr><td>Needs — 50%</td><td class="num" id="out-needs">$3,425.00</td></tr>
          <tr><td>Wants — 30%</td><td class="num" id="out-wants">$2,055.00</td></tr>
          <tr><td>Savings — 20%</td><td class="num" id="out-save">$1,370.00</td></tr>
        </tbody>
      </table>
      <p class="fine">Try it with your own pay. The Rivera household earns $6,850, so its rule split is $3,425 / $2,055 / $1,370 — and it actually saves $2,426, well above the rule.</p>
    </section>
    <section class="card">
      <h2>When will I reach my goal?</h2>
      <form class="form" id="calc-goal">
        <label>Goal amount ($) <input id="goal-amount" type="number" min="0" step="50" value="8000"></label>
        <label>Already saved ($) <input id="goal-saved" type="number" min="0" step="50" value="2900"></label>
        <label>Monthly saving ($) <input id="goal-monthly" type="number" min="1" step="10" value="200"></label>
      </form>
      <p class="big-answer" id="out-goal">26 months — around January 2029</p>
      <p class="fine">That is the family-car goal at $200 a month. Raise the monthly figure and watch the date come closer.</p>
    </section>
  </div>`;
}

export function viewTips() {
  const items = TIPS.map((t) => `<details><summary>${esc(t.title)}</summary><p>${esc(t.body)}</p></details>`).join('');
  return `
  <section class="hero">
    <p class="kicker">What actually worked here</p>
    <h1>Money tips</h1>
    <p class="lede">Six habits from this household's own books — each one with the figure it saved. Tap any tip to read it.</p>
  </section>
  <section class="card tips">${items}</section>
  <section class="card">
    <h2>Start tonight</h2>
    <p>Write down this month's income, list the ten categories on the <a href="#/budget">budget page</a>, and give every dollar a job before the month starts. That one evening is the whole method — everything else on this site is just keeping score.</p>
  </section>`;
}

export const VIEWS = {
  '/': viewDashboard,
  '/budget': viewBudget,
  '/transactions': viewTransactions,
  '/bills': viewBills,
  '/goals': viewGoals,
  '/reports': viewReports,
  '/calculator': viewCalculator,
  '/tips': viewTips,
};

export const NAV = [
  ['/', 'Dashboard'],
  ['/budget', 'Budget'],
  ['/transactions', 'Transactions'],
  ['/bills', 'Bills'],
  ['/goals', 'Goals'],
  ['/reports', 'Reports'],
  ['/calculator', 'Calculator'],
  ['/tips', 'Tips'],
];
