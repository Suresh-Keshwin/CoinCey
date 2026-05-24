/**
 * CoinCey - Charts Module (Chart.js)
 * Pie chart for expenses by category
 * Bar chart for monthly spending
 */

let pieChart = null;
let barChart = null;

// Chart color palette
const CHART_COLORS = [
  '#0d9488', '#f59e0b', '#ef4444', '#8b5cf6',
  '#3b82f6', '#ec4899', '#10b981', '#6366f1',
  '#14b8a6', '#64748b'
];

/**
 * Get chart colors based on current theme
 */
function getChartTextColor() {
  const theme = getTheme();
  return theme === 'dark' ? '#94a3b8' : '#64748b';
}

function getChartGridColor() {
  const theme = getTheme();
  return theme === 'dark' ? '#334155' : '#e2e8f0';
}

/**
 * Render expense pie chart by category
 */
function renderPieChart(transactions) {
  const canvas = document.getElementById('expensePieChart');
  if (!canvas) return;

  const grouped = getExpensesByCategory(transactions);
  const labels = Object.keys(grouped);
  const data = Object.values(grouped);

  if (pieChart) pieChart.destroy();

  if (labels.length === 0) {
    canvas.parentElement.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-chart-pie"></i>
        <h3>No expense data</h3>
        <p>Add some expenses to see the chart.</p>
      </div>
    `;
    return;
  }

  pieChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: CHART_COLORS.slice(0, labels.length),
        borderWidth: 2,
        borderColor: getTheme() === 'dark' ? '#1e293b' : '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: getChartTextColor(),
            padding: 16,
            font: { size: 12, family: 'Inter' }
          }
        },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const value = ctx.parsed;
              const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
              const pct = ((value / total) * 100).toFixed(1);
              return ` ${formatCurrency(value)} (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

/**
 * Render monthly spending bar chart
 */
function renderBarChart(transactions) {
  const canvas = document.getElementById('monthlyBarChart');
  if (!canvas) return;

  const monthlyData = getMonthlySpending(transactions);
  const labels = monthlyData.map(m => m.label);
  const data = monthlyData.map(m => m.amount);

  if (barChart) barChart.destroy();

  barChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Monthly Spending (LKR)',
        data: data,
        backgroundColor: 'rgba(13, 148, 136, 0.7)',
        borderColor: '#0d9488',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${formatCurrency(ctx.parsed.y)}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: getChartTextColor(), font: { family: 'Inter' } }
        },
        y: {
          grid: { color: getChartGridColor() },
          ticks: {
            color: getChartTextColor(),
            font: { family: 'Inter' },
            callback: (value) => 'Rs. ' + value.toLocaleString()
          }
        }
      }
    }
  });
}

/**
 * Update charts when theme changes
 */
function refreshCharts() {
  const transactions = getTransactions();
  renderPieChart(transactions);
  renderBarChart(transactions);
}
