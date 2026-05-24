# CoinCey 💰

**Smart Budgeting for Everyday Sri Lankans**

CoinCey is a modern, beginner-friendly personal finance web app built with HTML, CSS, and JavaScript. Track income, expenses, savings goals, and monthly budgets — all in Sri Lankan Rupees (LKR).

![CoinCey](https://img.shields.io/badge/Currency-LKR-teal?style=flat-square)
![Tech](https://img.shields.io/badge/Tech-HTML%20%7C%20CSS%20%7C%20JS-blue?style=flat-square)
![Storage](https://img.shields.io/badge/Storage-localStorage-green?style=flat-square)

---

## Features

- **Dashboard** — Total balance, income, expenses, savings, budget progress, recent transactions
- **Transactions** — Add/edit/delete income & expenses with categories
- **Budget Planner** — Set monthly LKR budget with alerts when exceeded
- **Savings Goals** — Create goals with progress bars (Laptop, Vacation, Emergency Fund, etc.)
- **Analytics** — Pie chart (expenses by category) & bar chart (monthly spending) via Chart.js
- **Dark/Light Mode** — Toggle theme, saved to localStorage
- **Search & Filter** — Find transactions by title or category
- **Export CSV** — Download transaction history
- **Login UI** — Simple sign-in design (guest mode available)
- **Toast Notifications** — Success, error, and warning messages
- **Animated Counters** — Smooth number animations on dashboard
- **Responsive Design** — Works on desktop and mobile

---

## Project Structure

```
CoinCey Project/
├── index.html              # Landing page
├── login.html              # Login UI
├── dashboard.html          # Main dashboard
├── transactions.html       # Add & manage transactions
├── budget.html             # Monthly budget planner
├── savings.html            # Savings goals
├── analytics.html          # Charts & analytics
├── about.html              # About page
├── css/
│   ├── variables.css       # Theme colors (edit these!)
│   ├── base.css            # Reset & base styles
│   ├── components.css      # Buttons, cards, forms, toasts
│   ├── layout.css          # Sidebar & page layout
│   └── styles.css          # Main stylesheet (imports all + page styles)
├── js/
│   ├── storage.js          # localStorage save/load functions
│   ├── utils.js            # Currency format, toasts, calculations
│   ├── demo-data.js        # Sample demo data (auto-loaded on first visit)
│   ├── app.js              # Theme toggle, sidebar, shared init
│   ├── dashboard.js        # Dashboard page logic
│   ├── transactions.js     # Transactions page logic
│   ├── budget.js           # Budget planner logic
│   ├── savings.js          # Savings goals logic
│   ├── charts.js           # Chart.js pie & bar charts
│   ├── analytics.js        # Analytics page logic
│   └── firebase-config.js  # Optional Firebase placeholder (future)
└── README.md
```

---

## Quick Start

### Option 1: Open Directly in Browser

1. Download or clone this project folder
2. Open `index.html` in Chrome, Firefox, or Edge
3. Click **Get Started** to open the dashboard with demo data

### Option 2: Use VS Code Live Server (Recommended)

1. Open the project folder in **VS Code**
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**
4. The app opens at `http://127.0.0.1:5500`

### Option 3: Python Local Server

```bash
# Navigate to project folder, then run:
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

---

## How to Use

1. **First Visit** — Demo data loads automatically (15 sample transactions, 3 savings goals)
2. **Dashboard** — See your financial overview at a glance
3. **Add Transaction** — Go to Transactions → Add Transaction → fill in details
4. **Set Budget** — Budget Planner → enter your monthly limit in LKR
5. **Create Goals** — Savings Goals → New Goal → track progress
6. **View Charts** — Analytics page shows spending breakdown
7. **Export Data** — Transactions → Export CSV
8. **Toggle Theme** — Click Dark Mode in the sidebar footer

---

## Categories

| Expense Categories | Income Categories |
|---|---|
| Food | Salary |
| Transport | Freelance |
| Bills | Savings |
| Education | Other |
| Shopping | |
| Entertainment | |
| Other | |

---

## Customization for Beginners

### Change Colors
Edit `css/variables.css` — change `--primary`, `--accent`, etc.

### Change Default Budget
Edit `js/storage.js` → `DEFAULT_DATA.budget.monthlyLimit`

### Add New Categories
Edit `js/utils.js` → `CATEGORIES`, `INCOME_CATEGORIES`, `EXPENSE_CATEGORIES`

### Reset All Data
Open browser DevTools (F12) → Console → run:
```javascript
localStorage.removeItem('coincey_data');
location.reload();
```

---

## Data Storage

All data is stored in your browser's **localStorage** under the key `coincey_data`. Nothing is sent to any server. Your data stays on your device.

Data structure:
```json
{
  "transactions": [],
  "budget": { "monthlyLimit": 60000 },
  "savingsGoals": [],
  "theme": "light",
  "user": { "name": "Guest User", "email": "" }
}
```

---

## Optional: Firebase Integration

See `js/firebase-config.js` for a commented template to add cloud storage later. No backend is required for the current version.

---

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- [Chart.js](https://www.chartjs.org/) — Charts
- [Font Awesome 6](https://fontawesome.com/) — Icons
- [Google Fonts — Inter](https://fonts.google.com/specimen/Inter)
- localStorage — Data persistence

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

---

## License

Free to use for learning and personal projects. Built for Sri Lankan students and developers learning web development.

---

**CoinCey** — *Smart Budgeting for Everyday Sri Lankans* 🇱🇰
