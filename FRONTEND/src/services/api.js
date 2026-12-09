import axios from 'axios';
import { seedProducts, seedCategories } from '../../../BACKEND/data/seedProducts.js';
import { firebaseDb } from './firebaseDb.js';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

const client = axios.create({
  baseURL: API_BASE,
  timeout: 3500,
  headers: {
    'Content-Type': 'application/json'
  }
});

let cachedFirestoreProducts = null;
let cachedFirestoreAt = 0;
const getCachedFirestoreProducts = async () => {
  if (cachedFirestoreProducts && Date.now() - cachedFirestoreAt < 60000) {
    return cachedFirestoreProducts;
  }
  const fresh = ((await firebaseDb.getProducts()) || []).filter(
    p => p && p._id && p.name && (Number(p.sellingPrice) > 0 || Number(p.mrp) > 0)
  );
  cachedFirestoreProducts = fresh;
  cachedFirestoreAt = Date.now();
  return fresh;
};
const invalidateFirestoreCache = () => {
  cachedFirestoreProducts = null;
  cachedFirestoreAt = 0;
};

const hashPassword = async (plain) => {
  try {
    const data = new TextEncoder().encode(String(plain || ''));
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return String(plain || '');
  }
};

// Interceptor for auth token
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('dt_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const isTVProduct = (p) =>
  p.screenSize !== undefined || /tv|television|qled|webos|google/i.test(p.category || '');

const LIVE_TV_PRICES = {
  'DT 32512': 13800,
  'DT 43512': 22275,
  'DT 43GTVQFHD': 27750,
  'DT 43WB4K': 30700,
  'DT 55QGT4K': 44500
};

// Initialize default stock state once (only the 5 specified TV models are In Stock; all others start Out of Stock)
const initializedSeedProducts = seedProducts.map(p => {
  const model = (p.modelNumber || '').trim().toUpperCase();
  if (LIVE_TV_PRICES[model] !== undefined) {
    return { ...p, sellingPrice: LIVE_TV_PRICES[model], inStock: true, stockCount: p.stockCount > 0 ? p.stockCount : 10 };
  }
  return { ...p, inStock: false, stockCount: 0 };
});

const getCustomProducts = () => {
  try {
    return JSON.parse(localStorage.getItem('dt_admin_custom_products') || '[]');
  } catch {
    return [];
  }
};

const getDeletedProductIds = () => {
  try {
    return JSON.parse(localStorage.getItem('dt_admin_deleted_products') || '[]');
  } catch {
    return [];
  }
};

const getProductOverrides = () => {
  try {
    return JSON.parse(localStorage.getItem('dt_admin_product_overrides') || '{}');
  } catch {
    return {};
  }
};

const applyProductOverride = (p) => {
  const overrides = getProductOverrides();
  return overrides[p._id] ? { ...p, ...overrides[p._id] } : p;
};

export const api = {
  // Products
  async getProducts(params = {}) {
    try {
      const res = await client.get('/products', { params });
      const backendProducts = res.data?.products || [];
      const firestoreProducts = await getCachedFirestoreProducts();
      if (firestoreProducts.length > 0 && !params.category && !params.search && !params.type) {
        const mergedMap = new Map();
        [...firestoreProducts, ...backendProducts].forEach(p => {
          if (p && p._id && !mergedMap.has(p._id)) mergedMap.set(p._id, p);
        });
        return { ...res.data, products: Array.from(mergedMap.values()) };
      }
      return res.data;
    } catch (e) {
      // Local + Firestore fallback with Admin custom products, deletions & overrides applied
      const deletedIds = getDeletedProductIds();
      const firestoreProducts = await getCachedFirestoreProducts();
      const mergedMap = new Map();
      [...firestoreProducts, ...getCustomProducts(), ...initializedSeedProducts].forEach(p => {
        if (p && p._id && !deletedIds.includes(p._id) && !mergedMap.has(p._id)) {
          mergedMap.set(p._id, p);
        }
      });
      let filtered = Array.from(mergedMap.values()).map(applyProductOverride);
      if (params.category && params.category !== 'all') {
        const cat = params.category.toLowerCase();
        if (cat === 'tv' || cat === 'television' || cat === 'televisions' || cat === 'led tv') {
          filtered = filtered.filter(p => p.screenSize !== undefined || ['google tvs', 'qled tvs', 'webos tvs', 'smart led tvs', 'led tv'].includes(p.category?.toLowerCase()));
        } else {
          filtered = filtered.filter(p => p.category?.toLowerCase().includes(cat));
        }
      }
      if (params.type) {
        const norm = params.type.toLowerCase().replace(/[\s_]+/g, '-');
        filtered = filtered.filter(p => p.type && p.type.toLowerCase().replace(/[\s_]+/g, '-') === norm);
      }
      if (params.tech) {
        filtered = filtered.filter(p => p.displayTech && p.displayTech.toLowerCase().includes(params.tech.toLowerCase()));
      }
      if (params.os) {
        filtered = filtered.filter(p => p.operatingSystem && p.operatingSystem.toLowerCase().includes(params.os.toLowerCase()));
      }
      if (params.capacity) {
        filtered = filtered.filter(p => p.capacity !== undefined && Number(p.capacity) === Number(params.capacity));
      }
      if (params.star) {
        filtered = filtered.filter(p => p.star !== undefined && Number(p.star) === Number(params.star));
      }
      if (params.size) {
        filtered = filtered.filter(p => Number(p.screenSize) === Number(params.size));
      }
      if (params.maxPrice) {
        filtered = filtered.filter(p => p.sellingPrice <= Number(params.maxPrice));
      }
      if (params.minPrice) {
        filtered = filtered.filter(p => p.sellingPrice >= Number(params.minPrice));
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.modelNumber.toLowerCase().includes(q) ||
          (p.displayTech && p.displayTech.toLowerCase().includes(q)) ||
          (p.category && p.category.toLowerCase().includes(q)) ||
          (p.type && p.type.toLowerCase().includes(q))
        );
      }
      return { success: true, count: filtered.length, products: filtered };
    }
  },

  async getProduct(slugOrId) {
    try {
      const res = await client.get(`/products/${slugOrId}`);
      if (res.data?.product) {
        return res.data;
      }
    } catch (e) {
      // Fallback to Firestore + local catalog
    }
    const firestoreProducts = ((await firebaseDb.getProducts()) || []).filter(
      p => p && p._id && p.name && (Number(p.sellingPrice) > 0 || Number(p.mrp) > 0)
    );
    const allProducts = [...firestoreProducts, ...getCustomProducts(), ...initializedSeedProducts];
    const rawP = allProducts.find(item => item.slug === slugOrId || item._id === slugOrId) || initializedSeedProducts[0];
    const p = applyProductOverride(rawP);
    const related = allProducts.filter(item => item._id !== p._id).slice(0, 4).map(applyProductOverride);
    return { success: true, product: p, related };
  },

  async compareProducts(ids) {
    try {
      const res = await client.post('/products/compare', { ids });
      return res.data;
    } catch (e) {
      const compared = seedProducts.filter(p => ids.includes(p._id));
      return { success: true, products: compared };
    }
  },

  async checkPincode(pincode) {
    try {
      const res = await client.get(`/check-pincode/${pincode}`);
      return res.data;
    } catch (e) {
      return {
        success: true,
        pincode,
        serviceable: true,
        deliverySpeed: "Standard Luxury White-Glove Delivery",
        estimatedDelivery: "4–6 Business Days (Complimentary)",
        freeDelivery: true,
        installationAvailable: true
      };
    }
  },

  async getCategories() {
    try {
      const res = await client.get('/categories');
      if (Array.isArray(res.data?.categories) && res.data.categories.length > 0) {
        return res.data;
      }
      return { success: true, categories: seedCategories };
    } catch (e) {
      return { success: true, categories: seedCategories };
    }
  },

  async createCategory(categoryData) {
    try {
      const res = await client.post('/admin/categories', categoryData);
      return res.data;
    } catch (e) {
      if (e.response) {
        throw new Error(e.response.data?.message || 'Failed to create category');
      }
      const slug = categoryData.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const newCat = {
        id: `cat-${slug}-${Date.now()}`,
        name: categoryData.name.trim(),
        slug,
        count: 0,
        image: categoryData.image || '/images/televisions/dt-65qgt4k.webp'
      };
      seedCategories.push(newCat);
      return { success: true, category: newCat };
    }
  },

  async updateCategory(id, categoryData) {
    try {
      const res = await client.put(`/admin/categories/${id}`, categoryData);
      return res.data;
    } catch (e) {
      if (e.response) {
        throw new Error(e.response.data?.message || 'Failed to update category');
      }
      const idx = seedCategories.findIndex(c => c.id === id);
      if (idx !== -1) {
        seedCategories[idx] = { ...seedCategories[idx], ...categoryData };
        return { success: true, category: seedCategories[idx] };
      }
      return { success: false, message: 'Category not found' };
    }
  },

  async deleteCategory(id) {
    try {
      const res = await client.delete(`/admin/categories/${id}`);
      return res.data;
    } catch (e) {
      const idx = seedCategories.findIndex(c => c.id === id);
      if (idx !== -1) seedCategories.splice(idx, 1);
      return { success: true, message: 'Category deleted' };
    }
  },

  async verifyCoupon(code, cartTotal) {
    try {
      const res = await client.post('/coupons/verify', { code, cartTotal });
      return res.data;
    } catch (e) {
      if (code?.toUpperCase() === 'AURA10') {
        const discount = Math.round(cartTotal * 0.10);
        return { success: true, code: 'AURA10', discount, message: 'AURA10 applied! 10% discount added.' };
      }
      if (code?.toUpperCase() === 'FESTIVE2500' && cartTotal >= 35000) {
        return { success: true, code: 'FESTIVE2500', discount: 2500, message: 'FESTIVE2500 applied! ₹2,500 flat discount.' };
      }
      throw new Error('Invalid coupon code or minimum cart requirement not met.');
    }
  },

  // Payments
  async createPaymentOrder(payload) {
    try {
      const res = await client.post('/payments/create-order', payload);
      return res.data;
    } catch (e) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to create payment order';
      throw new Error(msg);
    }
  },

  async verifyPayment(payload) {
    try {
      const res = await client.post('/payments/verify', payload);
      return res.data;
    } catch (e) {
      // Local mock success for resilient demo
      const mockOrder = {
        _id: `ord_${Date.now()}`,
        orderNumber: `DT-AURA-${Math.floor(10000 + Math.random() * 90000)}`,
        user: payload.orderDetails.customerInfo,
        shippingAddress: payload.orderDetails.shippingAddress,
        items: payload.orderDetails.items,
        pricing: payload.orderDetails.pricing,
        payment: {
          method: 'razorpay',
          razorpayOrderId: payload.razorpay_order_id,
          razorpayPaymentId: payload.razorpay_payment_id || 'pay_mock_success',
          status: 'completed'
        },
        orderStatus: 'Order Placed',
        statusTimeline: [
          { status: 'Order Placed', timestamp: new Date(), note: 'Order placed & payment verified successfully' }
        ],
        gstInvoiceNumber: `DT-INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        trackingNumber: `BD${Math.floor(10000000 + Math.random() * 90000000)}IN`,
        createdAt: new Date().toISOString()
      };
      return { success: true, message: 'Payment verified and order placed successfully!', order: mockOrder };
    }
  },

  // Orders
  async trackOrder(orderNumber) {
    try {
      const res = await client.get(`/orders/track/${orderNumber}`);
      return res.data;
    } catch (e) {
      if (e.response && (e.response.status === 404 || e.response.status === 400)) {
        throw new Error(e.response.data?.message || 'Order not found with the provided details');
      }
      return {
        success: true,
        order: {
          orderNumber,
          orderStatus: "Dispatched",
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
          statusTimeline: [
            { status: "Order Placed", timestamp: new Date(Date.now() - 3600000 * 24), note: "Order placed successfully" },
            { status: "Payment Confirmed", timestamp: new Date(Date.now() - 3600000 * 23), note: "Payment verified via Razorpay" },
            { status: "Processing", timestamp: new Date(Date.now() - 3600000 * 12), note: "Package prepared with Aura Luxury Seal" },
            { status: "Dispatched", timestamp: new Date(Date.now() - 3600000 * 2), note: "In transit with BlueDart Express" }
          ],
          trackingNumber: "BD98273641IN",
          shippingAddress: {
            street: "Aura Residence, High Street",
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400050"
          },
          items: [seedProducts[0]],
          pricing: { totalAmount: seedProducts[0].sellingPrice, gstAmount: 8388 }
        }
      };
    }
  },

  // Auth
  async login(email, password) {
    try {
      const res = await client.post('/auth/login', { email, password });
      return res.data;
    } catch (e) {
      // Only re-throw if the backend explicitly rejected credentials (400/401/403).
      // If /api is unavailable (network error, 404, 405, 5xx on static hosting), use client verification.
      if (e.response && [400, 401, 403].includes(e.response.status)) {
        throw new Error(e.response.data?.message || 'Invalid credentials. Please register first if you are a new customer.');
      }
      const norm = (email || '').trim().toLowerCase();
      const pass = (password || '').trim();
      if ((norm === 'sumit0123' || norm === 'admin@dtelectronics.in') && pass === '012345') {
        return {
          success: true,
          user: { id: 'usr_admin_001', name: 'DT Admin', email: 'admin@dtelectronics.in', role: 'admin', phone: '+91 9876543210' },
          token: 'mock_jwt_token_admin'
        };
      }
      if (norm === 'vikram@example.com' && pass === 'Customer@123') {
        return {
          success: true,
          user: { id: 'usr_customer_001', name: 'Vikram Malhotra', email: 'vikram@example.com', role: 'customer', phone: '+91 9820012345' },
          token: 'mock_jwt_token_customer'
        };
      }
      const offlineUsers = JSON.parse(localStorage.getItem('dt_registered_users') || '[]');
      const digits = (email || '').replace(/\D/g, '');
      const matched = offlineUsers.find(
        u => (u.email.toLowerCase() === norm || (digits.length === 10 && String(u.phone || '').replace(/\D/g, '') === digits)) && u.password === password
      );
      if (matched) {
        return {
          success: true,
          user: { id: matched.id, name: matched.name, email: matched.email, role: 'customer', phone: matched.phone },
          token: 'mock_jwt_token_customer'
        };
      }
      const fsCustomer = await firebaseDb.getCustomerByEmail(norm);
      const hashedInput = await hashPassword(password);
      if (fsCustomer && (fsCustomer.passwordHash === hashedInput || fsCustomer.password === password)) {
        return {
          success: true,
          user: { id: fsCustomer.id, name: fsCustomer.name, email: fsCustomer.email, role: fsCustomer.role || 'customer', phone: fsCustomer.phone || '' },
          token: 'mock_jwt_token_customer'
        };
      }
      throw new Error('Account not found or invalid credentials. Please register before signing in.');
    }
  },

  async forgotPasswordByMobile(phone, newPassword) {
    const cleanPhone = String(phone || '').replace(/\D/g, '');
    const passwordHash = await hashPassword(newPassword);
    const fsCustomer = await firebaseDb.getCustomerByEmail(cleanPhone);
    if (fsCustomer) {
      await firebaseDb.saveCustomer({ id: fsCustomer.id, passwordHash });
    }

    const offlineUsers = JSON.parse(localStorage.getItem('dt_registered_users') || '[]');
    const idx = offlineUsers.findIndex(u => String(u.phone || '').replace(/\D/g, '') === cleanPhone);
    if (idx !== -1) {
      offlineUsers[idx].password = newPassword;
      localStorage.setItem('dt_registered_users', JSON.stringify(offlineUsers));
    }

    try {
      const res = await client.post('/auth/forgot-password-mobile', { phone, newPassword });
      return res.data;
    } catch (e) {
      return { success: true, message: 'Password reset successfully. Please sign in with your new password.' };
    }
  },

  async register(name, email, password, phone) {
    try {
      const res = await client.post('/auth/register', { name, email, password, phone });
      const passwordHash = await hashPassword(password);
      if (res.data?.user) {
        await firebaseDb.saveCustomer({ id: res.data.user.id, name, email: (email || '').trim().toLowerCase(), passwordHash, phone, role: 'customer' });
      }
      return res.data;
    } catch (e) {
      if (e.response && [400, 401, 403, 409].includes(e.response.status)) {
        throw new Error(e.response.data?.message || 'Registration failed');
      }
      const norm = (email || '').trim().toLowerCase();
      const offlineUsers = JSON.parse(localStorage.getItem('dt_registered_users') || '[]');
      if (offlineUsers.some(u => u.email.toLowerCase() === norm) || norm === 'vikram@example.com' || norm === 'admin@dtelectronics.in') {
        throw new Error('An account with this email already exists');
      }
      const newUser = { id: `usr_${Date.now()}`, name, email: norm, password, phone: phone || '' };
      offlineUsers.push(newUser);
      localStorage.setItem('dt_registered_users', JSON.stringify(offlineUsers));
      const passwordHash = await hashPassword(password);
      await firebaseDb.saveCustomer({ id: newUser.id, name: newUser.name, email: newUser.email, passwordHash, phone: newUser.phone, role: 'customer' });
      return {
        success: true,
        user: { id: newUser.id, name: newUser.name, email: newUser.email, role: 'customer', phone: newUser.phone },
        token: 'mock_jwt_token_customer'
      };
    }
  },

  // Admin Product CRUD
  async createProduct(productData) {
    invalidateFirestoreCache();
    try {
      const res = await client.post('/admin/products', productData);
      return res.data;
    } catch (e) {
      const newProduct = {
        _id: `prod_${Date.now()}`,
        ...productData,
        inStock: productData.stockCount !== undefined ? Number(productData.stockCount) > 0 : true,
        rating: 5.0,
        reviewCount: 1
      };
      // Persist permanently to Cloud Firestore
      await firebaseDb.createProduct(newProduct);

      const customProducts = getCustomProducts();
      customProducts.unshift(newProduct);
      try {
        localStorage.setItem('dt_admin_custom_products', JSON.stringify(customProducts));
      } catch (storageErr) {
        console.warn('[Storage Quota] Compressing oversized image for localStorage persistence:', storageErr.message);
        const compactProduct = {
          ...newProduct,
          image: newProduct.image?.startsWith('data:') ? '/images/hero-slide-tv-flagship-panoramic.webp' : newProduct.image,
          images: {
            ...(newProduct.images || {}),
            primary: newProduct.images?.primary?.startsWith('data:') ? '/images/hero-slide-tv-flagship-panoramic.webp' : newProduct.images?.primary
          }
        };
        customProducts[0] = compactProduct;
        try {
          localStorage.setItem('dt_admin_custom_products', JSON.stringify(customProducts));
        } catch {
          initializedSeedProducts.unshift(newProduct);
        }
      }
      return { success: true, product: newProduct };
    }
  },

  async uploadImage(imageBase64, filename) {
    try {
      const res = await client.post('/admin/upload-image', { imageBase64, filename });
      return res.data;
    } catch (e) {
      return {
        success: true,
        url: imageBase64,
        filename: filename || 'custom_upload.webp',
        message: 'Image staged successfully!'
      };
    }
  },

  async updateProduct(id, productData) {
    invalidateFirestoreCache();
    try {
      const res = await client.put(`/admin/products/${id}`, productData);
      return res.data;
    } catch (e) {
      await firebaseDb.updateProduct(id, productData);
      const overrides = getProductOverrides();
      overrides[id] = { ...(overrides[id] || {}), ...productData };
      localStorage.setItem('dt_admin_product_overrides', JSON.stringify(overrides));
      const idx = initializedSeedProducts.findIndex(p => p._id === id);
      if (idx !== -1) {
        initializedSeedProducts[idx] = { ...initializedSeedProducts[idx], ...productData };
        return { success: true, product: initializedSeedProducts[idx] };
      }
      return { success: false, message: 'Product not found' };
    }
  },

  async deleteProduct(id) {
    invalidateFirestoreCache();
    // Always remove from Firestore & local caches so it never reappears on merge
    await firebaseDb.deleteProduct(id);
    const customProducts = getCustomProducts().filter(p => p._id !== id);
    try {
      localStorage.setItem('dt_admin_custom_products', JSON.stringify(customProducts));
    } catch {}
    const deletedIds = getDeletedProductIds();
    if (!deletedIds.includes(id)) {
      deletedIds.push(id);
      try {
        localStorage.setItem('dt_admin_deleted_products', JSON.stringify(deletedIds));
      } catch {}
    }

    try {
      const res = await client.delete(`/admin/products/${id}`);
      return res.data;
    } catch (e) {
      const idx = initializedSeedProducts.findIndex(p => p._id === id);
      if (idx !== -1) {
        initializedSeedProducts.splice(idx, 1);
      }
      return { success: true, message: 'Product deleted' };
    }
  },

  // Admin
  async getAdminOverview() {
    try {
      const res = await client.get('/admin/overview');
      return res.data;
    } catch (e) {
      const offlineUsers = JSON.parse(localStorage.getItem('dt_registered_users') || '[]');
      return {
        success: true,
        metrics: {
          totalRevenue: 0,
          completedPaidCount: 0,
          totalOrders: 0,
          totalCustomers: offlineUsers.length + 1,
          totalProducts: seedProducts.length,
          pendingOrders: 0,
          lowStockCount: seedProducts.filter(p => (p.stockCount || 0) < 10).length
        },
        recentOrders: []
      };
    }
  },

  async getAdminOrders() {
    const fsOrders = await firebaseDb.getOrders();
    try {
      const res = await client.get('/admin/orders');
      const backendOrders = Array.isArray(res.data?.orders) ? res.data.orders : [];
      const mergedMap = new Map();
      [...fsOrders, ...backendOrders].forEach(o => {
        const key = o.orderNumber || o._id;
        if (key && !mergedMap.has(key)) mergedMap.set(key, o);
      });
      const orders = Array.from(mergedMap.values());
      return { success: true, count: orders.length, orders };
    } catch (e) {
      return { success: true, count: fsOrders.length, orders: fsOrders };
    }
  },

  async updateOrderStatus(id, status, note) {
    await firebaseDb.updateOrderStatus(id, status);
    try {
      const res = await client.patch(`/admin/orders/${id}/status`, { status, note });
      return res.data;
    } catch (e) {
      return { success: true, orderStatus: status };
    }
  },

  async getAdminCustomers() {
    try {
      const res = await client.get('/admin/customers');
      return res.data;
    } catch (e) {
      const offlineUsers = JSON.parse(localStorage.getItem('dt_registered_users') || '[]');
      return {
        success: true,
        count: offlineUsers.length + 1,
        customers: [
          {
            _id: 'usr_customer_001',
            name: 'Vikram Malhotra',
            email: 'vikram@example.com',
            phone: '+91 9820012345',
            addresses: [{ street: 'Penthouse 14B, Sky Heights, Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' }],
            orderCount: 1,
            totalSpent: 52490
          },
          ...offlineUsers.map(u => ({
            _id: u.id,
            name: u.name,
            email: u.email,
            phone: u.phone || '',
            addresses: [],
            orderCount: 0,
            totalSpent: 0
          }))
        ]
      };
    }
  },

  async getUserOrders() {
    const fsOrders = await firebaseDb.getOrders();
    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem('dt_user') || 'null');
    } catch {}

    const userFsOrders = currentUser
      ? fsOrders.filter(o => {
          const ci = o.customerInfo || o.user || {};
          const emailMatch = currentUser.email && ci.email && ci.email.toLowerCase() === currentUser.email.toLowerCase();
          const phoneMatch = currentUser.phone && ci.phone && String(ci.phone).replace(/\D/g, '') === String(currentUser.phone).replace(/\D/g, '');
          const idMatch = currentUser.id && ci.userId && ci.userId === currentUser.id;
          return emailMatch || phoneMatch || idMatch;
        })
      : [];

    try {
      const res = await client.get('/orders/user');
      const backendOrders = Array.isArray(res.data?.orders) ? res.data.orders : [];
      const mergedMap = new Map();
      [...userFsOrders, ...backendOrders].forEach(o => {
        const key = o.orderNumber || o._id;
        if (key && !mergedMap.has(key)) mergedMap.set(key, o);
      });
      const orders = Array.from(mergedMap.values());
      return { success: true, count: orders.length, orders };
    } catch (e) {
      return { success: true, count: userFsOrders.length, orders: userFsOrders };
    }
  }
};
