/**
 * CoinCey - Storage Module
 * Handles saving and loading data from localStorage.
 * All app data is stored under the key 'coincey_data'.
 */

const STORAGE_KEY = 'coincey_data';

// Default empty data structure
const DEFAULT_DATA = {
  transactions: [],
  budget: {
    monthlyLimit: 50000 // Default Rs. 50,000 monthly budget
  },
  savingsGoals: [],
  theme: 'light',
  user: {
    name: 'Guest User',
    email: ''
  }
};

/**
 * Get all data from localStorage
 * Returns default data if nothing is saved yet
 */
function getData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_DATA, ...JSON.parse(saved) };
    }
  } catch (error) {
    console.error('Error reading data:', error);
  }
  return { ...DEFAULT_DATA };
}

/**
 * Save all data to localStorage
 * @param {Object} data - The complete data object to save
 */
function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
    showToast('Failed to save data. Storage may be full.', 'error');
  }
}

/**
 * Get all transactions
 */
function getTransactions() {
  return getData().transactions;
}

/**
 * Add a new transaction
 * @param {Object} transaction - { id, title, amount, category, date, type }
 */
function addTransaction(transaction) {
  const data = getData();
  data.transactions.unshift(transaction); // Add to beginning (most recent first)
  saveData(data);
  return transaction;
}

/**
 * Delete a transaction by ID
 * @param {string} id - Transaction ID
 */
function deleteTransaction(id) {
  const data = getData();
  data.transactions = data.transactions.filter(t => t.id !== id);
  saveData(data);
}

/**
 * Update an existing transaction
 * @param {string} id - Transaction ID
 * @param {Object} updates - Fields to update
 */
function updateTransaction(id, updates) {
  const data = getData();
  const index = data.transactions.findIndex(t => t.id === id);
  if (index !== -1) {
    data.transactions[index] = { ...data.transactions[index], ...updates };
    saveData(data);
  }
}

/**
 * Get monthly budget limit
 */
function getBudget() {
  return getData().budget;
}

/**
 * Set monthly budget limit
 * @param {number} amount - Budget amount in LKR
 */
function setBudget(amount) {
  const data = getData();
  data.budget.monthlyLimit = amount;
  saveData(data);
}

/**
 * Get all savings goals
 */
function getSavingsGoals() {
  return getData().savingsGoals;
}

/**
 * Add a new savings goal
 * @param {Object} goal - { id, title, target, saved, icon }
 */
function addSavingsGoal(goal) {
  const data = getData();
  data.savingsGoals.push(goal);
  saveData(data);
  return goal;
}

/**
 * Update savings goal (e.g., add money to it)
 * @param {string} id - Goal ID
 * @param {Object} updates - Fields to update
 */
function updateSavingsGoal(id, updates) {
  const data = getData();
  const index = data.savingsGoals.findIndex(g => g.id === id);
  if (index !== -1) {
    data.savingsGoals[index] = { ...data.savingsGoals[index], ...updates };
    saveData(data);
  }
}

/**
 * Delete a savings goal
 * @param {string} id - Goal ID
 */
function deleteSavingsGoal(id) {
  const data = getData();
  data.savingsGoals = data.savingsGoals.filter(g => g.id !== id);
  saveData(data);
}

/**
 * Get/set theme preference
 */
function getTheme() {
  return getData().theme || 'light';
}

function setTheme(theme) {
  const data = getData();
  data.theme = theme;
  saveData(data);
}

/**
 * Generate a unique ID for new items
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

/**
 * Load demo data (only if no data exists yet)
 */
function loadDemoDataIfEmpty() {
  const data = getData();
  if (data.transactions.length === 0) {
  // Demo data will be loaded from demo-data.js
    if (typeof DEMO_DATA !== 'undefined') {
      saveData({ ...data, ...DEMO_DATA });
      return true;
    }
  }
  return false;
}

/**
 * Clear all data (reset app)
 */
function clearAllData() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Export transactions as CSV string
 */
function exportTransactionsCSV() {
  const transactions = getTransactions();
  const headers = ['Title', 'Amount (LKR)', 'Category', 'Type', 'Date'];
  const rows = transactions.map(t => [
    `"${t.title}"`,
    t.amount,
    t.category,
    t.type,
    t.date
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}

/**
 * Download CSV file
 */
function downloadCSV() {
  const csv = exportTransactionsCSV();
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `coincey-transactions-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Transactions exported to CSV!', 'success');
}
