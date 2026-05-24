/**
 * CoinCey - Demo Data
 * Sample transactions and savings goals for first-time preview.
 * Loaded automatically when the app has no saved data.
 */

const DEMO_DATA = {
  transactions: [
    {
      id: 'demo1',
      title: 'Monthly Salary',
      amount: 85000,
      category: 'Salary',
      date: '2026-05-01',
      type: 'income'
    },
    {
      id: 'demo2',
      title: 'Freelance Web Project',
      amount: 25000,
      category: 'Freelance',
      date: '2026-05-10',
      type: 'income'
    },
    {
      id: 'demo3',
      title: 'Grocery Shopping - Keells',
      amount: 8500,
      category: 'Food',
      date: '2026-05-05',
      type: 'expense'
    },
    {
      id: 'demo4',
      title: 'Uber Rides',
      amount: 3200,
      category: 'Transport',
      date: '2026-05-08',
      type: 'expense'
    },
    {
      id: 'demo5',
      title: 'Electricity Bill - CEB',
      amount: 4500,
      category: 'Bills',
      date: '2026-05-12',
      type: 'expense'
    },
    {
      id: 'demo6',
      title: 'Online Course - Udemy',
      amount: 5500,
      category: 'Education',
      date: '2026-05-15',
      type: 'expense'
    },
    {
      id: 'demo7',
      title: 'Clothing - Odel',
      amount: 12000,
      category: 'Shopping',
      date: '2026-05-18',
      type: 'expense'
    },
    {
      id: 'demo8',
      title: 'Netflix Subscription',
      amount: 1500,
      category: 'Entertainment',
      date: '2026-05-20',
      type: 'expense'
    },
    {
      id: 'demo9',
      title: 'Lunch - Cafe Kumbuk',
      amount: 2800,
      category: 'Food',
      date: '2026-05-22',
      type: 'expense'
    },
    {
      id: 'demo10',
      title: 'Bus Pass - Monthly',
      amount: 2000,
      category: 'Transport',
      date: '2026-05-03',
      type: 'expense'
    },
    {
      id: 'demo11',
      title: 'Water Bill',
      amount: 1200,
      category: 'Bills',
      date: '2026-05-14',
      type: 'expense'
    },
    {
      id: 'demo12',
      title: 'Cinema - Liberty Plaza',
      amount: 3500,
      category: 'Entertainment',
      date: '2026-05-19',
      type: 'expense'
    },
    {
      id: 'demo13',
      title: 'Savings Transfer',
      amount: 10000,
      category: 'Savings',
      date: '2026-05-02',
      type: 'income'
    },
    {
      id: 'demo14',
      title: 'Phone Bill - Dialog',
      amount: 2500,
      category: 'Bills',
      date: '2026-05-07',
      type: 'expense'
    },
    {
      id: 'demo15',
      title: 'Street Food - Galle Face',
      amount: 1500,
      category: 'Food',
      date: '2026-05-23',
      type: 'expense'
    }
  ],

  budget: {
    monthlyLimit: 60000
  },

  savingsGoals: [
    {
      id: 'goal1',
      title: 'New Laptop',
      target: 250000,
      saved: 85000,
      icon: 'fa-laptop'
    },
    {
      id: 'goal2',
      title: 'Vacation to Ella',
      target: 80000,
      saved: 32000,
      icon: 'fa-plane'
    },
    {
      id: 'goal3',
      title: 'Emergency Fund',
      target: 500000,
      saved: 150000,
      icon: 'fa-shield-heart'
    }
  ],

  theme: 'light',
  user: {
    name: 'Demo User',
    email: 'demo@coincey.lk'
  }
};
