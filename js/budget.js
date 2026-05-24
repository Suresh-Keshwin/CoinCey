/**
 * CoinCey - Budget Planner Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  renderBudgetPage();
  setupBudgetForm();
});

function renderBudgetPage() {
  const transactions = getTransactions();
  const budget = getBudget();
  const monthExpenses = getCurrentMonthExpenses(transactions);
  const limit = budget.monthlyLimit;
  const percent = limit > 0 ? (monthExpenses / limit) * 100 : 0;
  const remaining = Math.max(limit - monthExpenses, 0);

  // Update budget circle
  const circle = document.getElementById('budgetCircle');
  if (circle) {
    const degrees = Math.min(percent, 100) * 3.6;
    const color = percent >= 100 ? 'var(--danger)' : percent >= 80 ? 'var(--warning)' : 'var(--primary)';
    circle.style.background = `conic-gradient(${color} ${degrees}deg, var(--bg-input) ${degrees}deg)`;
  }

  // Update text values
  const percentEl = document.getElementById('budgetPagePercent');
  const spentEl = document.getElementById('budgetPageSpent');
  const limitEl = document.getElementById('budgetPageLimit');
  const remainingEl = document.getElementById('budgetPageRemaining');
  const inputEl = document.getElementById('budgetInput');

  if (percentEl) percentEl.textContent = Math.min(percent, 999).toFixed(0) + '%';
  if (spentEl) spentEl.textContent = formatCurrency(monthExpenses);
  if (limitEl) limitEl.textContent = formatCurrency(limit);
  if (remainingEl) remainingEl.textContent = formatCurrency(remaining);
  if (inputEl) inputEl.value = limit;

  // Progress bar
  const fillEl = document.getElementById('budgetPageProgress');
  if (fillEl) {
    fillEl.style.width = Math.min(percent, 100) + '%';
    fillEl.className = 'progress-fill';
    if (percent >= 100) fillEl.classList.add('danger');
    else if (percent >= 80) fillEl.classList.add('warning');
  }

  // Alert
  const alertEl = document.getElementById('budgetPageAlert');
  if (alertEl) {
    if (percent >= 100) {
      alertEl.innerHTML = `
        <div class="alert alert-danger">
          <i class="fa-solid fa-circle-exclamation"></i>
          You've exceeded your monthly budget by ${formatCurrency(monthExpenses - limit)}!
        </div>
      `;
    } else if (percent >= 80) {
      alertEl.innerHTML = `
        <div class="alert alert-warning">
          <i class="fa-solid fa-triangle-exclamation"></i>
          You're at ${percent.toFixed(0)}% of your budget. Consider reducing spending.
        </div>
      `;
    } else {
      alertEl.innerHTML = `
        <div class="alert alert-success">
          <i class="fa-solid fa-circle-check"></i>
          You're on track! ${formatCurrency(remaining)} remaining this month.
        </div>
      `;
    }
  }

  // Category breakdown for current month
  renderCategoryBreakdown(transactions);
}

/**
 * Show expense breakdown by category for current month
 */
function renderCategoryBreakdown(transactions) {
  const container = document.getElementById('categoryBreakdown');
  if (!container) return;

  const monthExpenses = transactions.filter(
    t => t.type === 'expense' && isCurrentMonth(t.date)
  );

  const grouped = {};
  monthExpenses.forEach(t => {
    grouped[t.category] = (grouped[t.category] || 0) + parseFloat(t.amount);
  });

  const sorted = Object.entries(grouped).sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((sum, [, amt]) => sum + amt, 0);

  if (sorted.length === 0) {
    container.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">No expenses this month yet.</p>';
    return;
  }

  container.innerHTML = sorted.map(([cat, amt]) => {
    const pct = total > 0 ? (amt / total) * 100 : 0;
    const catClass = getCategoryBadgeClass(cat);
    return `
      <div style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <span class="badge badge-${catClass}">${cat}</span>
          <span style="font-weight: 600; font-size: 0.9rem;">${formatCurrency(amt)}</span>
        </div>
        <div class="progress-bar" style="height: 6px;">
          <div class="progress-fill" style="width: ${pct}%;"></div>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Setup budget form to update monthly limit
 */
function setupBudgetForm() {
  const form = document.getElementById('budgetForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('budgetInput').value);

    if (!amount || amount <= 0) {
      showToast('Please enter a valid budget amount.', 'error');
      return;
    }

    setBudget(amount);
    showToast(`Monthly budget set to ${formatCurrency(amount)}`, 'success');
    renderBudgetPage();
  });
}
