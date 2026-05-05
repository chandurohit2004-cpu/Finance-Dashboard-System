import 'dotenv/config';
import { db } from './src/config/firebase.js';
import { collection, addDoc, getDocs, deleteDoc, doc, query, where } from 'firebase/firestore';

async function verify() {
  console.log('--- Firebase Verification ---');
  try {
    // 1. Test Create
    console.log('Testing Create...');
    const testDoc = {
      username: 'test_user',
      role: 'TEST',
      status: 'ACTIVE',
      created_at: new Date()
    };
    const docRef = await addDoc(collection(db, 'users'), testDoc);
    console.log('✅ Created test user with ID:', docRef.id);

    // 2. Test Read
    console.log('Testing Read...');
    const q = query(collection(db, 'users'), where('username', '==', 'test_user'));
    const snapshot = await getDocs(q);
    console.log(`✅ Found ${snapshot.size} test user(s).`);

    // 3. Test Delete (Cleanup)
    console.log('Cleaning up test data...');
    for (const d of snapshot.docs) {
      await deleteDoc(doc(db, 'users', d.id));
    }
    console.log('✅ Test data cleaned up.');

    console.log('\n--- SUCCESS: Firebase is correctly connected and configured! ---');
  } catch (err) {
    console.error('\n❌ Firebase Verification Failed:');
    console.error(err.message);
    if (err.message.includes('permission-denied')) {
      console.warn('NOTE: Check your Firestore Security Rules. Ensure they allow read/write.');
    }
    process.exit(1);
  }
}

verify();
