/**
 * CoinCey - Analytics Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  renderAnalytics();
});

function renderAnalytics() {
  const transactions = getTransactions();

  // Summary stats
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const monthExpenses = getCurrentMonthExpenses(transactions);

  const incomeEl = document.getElementById('analyticsIncome');
  const expenseEl = document.getElementById('analyticsExpenses');
  const monthEl = document.getElementById('analyticsMonthExpenses');

  if (incomeEl) animateCounter(incomeEl, totalIncome);
  if (expenseEl) animateCounter(expenseEl, totalExpenses);
  if (monthEl) animateCounter(monthEl, monthExpenses);

  // Render charts
  renderPieChart(transactions);
  renderBarChart(transactions);

  // Top spending categories
  renderTopCategories(transactions);
}

/**
 * Show top 5 spending categories
 */
function renderTopCategories(transactions) {
  const container = document.getElementById('topCategories');
  if (!container) return;

  const grouped = getExpensesByCategory(transactions);
  const sorted = Object.entries(grouped)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (sorted.length === 0) {
    container.innerHTML = '<p style="color: var(--text-secondary);">No expense data available.</p>';
    return;
  }

  const max = sorted[0][1];

  container.innerHTML = sorted.map(([cat, amt], i) => {
    const pct = max > 0 ? (amt / max) * 100 : 0;
    const catClass = getCategoryBadgeClass(cat);
    return `
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 14px;">
        <span style="font-weight: 700; color: var(--text-muted); width: 20px;">#${i + 1}</span>
        <div style="flex: 1;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span class="badge badge-${catClass}">${cat}</span>
            <span style="font-weight: 600; font-size: 0.9rem;">${formatCurrency(amt)}</span>
          </div>
          <div class="progress-bar" style="height: 6px;">
            <div class="progress-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}
