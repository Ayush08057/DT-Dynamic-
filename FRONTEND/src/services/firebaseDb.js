import { db } from '../config/firebase.js';
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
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
      if (snapshot.empty) return [];
      return snapshot.docs.map(d => ({ _id: d.id, ...d.data() }));
    } catch (err) {
      console.warn('[Firebase Firestore] Error fetching products:', err.message);
      return null;
    }
  },

  /**
   * Create or save a product in Cloud Firestore
   */
  async createProduct(productData) {
    try {
      const id = productData._id || `prod_${Date.now()}`;
      const cleanData = JSON.parse(JSON.stringify({ ...productData, _id: id }));
      // Guard against Firestore 1 MiB document size limit on base64 images
      if (cleanData.image && cleanData.image.length > 700000) {
        cleanData.image = '/images/hero-slide-tv-flagship-panoramic.webp';
      }
      if (cleanData.images?.primary && cleanData.images.primary.length > 700000) {
        cleanData.images.primary = '/images/hero-slide-tv-flagship-panoramic.webp';
      }
      await setDoc(doc(db, 'products', id), {
        ...cleanData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { success: true, product: { ...cleanData, _id: id } };
    } catch (err) {
      console.warn('[Firebase Firestore] Error creating product:', err.message);
      return { success: false, error: err.message };
    }
  },

  /**
   * Update a product (or seed product override) in Cloud Firestore
   */
  async updateProduct(id, updates) {
    try {
      const cleanUpdates = JSON.parse(JSON.stringify(updates));
      await setDoc(
        doc(db, 'products', id),
        { ...cleanUpdates, _id: id, updatedAt: serverTimestamp() },
        { merge: true }
      );
      return { success: true };
    } catch (err) {
      console.warn('[Firebase Firestore] Error updating product:', err.message);
      return { success: false, error: err.message };
    }
  },

  /**
   * Delete a product from Cloud Firestore
   */
  async deleteProduct(id) {
    try {
      await deleteDoc(doc(db, 'products', id));
      return { success: true };
    } catch (err) {
      console.warn('[Firebase Firestore] Error deleting product:', err.message);
      return { success: false, error: err.message };
    }
  },

  /**
   * Save registered customer details to Cloud Firestore
   */
  async saveCustomer(customerData) {
    try {
      const id = customerData.id || `cust_${Date.now()}`;
      const cleanData = JSON.parse(JSON.stringify({ ...customerData, id }));
      await setDoc(doc(db, 'customers', id), {
        ...cleanData,
        createdAt: serverTimestamp()
      }, { merge: true });
      return { success: true, id };
    } catch (err) {
      console.warn('[Firebase Firestore] Error saving customer:', err.message);
      return { success: false, error: err.message };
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
