/**
 * CoinCey - Dashboard Page Logic
 * Loads stats, budget progress, and recent transactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  renderDashboard();
});

function renderDashboard() {
  const transactions = getTransactions();
  const budget = getBudget();
  const goals = getSavingsGoals();

  // Calculate totals
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const balance = calculateBalance(transactions);
  const totalSavings = calculateTotalSavings(goals);
  const monthExpenses = getCurrentMonthExpenses(transactions);

  // Animate stat counters
  const balanceEl = document.getElementById('statBalance');
  const incomeEl = document.getElementById('statIncome');
  const expenseEl = document.getElementById('statExpense');
  const savingsEl = document.getElementById('statSavings');

  if (balanceEl) animateCounter(balanceEl, balance);
  if (incomeEl) animateCounter(incomeEl, totalIncome);
  if (expenseEl) animateCounter(expenseEl, totalExpenses);
  if (savingsEl) animateCounter(savingsEl, totalSavings);

  // Budget progress bar
  renderBudgetProgress(monthExpenses, budget.monthlyLimit);

  // Recent transactions (last 5)
  renderRecentTransactions(transactions.slice(0, 5));

  // Check budget alert
  checkBudgetAlert(monthExpenses, budget.monthlyLimit);
}

/**
 * Render monthly budget progress bar
 */
function renderBudgetProgress(spent, limit) {
  const percent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
  const percentDisplay = limit > 0 ? ((spent / limit) * 100).toFixed(1) : 0;

  const fillEl = document.getElementById('budgetProgressFill');
  const percentEl = document.getElementById('budgetPercent');
  const spentEl = document.getElementById('budgetSpent');
  const limitEl = document.getElementById('budgetLimit');

  if (fillEl) {
    fillEl.style.width = percent + '%';
    fillEl.className = 'progress-fill';
    if (percent >= 100) fillEl.classList.add('danger');
    else if (percent >= 80) fillEl.classList.add('warning');
  }

  if (percentEl) percentEl.textContent = percentDisplay + '% used';
  if (spentEl) spentEl.textContent = formatCurrency(spent);
  if (limitEl) limitEl.textContent = formatCurrency(limit);
}

/**
 * Render recent transactions list
 */
function renderRecentTransactions(transactions) {
  const container = document.getElementById('recentTransactions');

  if (!container) return;

  if (transactions.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-receipt"></i>
        <h3>No transactions yet</h3>
        <p>Add your first transaction to get started!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = transactions
    .map(t => createTransactionHTML(t))
    .join('');
}

/**
 * Show alert if budget is exceeded or near limit
 */
function checkBudgetAlert(spent, limit) {
  const alertContainer = document.getElementById('budgetAlert');
  if (!alertContainer) return;

  const percent = limit > 0 ? (spent / limit) * 100 : 0;

  if (percent >= 100) {
    alertContainer.innerHTML = `
      <div class="alert alert-danger">
        <i class="fa-solid fa-circle-exclamation"></i>
        Budget exceeded! You've spent ${formatCurrency(spent)} of your ${formatCurrency(limit)} monthly budget.
      </div>
    `;
  } else if (percent >= 80) {
    alertContainer.innerHTML = `
      <div class="alert alert-warning">
        <i class="fa-solid fa-triangle-exclamation"></i>
        Warning: You've used ${percent.toFixed(0)}% of your monthly budget.
      </div>
    `;
  } else {
    alertContainer.innerHTML = '';
  }
}
