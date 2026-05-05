import db from '../config/firebase.js';
import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';

class UserRepository {
  constructor() {
    this.collectionName = 'users';
  }

  async findAll() {
    const firestore = db.default || db;
    const q = query(collection(firestore, this.collectionName), orderBy('username', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  async findById(id) {
    if (!id) return null;
    const firestore = db.default || db;
    const docRef = doc(firestore, this.collectionName, String(id));
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  }

  async findByUsername(username) {
    const firestore = db.default || db;
    const q = query(collection(firestore, this.collectionName), where('username', '==', username));
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    }
    return null;
  }

  async create(user) {
    const { username, role } = user;
    const newUser = {
      username,
      role,
      status: 'ACTIVE',
      created_at: serverTimestamp(),
      updated_at: serverTimestamp()
    };
    
    const docRef = await addDoc(collection(db, this.collectionName), newUser);
    return await this.findById(docRef.id);
  }

  async updateStatus(id, status) {
    const docRef = doc(db, this.collectionName, String(id));
    await updateDoc(docRef, {
      status,
      updated_at: serverTimestamp()
    });
    return await this.findById(id);
  }
}

export default new UserRepository();
