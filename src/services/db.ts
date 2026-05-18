import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  addDoc, 
  serverTimestamp,
  onSnapshot,
  DocumentData,
  QueryConstraint
} from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { Business, Service, Appointment, Review } from '../types';

// Generic CRUD helpers with error handling
export const dbService = {
  async get<T>(collectionPath: string, id: string): Promise<T | null> {
    try {
      const docRef = doc(db, collectionPath, id);
      const snap = await getDoc(docRef);
      return snap.exists() ? { id: snap.id, ...snap.data() } as T : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `${collectionPath}/${id}`);
      return null;
    }
  },

  async list<T>(collectionPath: string, constraints: QueryConstraint[] = []): Promise<T[]> {
    try {
      const colRef = collection(db, collectionPath);
      const q = query(colRef, ...constraints);
      const snap = await getDocs(q);
      return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }) as T);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, collectionPath);
      return [];
    }
  },

  async create<T>(collectionPath: string, data: any, id?: string): Promise<string> {
    try {
      if (id) {
        const docRef = doc(db, collectionPath, id);
        await setDoc(docRef, { ...data, createdAt: Date.now() });
        return id;
      } else {
        const colRef = collection(db, collectionPath);
        const docRef = await addDoc(colRef, { ...data, createdAt: Date.now() });
        return docRef.id;
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, collectionPath);
      throw error;
    }
  },

  async update(collectionPath: string, id: string, data: any): Promise<void> {
    try {
      const docRef = doc(db, collectionPath, id);
      await updateDoc(docRef, { ...data, updatedAt: Date.now() });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${collectionPath}/${id}`);
    }
  },

  async delete(collectionPath: string, id: string): Promise<void> {
    try {
      const docRef = doc(db, collectionPath, id);
      await deleteDoc(docRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${collectionPath}/${id}`);
    }
  },

  subscribe<T>(collectionPath: string, constraints: QueryConstraint[], callback: (data: T[]) => void) {
    const colRef = collection(db, collectionPath);
    const q = query(colRef, ...constraints);
    return onSnapshot(q, (snap) => {
      callback(snap.docs.map(doc => ({ id: doc.id, ...doc.data() }) as T));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, collectionPath);
    });
  }
};

// Business specific services
export const businessService = {
  getAll: () => dbService.list<Business>('businesses', [orderBy('createdAt', 'desc')]),
  getByCategory: (category: string) => dbService.list<Business>('businesses', [where('category', '==', category)]),
  getById: (id: string) => dbService.get<Business>('businesses', id),
  getOwnerBusinesses: (ownerId: string) => dbService.list<Business>('businesses', [where('ownerId', '==', ownerId)]),
  
  getServices: (businessId: string) => dbService.list<Service>(`businesses/${businessId}/services`),
  getAppointments: (businessId: string) => dbService.list<Appointment>(`businesses/${businessId}/appointments`, [orderBy('startTime', 'asc')]),
  getReviews: (businessId: string) => dbService.list<Review>(`businesses/${businessId}/reviews`, [orderBy('createdAt', 'desc')]),
};
