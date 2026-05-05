import 'dotenv/config';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  addDoc, 
  getDocs, 
  query, 
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seed() {
  console.log('🚀 Starting Firebase Seeding...');

  // 1. Seed Users
  const users = [
    { id: '1', username: 'admin_user', role: 'ADMIN', status: 'ACTIVE' },
    { id: '2', username: 'analyst_user', role: 'ANALYST', status: 'ACTIVE' },
    { id: '3', username: 'viewer_user', role: 'VIEWER', status: 'ACTIVE' }
  ];

  for (const user of users) {
    const { id, ...userData } = user;
    await setDoc(doc(db, 'users', id), {
      ...userData,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp()
    });
    console.log(`✅ Seeded user: ${user.username}`);
  }

  // 2. Seed Sample Records
  const records = [
    { user_id: '1', amount: 5000, type: 'INCOME', category: 'Salary', date: '2026-03-01', notes: 'Monthly Salary' },
    { user_id: '1', amount: 1200, type: 'INCOME', category: 'Freelance', date: '2026-03-15', notes: 'Web Design Project' },
    { user_id: '1', amount: 45, type: 'EXPENSE', category: 'Food', date: '2026-03-16', notes: 'Lunch' },
    { user_id: '1', amount: 800, type: 'EXPENSE', category: 'Rent', date: '2026-03-05', notes: 'Appartment rent' },
    { user_id: '1', amount: 150, type: 'EXPENSE', category: 'Utilities', date: '2026-03-10', notes: 'Electricity & Water' },
    { user_id: '1', amount: 60, type: 'EXPENSE', category: 'Transport', date: '2026-03-12', notes: 'Gas' },
    { user_id: '1', amount: 200, type: 'EXPENSE', category: 'Shopping', date: '2026-03-18', notes: 'Clothes' },
    { user_id: '1', amount: 3000, type: 'INCOME', category: 'Equity', date: '2026-04-01', notes: 'Dividends' },
    { user_id: '1', amount: 50, type: 'EXPENSE', category: 'Food', date: '2026-04-02', notes: 'Dinner' },
    { user_id: '1', amount: 20, type: 'EXPENSE', category: 'Entertainment', date: '2026-04-03', notes: 'Movie' },
    { user_id: '1', amount: 400, type: 'EXPENSE', category: 'Subscription', date: '2026-04-04', notes: 'Cloud Services' },
    { user_id: '1', amount: 100, type: 'EXPENSE', category: 'Health', date: '2026-04-05', notes: 'Pharmacy' }
  ];

  for (const record of records) {
    await addDoc(collection(db, 'financial_records'), {
      ...record,
      is_deleted: 0,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp()
    });
  }
  console.log(`✅ Seeded ${records.length} financial records.`);
  
  console.log('✨ Seeding complete!');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
