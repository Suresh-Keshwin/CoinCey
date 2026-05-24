/**
 * CoinCey - Main App Module
 * Shared initialization: theme, sidebar, mobile menu.
 * Include this on every inner page.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Load demo data if this is the first visit
  loadDemoDataIfEmpty();

  // Initialize theme from saved preference
  initTheme();

  // Setup sidebar navigation (highlight active page)
  initSidebar();

  // Setup mobile menu toggle
  initMobileMenu();

  // Setup theme toggle button
  initThemeToggle();
});

/**
 * Apply saved theme on page load
 */
function initTheme() {
  const theme = getTheme();
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeToggleUI(theme);
}

/**
 * Highlight the current page in sidebar navigation
 */
function initSidebar() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
}

/**
 * Mobile sidebar open/close
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (!menuToggle || !sidebar) return;

  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay?.classList.toggle('active');
  });

  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
  });
}

/**
 * Dark/Light mode toggle
 */
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const current = getTheme();
    const newTheme = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    setTheme(newTheme);
    updateThemeToggleUI(newTheme);
    showToast(`Switched to ${newTheme} mode`, 'info');
  });
}

/**
 * Update theme toggle switch visual state
 */
function updateThemeToggleUI(theme) {
  const switchEl = document.querySelector('.theme-switch');
  const icon = document.querySelector('.theme-toggle-label i');

  if (switchEl) {
    switchEl.classList.toggle('active', theme === 'dark');
  }
  if (icon) {
    icon.className = theme === 'dark'
      ? 'fa-solid fa-moon'
      : 'fa-solid fa-sun';
  }
}

/**
 * Landing page theme toggle (in navbar)
 */
function initLandingThemeToggle() {
  const btn = document.getElementById('landingThemeToggle');
  if (!btn) return;

  initTheme();

  btn.addEventListener('click', () => {
    const current = getTheme();
    const newTheme = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    setTheme(newTheme);
  });
}

// Run landing theme toggle if on landing page
if (document.getElementById('landingThemeToggle')) {
  document.addEventListener('DOMContentLoaded', initLandingThemeToggle);
}

/**
 * Open a modal by ID
 */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

/**
 * Close a modal by ID
 */
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

// Close modal when clicking overlay
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

/**
 * Generate sidebar HTML (reused across pages via copy in HTML)
 * This function is for reference - sidebar is in each HTML file
 */
function getSidebarHTML(activePage) {
  const pages = [
    { href: 'dashboard.html', icon: 'fa-chart-pie', label: 'Dashboard' },
    { href: 'transactions.html', icon: 'fa-exchange-alt', label: 'Transactions' },
    { href: 'budget.html', icon: 'fa-wallet', label: 'Budget Planner' },
    { href: 'savings.html', icon: 'fa-piggy-bank', label: 'Savings Goals' },
    { href: 'analytics.html', icon: 'fa-chart-bar', label: 'Analytics' },
    { href: 'about.html', icon: 'fa-info-circle', label: 'About' }
  ];

  return pages.map(p => `
    <a href="${p.href}" class="nav-link ${p.href === activePage ? 'active' : ''}">
      <i class="fa-solid ${p.icon}"></i>
      ${p.label}
    </a>
  `).join('');
}
