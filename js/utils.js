/**
 * CoinCey - Utility Functions
 * Helper functions used across the app.
 */

// ============================================
// Currency Formatting (Sri Lankan Rupees)
// ============================================

/**
 * Format a number as Sri Lankan Rupees
 * Example: 15000 -> "Rs. 15,000.00"
 * @param {number} amount
 * @returns {string}
 */
function formatCurrency(amount) {
  const num = parseFloat(amount) || 0;
  return 'Rs. ' + num.toLocaleString('en-LK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

/**
 * Format a number as compact currency (for large numbers)
 * Example: 150000 -> "Rs. 150K"
 */
function formatCurrencyCompact(amount) {
  const num = parseFloat(amount) || 0;
  if (num >= 1000000) {
    return 'Rs. ' + (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return 'Rs. ' + (num / 1000).toFixed(1) + 'K';
  }
  return formatCurrency(num);
}

// ============================================
// Date Formatting
// ============================================

/**
 * Format date string to readable format
 * Example: "2026-05-20" -> "20 May 2026"
 */
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-LK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

/**
 * Get current month name and year
 */
function getCurrentMonthYear() {
  return new Date().toLocaleDateString('en-LK', {
    month: 'long',
    year: 'numeric'
  });
}

/**
 * Get today's date as YYYY-MM-DD (for date inputs)
 */
function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Check if a date is in the current month
 */
function isCurrentMonth(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  return date.getMonth() === now.getMonth() &&
         date.getFullYear() === now.getFullYear();
}

// ============================================
// Financial Calculations
// ============================================

/**
 * Calculate total income from transactions
 */
function calculateTotalIncome(transactions) {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
}

/**
 * Calculate total expenses from transactions
 */
function calculateTotalExpenses(transactions) {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
}

/**
 * Calculate balance (income - expenses)
 */
function calculateBalance(transactions) {
  return calculateTotalIncome(transactions) - calculateTotalExpenses(transactions);
}

/**
 * Calculate total savings from savings goals
 */
function calculateTotalSavings(goals) {
  return goals.reduce((sum, g) => sum + parseFloat(g.saved || 0), 0);
}

/**
 * Get current month's expenses
 */
function getCurrentMonthExpenses(transactions) {
  return transactions
    .filter(t => t.type === 'expense' && isCurrentMonth(t.date))
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
}

/**
 * Get expenses grouped by category
 */
function getExpensesByCategory(transactions) {
  const expenses = transactions.filter(t => t.type === 'expense');
  const grouped = {};

  expenses.forEach(t => {
    if (!grouped[t.category]) {
      grouped[t.category] = 0;
    }
    grouped[t.category] += parseFloat(t.amount);
  });

  return grouped;
}

/**
 * Get monthly spending for last 6 months
 */
function getMonthlySpending(transactions) {
  const months = [];
  const now = new Date();

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthName = date.toLocaleDateString('en-LK', { month: 'short' });
    const year = date.getFullYear();
    const month = date.getMonth();

    const total = transactions
      .filter(t => {
        const tDate = new Date(t.date);
        return t.type === 'expense' &&
               tDate.getMonth() === month &&
               tDate.getFullYear() === year;
      })
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    months.push({ label: monthName, amount: total });
  }

  return months;
}

// ============================================
// Animated Counter
// ============================================

/**
 * Animate a number counting up in an element
 * @param {HTMLElement} element - The element to update
 * @param {number} target - Target number
 * @param {number} duration - Animation duration in ms
 * @param {boolean} isCurrency - Whether to format as currency
 */
function animateCounter(element, target, duration = 1000, isCurrency = true) {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic for smooth deceleration
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = start + (target - start) * eased;

    element.textContent = isCurrency
      ? formatCurrency(current)
      : Math.round(current).toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ============================================
// Toast Notifications
// ============================================

/**
 * Show a toast notification message
 * @param {string} message - Message to display
 * @param {string} type - 'success', 'error', 'warning', 'info'
 */
function showToast(message, type = 'info') {
  // Create toast container if it doesn't exist
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    warning: 'fa-triangle-exclamation',
    info: 'fa-circle-info'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${icons[type] || icons.info} toast-icon"></i>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  container.appendChild(toast);

  // Auto remove after 4 seconds
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}


// ============================================
// Category Helpers
// ============================================

// All available categories with their icons
const CATEGORIES = {
  Food: { icon: 'fa-utensils', class: 'food' },
  Transport: { icon: 'fa-car', class: 'transport' },
  Bills: { icon: 'fa-file-invoice-dollar', class: 'bills' },
  Education: { icon: 'fa-graduation-cap', class: 'education' },
  Shopping: { icon: 'fa-bag-shopping', class: 'shopping' },
  Entertainment: { icon: 'fa-film', class: 'entertainment' },
  Salary: { icon: 'fa-briefcase', class: 'salary' },
  Freelance: { icon: 'fa-laptop', class: 'freelance' },
  Savings: { icon: 'fa-piggy-bank', class: 'savings' },
  Other: { icon: 'fa-ellipsis', class: 'other' }
};

// Income categories
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Savings', 'Other'];

// Expense categories
const EXPENSE_CATEGORIES = ['Food', 'Transport', 'Bills', 'Education', 'Shopping', 'Entertainment', 'Other'];

/**
 * Get category icon class
 */
function getCategoryIcon(category) {
  return CATEGORIES[category]?.icon || 'fa-tag';
}

/**
 * Get category badge class
 */
function getCategoryBadgeClass(category) {
  return CATEGORIES[category]?.class || 'other';
}

/**
 * Populate a select element with categories
 * @param {HTMLSelectElement} select - The select element
 * @param {string} type - 'income' or 'expense'
 */
function populateCategorySelect(select, type = 'expense') {
  const cats = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  select.innerHTML = cats.map(cat =>
    `<option value="${cat}">${cat}</option>`
  ).join('');
}

// ============================================
// DOM Helpers
// ============================================

/**
 * Create HTML for a transaction list item
 */
function createTransactionHTML(transaction, showActions = false) {
  const isIncome = transaction.type === 'income';
  const catClass = getCategoryBadgeClass(transaction.category);
  const catIcon = getCategoryIcon(transaction.category);

  const actionsHTML = showActions ? `
    <div class="transaction-actions">
      <button class="btn-icon" onclick="editTransaction('${transaction.id}')" title="Edit">
        <i class="fa-solid fa-pen"></i>
      </button>
      <button class="btn-icon" onclick="deleteTransactionHandler('${transaction.id}')" title="Delete">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  ` : '';

  return `
    <div class="transaction-item" data-id="${transaction.id}">
      <div class="transaction-icon ${isIncome ? 'income' : 'expense'}">
        <i class="fa-solid ${catIcon}"></i>
      </div>
      <div class="transaction-details">
        <div class="transaction-title">${transaction.title}</div>
        <div class="transaction-meta">
          <span class="badge badge-${catClass}">${transaction.category}</span>
          <span>${formatDate(transaction.date)}</span>
        </div>
      </div>
      <span class="transaction-amount ${isIncome ? 'income' : 'expense'}">
        ${isIncome ? '+' : '-'}${formatCurrency(transaction.amount)}
      </span>
      ${actionsHTML}
    </div>
  `;
}
