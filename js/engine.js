function getState() {
  return JSON.parse(localStorage.getItem("appState")) || {
    finance: {
      wallets: {
        production: 0,
        reinvestment: 0,
        dividend: 0,
        savings: 0,
        emergency: 0,
        learning: 0,
        buffer: 0
      },
      totals: {
        sales: 0,
        expenses: 0,
        profit: 0,
        investment: 0,
        receivables: 0,
        payables: 0
      }
    },
    production: {
      broilers: { totalBirds: 0, mortality: 0, feedUsed: 0 },
      layers: { totalBirds: 0, mortality: 0, eggs: 0 }
    },
    resourcePlanning: []
  };
}

function saveState(state) {
  localStorage.setItem("appState", JSON.stringify(state));
}

function updateProfit(state) {
  state.finance.totals.profit =
    state.finance.totals.sales - state.finance.totals.expenses;

  const p = state.finance.totals.profit;

  state.finance.wallets.reinvestment = p * 0.3;
  state.finance.wallets.dividend = p * 0.2;
  state.finance.wallets.savings = p * 0.2;
  state.finance.wallets.emergency = p * 0.1;
  state.finance.wallets.learning = p * 0.1;
  state.finance.wallets.buffer = p * 0.1;

  state.finance.wallets.production += state.finance.wallets.reinvestment;
}

function recordSale(amount, type) {
  const s = getState();

  s.finance.totals.sales += amount;

  if (type === "cash") {
    s.finance.wallets.production += amount;
  } else {
    s.finance.totals.receivables += amount;
  }

  updateProfit(s);
  saveState(s);
}

function recordExpense(amount) {
  const s = getState();

  s.finance.totals.expenses += amount;
  s.finance.wallets.production -= amount;

  updateProfit(s);
  saveState(s);
}

function recordInvestment(amount) {
  const s = getState();

  s.finance.totals.investment += amount;

  s.finance.wallets.production += amount * 0.6;
  s.finance.wallets.emergency += amount * 0.2;
  s.finance.wallets.buffer += amount * 0.2;

  saveState(s);
}

function recordResource(item, budget, actual, type) {
  const s = getState();

  s.resourcePlanning.push({
    date: new Date().toLocaleDateString(),
    item,
    budget,
    actual,
    status: actual <= budget ? "OK" : "EXCEEDED"
  });

  if (type === "cash") {
    s.finance.wallets.production -= actual;
  } else {
    s.finance.totals.payables += actual;
  }

  s.finance.totals.expenses += actual;

  updateProfit(s);
  saveState(s);
}