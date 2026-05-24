/**
 * CoinCey - Optional Firebase Integration (Future)
 * ================================================
 * This file is a placeholder for future cloud storage.
 * Currently, CoinCey uses localStorage (see storage.js).
 *
 * To add Firebase later:
 * 1. Create a project at https://console.firebase.google.com
 * 2. Add your Firebase config below
 * 3. Include Firebase SDK scripts in your HTML
 * 4. Replace localStorage calls with Firebase Firestore calls
 */

// Uncomment and fill in when ready to use Firebase:
/*
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Example: Save transactions to Firestore
async function saveTransactionsToCloud(transactions) {
  const userId = firebase.auth().currentUser?.uid;
  if (!userId) return;
  await db.collection('users').doc(userId).set({ transactions }, { merge: true });
}

// Example: Load transactions from Firestore
async function loadTransactionsFromCloud() {
  const userId = firebase.auth().currentUser?.uid;
  if (!userId) return [];
  const doc = await db.collection('users').doc(userId).get();
  return doc.data()?.transactions || [];
}
*/

console.log('CoinCey: Using localStorage. Firebase module ready for future integration.');
