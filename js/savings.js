/**
 * CoinCey - Savings Goals Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  renderSavingsGoals();
  setupGoalForm();
  setupAddMoneyForms();
});

/**
 * Render all savings goals
 */
function renderSavingsGoals() {
  const goals = getSavingsGoals();
  const container = document.getElementById('savingsGoalsList');
  const totalEl = document.getElementById('totalSaved');

  if (totalEl) {
    const total = calculateTotalSavings(goals);
    animateCounter(totalEl, total);
  }

  if (!container) return;

  if (goals.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-piggy-bank"></i>
        <h3>No savings goals yet</h3>
        <p>Create your first goal to start saving!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = goals.map(goal => {
    const percent = goal.target > 0 ? Math.min((goal.saved / goal.target) * 100, 100) : 0;
    return `
      <div class="goal-card">
        <div class="goal-header">
          <div>
            <div class="goal-icon"><i class="fa-solid ${goal.icon || 'fa-piggy-bank'}"></i></div>
            <div class="goal-title">${goal.title}</div>
            <div class="goal-target">Target: ${formatCurrency(goal.target)}</div>
          </div>
          <button class="btn-icon" onclick="deleteGoalHandler('${goal.id}')" title="Delete goal">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
        <div class="goal-progress-text">
          <span class="saved">${formatCurrency(goal.saved)} saved</span>
          <span>${percent.toFixed(0)}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${percent}%; background: linear-gradient(90deg, var(--savings-color), #a78bfa);"></div>
        </div>
        <div class="goal-actions">
          <button class="btn btn-sm btn-primary" onclick="openAddMoneyModal('${goal.id}')">
            <i class="fa-solid fa-plus"></i> Add Money
          </button>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Setup create goal form
 */
function setupGoalForm() {
  const form = document.getElementById('goalForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const goal = {
      id: generateId(),
      title: document.getElementById('goalTitle').value.trim(),
      target: parseFloat(document.getElementById('goalTarget').value),
      saved: parseFloat(document.getElementById('goalSaved').value) || 0,
      icon: document.getElementById('goalIcon').value
    };

    if (!goal.title || !goal.target || goal.target <= 0) {
      showToast('Please enter a valid goal name and target amount.', 'error');
      return;
    }

    addSavingsGoal(goal);
    showToast(`Goal "${goal.title}" created!`, 'success');
    form.reset();
    closeModal('addGoalModal');
    renderSavingsGoals();
  });
}

/**
 * Open add money modal for a specific goal
 */
function openAddMoneyModal(goalId) {
  document.getElementById('addMoneyGoalId').value = goalId;
  document.getElementById('addMoneyAmount').value = '';
  openModal('addMoneyModal');
}

/**
 * Setup add money form
 */
function setupAddMoneyForms() {
  const form = document.getElementById('addMoneyForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const goalId = document.getElementById('addMoneyGoalId').value;
    const amount = parseFloat(document.getElementById('addMoneyAmount').value);
    const goals = getSavingsGoals();
    const goal = goals.find(g => g.id === goalId);

    if (!goal || !amount || amount <= 0) {
      showToast('Please enter a valid amount.', 'error');
      return;
    }

    updateSavingsGoal(goalId, { saved: goal.saved + amount });
    showToast(`${formatCurrency(amount)} added to "${goal.title}"!`, 'success');
    closeModal('addMoneyModal');
    renderSavingsGoals();
  });
}

/**
 * Delete a savings goal
 */
function deleteGoalHandler(id) {
  if (confirm('Are you sure you want to delete this savings goal?')) {
    deleteSavingsGoal(id);
    showToast('Savings goal deleted.', 'success');
    renderSavingsGoals();
  }
}
