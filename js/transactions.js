/**
 * CoinCey - Transactions Page Logic
 * Add, edit, delete, search, and filter transactions.
 */

let currentFilter = 'all';
let currentSearch = '';

document.addEventListener('DOMContentLoaded', () => {
  renderTransactions();
  setupTransactionForm();
  setupSearchAndFilter();
});

/**
 * Render all transactions with current filters
 */
function renderTransactions() {
  let transactions = getTransactions();

  // Apply type filter
  if (currentFilter !== 'all') {
    transactions = transactions.filter(t => t.type === currentFilter);
  }

  // Apply search filter
  if (currentSearch) {
    const search = currentSearch.toLowerCase();
    transactions = transactions.filter(t =>
      t.title.toLowerCase().includes(search) ||
      t.category.toLowerCase().includes(search)
    );
  }

  const container = document.getElementById('transactionsList');
  const countEl = document.getElementById('transactionCount');

  if (countEl) countEl.textContent = transactions.length;

  if (!container) return;

  if (transactions.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-receipt"></i>
        <h3>No transactions found</h3>
        <p>${currentSearch ? 'Try a different search term.' : 'Add your first transaction!'}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = transactions
    .map(t => createTransactionHTML(t, true))
    .join('');
}

/**
 * Setup the add transaction form
 */
function setupTransactionForm() {
  const form = document.getElementById('transactionForm');
  const typeBtns = document.querySelectorAll('.type-toggle-btn');
  const categorySelect = document.getElementById('txCategory');
  const dateInput = document.getElementById('txDate');

  if (!form) return;

  // Set default date to today
  if (dateInput) dateInput.value = getTodayDate();

  // Populate categories (default: expense)
  if (categorySelect) populateCategorySelect(categorySelect, 'expense');

  // Transaction type toggle
  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.type;
      if (categorySelect) populateCategorySelect(categorySelect, type);
    });
  });

  // Set expense as default active
  typeBtns.forEach(btn => {
    if (btn.dataset.type === 'expense') btn.classList.add('active');
  });

  // Form submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const activeType = document.querySelector('.type-toggle-btn.active');
    const type = activeType ? activeType.dataset.type : 'expense';

    const transaction = {
      id: generateId(),
      title: document.getElementById('txTitle').value.trim(),
      amount: parseFloat(document.getElementById('txAmount').value),
      category: document.getElementById('txCategory').value,
      date: document.getElementById('txDate').value,
      type: type
    };

  // Basic validation
    if (!transaction.title || !transaction.amount || transaction.amount <= 0) {
      showToast('Please fill in all fields with valid values.', 'error');
      return;
    }

    addTransaction(transaction);
    showToast(`${type === 'income' ? 'Income' : 'Expense'} added successfully!`, 'success');

    // Reset form
    form.reset();
    if (dateInput) dateInput.value = getTodayDate();
    typeBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.type === 'expense') btn.classList.add('active');
    });
    if (categorySelect) populateCategorySelect(categorySelect, 'expense');

    closeModal('addTransactionModal');
    renderTransactions();
  });
}

/**
 * Setup search and filter controls
 */
function setupSearchAndFilter() {
  const searchInput = document.getElementById('searchInput');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const exportBtn = document.getElementById('exportBtn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      renderTransactions();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTransactions();
    });
  });

  if (exportBtn) {
    exportBtn.addEventListener('click', downloadCSV);
  }
}

/**
 * Delete a transaction (called from HTML onclick)
 */
function deleteTransactionHandler(id) {
  if (confirm('Are you sure you want to delete this transaction?')) {
    deleteTransaction(id);
    showToast('Transaction deleted.', 'success');
    renderTransactions();
  }
}

/**
 * Edit transaction - opens modal with pre-filled data
 */
function editTransaction(id) {
  const transactions = getTransactions();
  const tx = transactions.find(t => t.id === id);
  if (!tx) return;

  document.getElementById('editTxId').value = tx.id;
  document.getElementById('editTxTitle').value = tx.title;
  document.getElementById('editTxAmount').value = tx.amount;
  document.getElementById('editTxDate').value = tx.date;

  const categorySelect = document.getElementById('editTxCategory');
  populateCategorySelect(categorySelect, tx.type);
  categorySelect.value = tx.category;

  // Set type toggle
  document.querySelectorAll('.edit-type-toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.type === tx.type);
  });

  openModal('editTransactionModal');
}

/**
 * Save edited transaction
 */
function saveEditedTransaction(e) {
  e.preventDefault();

  const id = document.getElementById('editTxId').value;
  const activeType = document.querySelector('.edit-type-toggle-btn.active');
  const type = activeType ? activeType.dataset.type : 'expense';

  updateTransaction(id, {
    title: document.getElementById('editTxTitle').value.trim(),
    amount: parseFloat(document.getElementById('editTxAmount').value),
    category: document.getElementById('editTxCategory').value,
    date: document.getElementById('editTxDate').value,
    type: type
  });

  showToast('Transaction updated!', 'success');
  closeModal('editTransactionModal');
  renderTransactions();
}

// Setup edit form when DOM loads
document.addEventListener('DOMContentLoaded', () => {
  const editForm = document.getElementById('editTransactionForm');
  if (editForm) editForm.addEventListener('submit', saveEditedTransaction);

  // Edit type toggle
  document.querySelectorAll('.edit-type-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.edit-type-toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const categorySelect = document.getElementById('editTxCategory');
      if (categorySelect) populateCategorySelect(categorySelect, btn.dataset.type);
    });
  });
});
