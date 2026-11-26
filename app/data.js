// HomeLedger data: every figure on the site comes from this file, so the
// dashboard, budget, transactions, bills, goals and reports pages can never
// disagree with each other. All figures are the Rivera household's own
// November 2026 numbers, recorded in US dollars.

export const HOUSEHOLD = {
  name: 'The Rivera Household',
  members: 'Maya & Jordan Rivera, plus Sofia (9) and Leo (6)',
  month: 'November 2026',
  monthShort: 'Nov 2026',
  currency: 'USD',
};

// Money in, November 2026. Sums to 6,850.
export const INCOME = [
  { source: 'Maya — salary, Northside Clinic', amount: 4100, day: 'Nov 1' },
  { source: 'Jordan — freelance design', amount: 2450, day: 'Nov 7 + Nov 21' },
  { source: 'Bank interest & refund', amount: 300, day: 'Nov 15' },
];

// Monthly budget plan. Planned spending sums to 4,550; planned saving is
// 1,580; together 6,130 of the 6,850 income, leaving 720 to be assigned.
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', budget: 1850, note: 'Rent, Maple Court Apt 4B' },
  { id: 'groceries', name: 'Groceries', budget: 720, note: 'Weekly shop, about $180 a week' },
  { id: 'utilities', name: 'Utilities', budget: 310, note: 'Power, water, gas, internet' },
  { id: 'transport', name: 'Transport', budget: 380, note: 'Fuel, parking, bus, insurance' },
  { id: 'dining', name: 'Dining out', budget: 220, note: 'One restaurant meal a week' },
  { id: 'kids', name: 'Kids & school', budget: 340, note: 'Lunches, clubs, clothes, books' },
  { id: 'health', name: 'Health', budget: 180, note: 'Pharmacy, dentist, gym' },
  { id: 'entertainment', name: 'Entertainment', budget: 150, note: 'Streaming, cinema, books' },
  { id: 'clothing', name: 'Clothing', budget: 120, note: 'Seasonal, mostly the kids' },
  { id: 'household', name: 'Household', budget: 280, note: 'Cleaning, repairs, laundry' },
];

export const SAVINGS_PLAN = 1580;

// Every November transaction, Nov 1-26. Category totals (verified by the
// check script): housing 1850, groceries 684, utilities 287, transport 402,
// dining 246, kids 318, health 142, entertainment 168, clothing 96,
// household 231. Total spending: 4,424.
export const TRANSACTIONS = [
  { date: '2026-11-01', merchant: 'Maple Court Apartments — rent', category: 'housing', amount: 1850.0 },
  { date: '2026-11-01', merchant: 'StreamFlix', category: 'entertainment', amount: 15.99 },
  { date: '2026-11-02', merchant: 'GreenMart — weekly shop', category: 'groceries', amount: 96.4 },
  { date: '2026-11-02', merchant: "Bella's Pizzeria", category: 'dining', amount: 42.3 },
  { date: '2026-11-03', merchant: 'Fuel — Shell, Main St', category: 'transport', amount: 45.2 },
  { date: '2026-11-03', merchant: 'School lunches — November', category: 'kids', amount: 84.0 },
  { date: '2026-11-04', merchant: 'Metro bus passes (2)', category: 'transport', amount: 57.0 },
  { date: '2026-11-05', merchant: 'GreenMart — weekly shop', category: 'groceries', amount: 128.75 },
  { date: '2026-11-05', merchant: 'Pharmacy — Riverside', category: 'health', amount: 38.6 },
  { date: '2026-11-06', merchant: 'City Power — electricity', category: 'utilities', amount: 132.4 },
  { date: '2026-11-06', merchant: 'Cleaning supplies', category: 'household', amount: 24.75 },
  { date: '2026-11-07', merchant: 'Noodle House', category: 'dining', amount: 38.75 },
  { date: '2026-11-07', merchant: 'Downtown parking', category: 'transport', amount: 38.0 },
  { date: '2026-11-08', merchant: 'Fuel — Shell, Main St', category: 'transport', amount: 52.8 },
  { date: '2026-11-08', merchant: 'Cinema — movie night', category: 'entertainment', amount: 34.5 },
  { date: '2026-11-09', merchant: 'FreshField Market', category: 'groceries', amount: 87.2 },
  { date: '2026-11-09', merchant: 'Stride Kids — shoes', category: 'kids', amount: 62.5 },
  { date: '2026-11-10', merchant: 'NorthLink Internet', category: 'utilities', amount: 89.0 },
  { date: '2026-11-10', merchant: 'Winter jacket — Maya', category: 'clothing', amount: 54.0 },
  { date: '2026-11-11', merchant: 'City Water', category: 'utilities', amount: 48.75 },
  { date: '2026-11-11', merchant: 'Hardware — bulbs & tools', category: 'household', amount: 58.2 },
  { date: '2026-11-12', merchant: 'Riverside Grill', category: 'dining', amount: 56.2 },
  { date: '2026-11-12', merchant: 'School books', category: 'kids', amount: 45.25 },
  { date: '2026-11-13', merchant: 'GreenMart — weekly shop', category: 'groceries', amount: 142.6 },
  { date: '2026-11-13', merchant: 'Board game — ToyBox', category: 'entertainment', amount: 28.0 },
  { date: '2026-11-14', merchant: 'Dentist — copay', category: 'health', amount: 65.0 },
  { date: '2026-11-15', merchant: 'Fuel — Shell, Main St', category: 'transport', amount: 48.6 },
  { date: '2026-11-15', merchant: 'Corner Cafe', category: 'dining', amount: 28.4 },
  { date: '2026-11-16', merchant: 'City Gas', category: 'utilities', amount: 16.85 },
  { date: '2026-11-16', merchant: 'Laundromat', category: 'household', amount: 31.05 },
  { date: '2026-11-17', merchant: 'Soccer club fees — Leo', category: 'kids', amount: 86.25 },
  { date: '2026-11-18', merchant: 'Auto insurance — monthly', category: 'transport', amount: 120.0 },
  { date: '2026-11-19', merchant: 'FreshField Market', category: 'groceries', amount: 118.45 },
  { date: '2026-11-19', merchant: 'Vitamins', category: 'health', amount: 18.4 },
  { date: '2026-11-20', merchant: 'Taco Barn', category: 'dining', amount: 47.85 },
  { date: '2026-11-20', merchant: 'Kids winter socks & hats', category: 'clothing', amount: 42.0 },
  { date: '2026-11-21', merchant: 'School supplies', category: 'kids', amount: 40.0 },
  { date: '2026-11-21', merchant: 'Community theatre tickets', category: 'entertainment', amount: 62.0 },
  { date: '2026-11-22', merchant: 'Tolls', category: 'transport', amount: 40.4 },
  { date: '2026-11-23', merchant: 'Gym membership', category: 'health', amount: 20.0 },
  { date: '2026-11-24', merchant: 'GreenMart — weekly shop', category: 'groceries', amount: 110.6 },
  { date: '2026-11-24', merchant: 'Plumber — tap repair', category: 'household', amount: 117.0 },
  { date: '2026-11-25', merchant: 'Sushi Go', category: 'dining', amount: 32.5 },
  { date: '2026-11-25', merchant: 'Bookshop', category: 'entertainment', amount: 27.51 },
];

// Recurring monthly bills. All ten November bills are paid; the next ones
// fall due in December. Monthly recurring total: 2,433.99.
export const BILLS = [
  { name: 'Rent — Maple Court Apt 4B', amount: 1850.0, due: 'Nov 1', category: 'housing', paid: true },
  { name: 'StreamFlix', amount: 15.99, due: 'Nov 1', category: 'entertainment', paid: true },
  { name: 'School lunches', amount: 84.0, due: 'Nov 3', category: 'kids', paid: true },
  { name: 'Metro bus passes', amount: 57.0, due: 'Nov 4', category: 'transport', paid: true },
  { name: 'NorthLink Internet', amount: 89.0, due: 'Nov 10', category: 'utilities', paid: true },
  { name: 'City Power — electricity', amount: 132.4, due: 'Nov 12', category: 'utilities', paid: true },
  { name: 'City Water', amount: 48.75, due: 'Nov 15', category: 'utilities', paid: true },
  { name: 'City Gas', amount: 16.85, due: 'Nov 16', category: 'utilities', paid: true },
  { name: 'Auto insurance', amount: 120.0, due: 'Nov 18', category: 'transport', paid: true },
  { name: 'Gym membership', amount: 20.0, due: 'Nov 23', category: 'health', paid: true },
];

export const NEXT_BILL = { name: 'Rent — Maple Court Apt 4B', amount: 1850.0, due: 'Dec 1' };

// Savings goals. Saved totals: 11,570 of 21,300 targeted.
export const GOALS = [
  { name: 'Emergency fund', target: 10000, saved: 6250, monthly: 350, note: 'Six months of essentials, for the unexpected.' },
  { name: 'Family car', target: 8000, saved: 2900, monthly: 200, note: 'Replace the 2013 hatchback before it gives up.' },
  { name: 'Summer holiday', target: 2400, saved: 1780, monthly: 150, note: 'Two weeks by the coast, August 2027.' },
  { name: 'Christmas', target: 900, saved: 640, monthly: 100, note: 'Gifts and the big dinner, no January debt.' },
];

// Six months of household money. November is to date (Nov 1-26).
export const MONTHS = [
  { month: 'Jun', income: 6450, spending: 5210 },
  { month: 'Jul', income: 6620, spending: 4980 },
  { month: 'Aug', income: 6580, spending: 5340 },
  { month: 'Sep', income: 6710, spending: 5120 },
  { month: 'Oct', income: 6790, spending: 4890 },
  { month: 'Nov', income: 6850, spending: 4424 },
];

// 50/30/20 split of this month's actuals: needs 3,683 (53.8%), wants 741
// (10.8%), saved 2,426 (35.4%). Needs = housing, utilities, groceries,
// transport, health, kids. Wants = dining, entertainment, clothing,
// household.
export const NEEDS_IDS = ['housing', 'utilities', 'groceries', 'transport', 'health', 'kids'];
export const WANTS_IDS = ['dining', 'entertainment', 'clothing', 'household'];

// Six practical tips, each with a figure from this household's own books.
export const TIPS = [
  {
    title: 'Plan meals for the week',
    body: 'A written menu before the weekly shop cut this household\u2019s takeaway spending from $312 in June to $246 in November — $66 a month back, about $790 a year, for one hour of planning on Sundays.',
  },
  {
    title: 'Pay yourself first',
    body: 'On payday, $1,580 moves to savings before anything else is spent. What is left is the budget; what is saved is never the leftover. This month the household has already saved $2,426, ahead of plan.',
  },
  {
    title: 'The 24-hour rule',
    body: 'Anything non-essential over $50 waits a day. Most of it never gets bought. The rule saved this household an estimated $120 in November alone — two impulse buys that stayed on the shelf.',
  },
  {
    title: 'Audit the subscriptions',
    body: 'Streaming ($15.99) and the gym ($20) are the only subscriptions left after the audit. One unused subscription at $16 a month is $192 a year — check yours every three months.',
  },
  {
    title: 'Switch the lights, keep the cash',
    body: 'City Power is $132.40 this month, down from $148.20 in June, after swapping to LED bulbs and shorter showers. Small, boring changes: about $190 a year.',
  },
  {
    title: 'Envelopes for groceries',
    body: 'The $720 grocery budget is $180 a week in cash envelopes. When an envelope is empty, the week\u2019s shopping is done — no topping up from the card. November came in at $684, $36 under.',
  },
];

// ---- helpers ---------------------------------------------------------------

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function totalIncome() {
  return INCOME.reduce((s, r) => s + r.amount, 0);
}

export function actualByCategory(transactions) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of transactions) out[t.category] = (out[t.category] || 0) + t.amount;
  return out;
}

export function totalSpent(transactions) {
  return transactions.reduce((s, t) => s + t.amount, 0);
}

export function plannedSpending() {
  return CATEGORIES.reduce((s, c) => s + c.budget, 0);
}
