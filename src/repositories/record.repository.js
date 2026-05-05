import db from '../config/firebase.js';
import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  limit as fsLimit
} from 'firebase/firestore';

class RecordRepository {
  constructor() {
    this.collectionName = 'financial_records';
  }

  async findAll(filters = {}) {
    // ESM/CommonJS Bundler Interop: Handle potential .default wrapper
    const firestore = db.default || db;
    
    // Simplified query to avoid index requirements
    const q = query(collection(firestore, this.collectionName), where('is_deleted', '==', 0));
    
    const snapshot = await getDocs(q);
    let records = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    // In-memory filtering
    if (filters.type) {
      records = records.filter(r => r.type === filters.type);
    }
    if (filters.category) {
      records = records.filter(r => r.category === filters.category);
    }
    if (filters.startDate) {
      records = records.filter(r => r.date >= filters.startDate);
    }
    if (filters.endDate) {
      records = records.filter(r => r.date <= filters.endDate);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      records = records.filter(r => 
        (r.category && r.category.toLowerCase().includes(search)) || 
        (r.notes && r.notes.toLowerCase().includes(search))
      );
    }

    // In-memory sorting (DESC by date)
    records.sort((a, b) => b.date.localeCompare(a.date));

    return records;
  }

  async findById(id) {
    if (!id) return null;
    const firestore = db.default || db;
    const docRef = doc(firestore, this.collectionName, String(id));
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists() && docSnap.data().is_deleted === 0) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  }

  async findDeletedById(id) {
    if (!id) return null;
    const docRef = doc(db, this.collectionName, String(id));
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists() && docSnap.data().is_deleted === 1) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  }

  async create(record) {
    const { user_id, amount, type, category, date, notes } = record;
    const newRecord = {
      user_id: String(user_id),
      amount: Number(amount),
      type,
      category,
      date,
      notes: notes || '',
      is_deleted: 0,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp()
    };
    
    const firestore = db.default || db;
    const docRef = await addDoc(collection(firestore, this.collectionName), newRecord);
    return await this.findById(docRef.id);
  }

  async update(id, updates) {
    const docRef = doc(db, this.collectionName, String(id));
    
    const cleanUpdates = { ...updates };
    delete cleanUpdates.id;
    cleanUpdates.updated_at = serverTimestamp();
    
    try {
      await updateDoc(docRef, cleanUpdates);
      // We still fetch once to return the updated object for the UI
      return await this.findById(id);
    } catch (error) {
      if (error.code === 'not-found') throw new Error('Record not found');
      throw error;
    }
  }

  async softDelete(id) {
    console.log(`🗑️ Soft-deleting record (Firestore ID: ${id})...`);
    const docRef = doc(db, this.collectionName, String(id));
    try {
      await updateDoc(docRef, {
        is_deleted: 1,
        updated_at: serverTimestamp()
      });
      console.log(`✅ Record ${id} moved to Trash.`);
      return true;
    } catch (error) {
      if (error.code === 'not-found') throw new Error('Record not found');
      throw error;
    }
  }

  async findAllDeleted() {
    const q = query(
      collection(db, this.collectionName), 
      where('is_deleted', '==', 1)
    );
    const snapshot = await getDocs(q);
    const records = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    // In-memory sorting (DESC by date)
    records.sort((a, b) => b.date.localeCompare(a.date));
    
    return records;
  }

  async restore(id) {
    const docRef = doc(db, this.collectionName, String(id));
    await updateDoc(docRef, {
      is_deleted: 0,
      updated_at: serverTimestamp()
    });
    return await this.findById(id);
  }

  async hardDelete(id) {
    console.log(`☢️ Hard-deleting record (Firestore ID: ${id})...`);
    const docRef = doc(db, this.collectionName, String(id));
    await deleteDoc(docRef);
    console.log(`✅ Record ${id} permanently deleted.`);
    return true;
  }
}

export default new RecordRepository();
