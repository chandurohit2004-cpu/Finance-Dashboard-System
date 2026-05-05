import { getDoc, doc } from 'firebase/firestore';
import db from '../config/firebase.js';

export const authMiddleware = async (req, res, next) => {
  const userId = req.headers['x-user-id'];

  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized: Missing X-User-Id header' });
  }

  try {
    const firestore = db.default || db;
    const docRef = doc(firestore, 'users', String(userId));
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return res.status(401).json({ error: 'Unauthorized: User not found' });
    }

    const user = { id: docSnap.id, ...docSnap.data() };

    if (user.status !== 'ACTIVE') {
      return res.status(403).json({ error: 'Forbidden: User account is inactive' });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
