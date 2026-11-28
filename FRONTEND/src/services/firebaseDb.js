import { db } from '../config/firebase.js';
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp
} from 'firebase/firestore';

/**
 * High-Performance Firebase Firestore Data Layer for DT Dynamic Electronics
 */
export const firebaseDb = {
  /**
   * Test the live connection to Cloud Firestore
   */
  async testConnection() {
    try {
      const pingRef = collection(db, '_connection_test');
      const snap = await getDocs(query(pingRef, limit(1)));
      return { success: true, message: 'Connected to Cloud Firestore', count: snap.docs.length };
    } catch (err) {
      return { success: false, error: err.code || err.message };
    }
  },

  /**
   * Save a newly placed customer order directly to Cloud Firestore
   */
  async saveOrder(orderData) {
    try {
      const orderRef = await addDoc(collection(db, 'orders'), {
        ...orderData,
        createdAt: serverTimestamp(),
        source: 'storefront_web'
      });
      return { success: true, orderId: orderRef.id };
    } catch (err) {
      console.warn('[Firebase Firestore] Could not sync order to cloud:', err.message);
      return { success: false, error: err.message };
    }
  },

  /**
   * Fetch customer orders by email or user ID
   */
  async getOrders(emailOrUserId) {
    try {
      const q = query(
        collection(db, 'orders'),
        where('customerInfo.email', '==', emailOrUserId),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
      console.warn('[Firebase Firestore] Error fetching orders:', err.message);
      return [];
    }
  },

  /**
   * Sync a product to the Cloud Firestore 'products' collection
   */
  async syncProduct(product) {
    try {
      const docId = product._id || product.slug || product.modelNumber;
      await setDoc(doc(db, 'products', docId), {
        ...product,
        updatedAt: serverTimestamp()
      }, { merge: true });
      return { success: true, id: docId };
    } catch (err) {
      console.warn(`[Firebase Firestore] Error syncing product ${product.modelNumber}:`, err.message);
      return { success: false, error: err.message };
    }
  },

  /**
   * Fetch all active products from Cloud Firestore
   */
  async getProducts() {
    try {
      const snapshot = await getDocs(collection(db, 'products'));
      if (snapshot.empty) return null;
      return snapshot.docs.map(d => ({ _id: d.id, ...d.data() }));
    } catch (err) {
      console.warn('[Firebase Firestore] Using local fallback catalog:', err.message);
      return null;
    }
  },

  /**
   * Save customer inquiries or support requests
   */
  async saveInquiry(inquiryData) {
    try {
      const docRef = await addDoc(collection(db, 'inquiries'), {
        ...inquiryData,
        createdAt: serverTimestamp()
      });
      return { success: true, id: docRef.id };
    } catch (err) {
      console.warn('[Firebase Firestore] Error saving inquiry:', err.message);
      return { success: false, error: err.message };
    }
  }
};

export default firebaseDb;
