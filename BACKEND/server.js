import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Razorpay from 'razorpay';
import { seedProducts, seedCategories } from './data/seedProducts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const razorpay = (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET)
  ? new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    })
  : null;

const app = express();
const PORT = process.env.PORT || 5005;
const JWT_SECRET = process.env.JWT_SECRET || 'dt_aura_luxury_secret_key_2026_jwt';

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(morgan('dev'));

// In-Memory Data Store (Provides guaranteed uptime & zero-dependency local demonstration)
// Default: Televisions are In Stock; non-TV categories start as Out of Stock (Admin can toggle dynamically)
const isTVProduct = (p) =>
  p.screenSize !== undefined || /tv|television|qled|webos|google/i.test(p.category || '');

const LIVE_TV_PRICES = {
  'DT 32512': 13800,
  'DT 43512': 22275,
  'DT 43GTVQFHD': 27750,
  'DT 43WB4K': 30700,
  'DT 55QGT4K': 44500
};

let products = seedProducts.map(p => {
  const model = (p.modelNumber || '').trim().toUpperCase();
  if (LIVE_TV_PRICES[model] !== undefined) {
    return { ...p, sellingPrice: LIVE_TV_PRICES[model], inStock: true, stockCount: p.stockCount > 0 ? p.stockCount : 10 };
  }
  return { ...p, inStock: false, stockCount: 0 };
});
let categories = [...seedCategories];
let users = [
  {
    _id: "usr_admin_001",
    name: "DT Admin",
    email: "admin@dtelectronics.in",
    passwordHash: bcrypt.hashSync("Admin@123", 10),
    role: "admin",
    phone: "+91 9876543210"
  },
  {
    _id: "usr_customer_001",
    name: "Vikram Malhotra",
    email: "vikram@example.com",
    passwordHash: bcrypt.hashSync("Customer@123", 10),
    role: "customer",
    phone: "+91 9820012345",
    addresses: [
      {
        id: "addr_1",
        name: "Vikram Malhotra",
        phone: "+91 9820012345",
        street: "Penthouse 14B, Sky Heights, Bandra West",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400050",
        isDefault: true
      }
    ]
  }
];

let coupons = [
  { code: "AURA10", discountType: "percentage", value: 10, minOrderValue: 20000, maxDiscount: 25000, isActive: true },
  { code: "FESTIVE2500", discountType: "fixed", value: 2500, minOrderValue: 35000, maxDiscount: 2500, isActive: true },
  { code: "WELCOME5", discountType: "percentage", value: 5, minOrderValue: 10000, maxDiscount: 10000, isActive: true }
];

let orders = [
  {
    _id: "ord_dt_1001",
    orderNumber: "DT-AURA-98214",
    user: {
      userId: "usr_customer_001",
      name: "Vikram Malhotra",
      email: "vikram@example.com",
      phone: "+91 9820012345"
    },
    shippingAddress: {
      street: "Penthouse 14B, Sky Heights, Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050"
    },
    items: [
      {
        productId: "65a001a1e000000000000001",
        name: "DT 65-inch Flagship 4K UHD Google QLED TV",
        modelNumber: "DT 65QGT4K",
        image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80",
        price: 54990,
        quantity: 1,
        screenSize: 65
      }
    ],
    pricing: {
      subtotal: 54990,
      discount: 2500,
      shippingFee: 0,
      gstAmount: 7998,
      totalAmount: 52490
    },
    payment: {
      method: "razorpay",
      razorpayOrderId: "order_mock_001",
      razorpayPaymentId: "pay_mock_success_001",
      status: "completed"
    },
    orderStatus: "Dispatched",
    statusTimeline: [
      { status: "Order Placed", timestamp: new Date(Date.now() - 3600000 * 48), note: "Order placed successfully" },
      { status: "Payment Confirmed", timestamp: new Date(Date.now() - 3600000 * 47), note: "Payment verified via Razorpay" },
      { status: "Processing", timestamp: new Date(Date.now() - 3600000 * 24), note: "Quality checked and packaged with Aura Luxury Seal" },
      { status: "Dispatched", timestamp: new Date(Date.now() - 3600000 * 5), note: "Handed over to BlueDart Express / DT Logistics" }
    ],
    gstInvoiceNumber: "DT-INV-2026-0492",
    trackingNumber: "BD98273641IN",
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

// Helper: Generate Token
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '30d' }
  );
};

// Middleware: Authenticate
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// Middleware: Admin Only
const requireAdmin = (req, res, next) => {
  authenticate(req, res, () => {
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      res.status(403).json({ message: 'Access denied: Administrator privileges required' });
    }
  });
};

/* ==========================================================================
   API ROUTES
   ========================================================================== */

// 1. Health & Meta
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    brand: 'DT Dynamic Televisions – Aura Series',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// 2. Products API
app.get('/api/products', (req, res) => {
  const { category, size, minPrice, maxPrice, os, search, sort, featured, type, capacity, star } = req.query;
  let results = [...products];

  if (category && category !== 'all') {
    const cat = category.toLowerCase();
    if (cat === 'tv' || cat === 'television' || cat === 'televisions' || cat === 'led tv') {
      results = results.filter(p => p.screenSize !== undefined || ['google tvs', 'qled tvs', 'webos tvs', 'smart led tvs', 'led tv'].includes(p.category.toLowerCase()));
    } else {
      results = results.filter(p => p.category.toLowerCase().includes(cat));
    }
  }

  if (type) {
    results = results.filter(p => p.type && p.type.toLowerCase() === type.toLowerCase());
  }

  if (capacity) {
    results = results.filter(p => p.capacity !== undefined && Number(p.capacity) === Number(capacity));
  }

  if (star) {
    results = results.filter(p => p.star !== undefined && Number(p.star) === Number(star));
  }

  if (size) {
    const sizes = Array.isArray(size) ? size.map(Number) : [Number(size)];
    results = results.filter(p => sizes.includes(p.screenSize));
  }

  if (minPrice) results = results.filter(p => p.sellingPrice >= Number(minPrice));
  if (maxPrice) results = results.filter(p => p.sellingPrice <= Number(maxPrice));
  if (os) results = results.filter(p => p.operatingSystem && p.operatingSystem.toLowerCase().includes(os.toLowerCase()));
  if (featured === 'true') results = results.filter(p => p.isFeatured);

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.modelNumber.toLowerCase().includes(q) ||
      (p.displayTech && p.displayTech.toLowerCase().includes(q)) ||
      (p.operatingSystem && p.operatingSystem.toLowerCase().includes(q)) ||
      (p.category && p.category.toLowerCase().includes(q)) ||
      (p.type && p.type.toLowerCase().includes(q))
    );
  }

  // Sorting
  if (sort === 'price-low') results.sort((a, b) => a.sellingPrice - b.sellingPrice);
  else if (sort === 'price-high') results.sort((a, b) => b.sellingPrice - a.sellingPrice);
  else if (sort === 'rating') results.sort((a, b) => b.rating - a.rating);
  else if (sort === 'popular') results.sort((a, b) => b.reviewCount - a.reviewCount);
  else results.sort((a, b) => b.sellingPrice - a.sellingPrice); // Default: flagship first

  res.json({ success: true, count: results.length, products: results });
});

app.get('/api/products/:slugOrId', (req, res) => {
  const item = products.find(p => p.slug === req.params.slugOrId || p._id === req.params.slugOrId);
  if (!item) return res.status(404).json({ success: false, message: 'Product not found' });
  
  // Also find related products
  const related = products.filter(p => p._id !== item._id).slice(0, 4);
  res.json({ success: true, product: item, related });
});

// Compare Products API (up to 3 or 4)
app.post('/api/products/compare', (req, res) => {
  const { ids } = req.body;
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ success: false, message: 'Provide an array of product IDs' });
  }
  const compared = products.filter(p => ids.includes(p._id));
  res.json({ success: true, products: compared });
});

// PIN Code Availability & Delivery Checker (like Akai's 4-6 day estimate)
app.get('/api/check-pincode/:pincode', (req, res) => {
  const { pincode } = req.params;
  const pin = pincode.trim();
  if (!/^\d{6}$/.test(pin)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid 6-digit Indian PIN code' });
  }

  // Calculate delivery date (4 to 6 business days from now)
  const today = new Date();
  const minDelivery = new Date(today.getTime() + 4 * 24 * 60 * 60 * 1000);
  const maxDelivery = new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000);

  const formatDate = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

  res.json({
    success: true,
    pincode: pin,
    serviceable: true,
    deliverySpeed: "Standard Luxury White-Glove Delivery",
    estimatedDelivery: `${formatDate(minDelivery)} – ${formatDate(maxDelivery)}`,
    freeDelivery: true,
    installationAvailable: true,
    codAvailable: false // Prepaid only for luxury electronics
  });
});

// 3. Categories API (with live dynamic product counts)
app.get('/api/categories', (req, res) => {
  const dynamicCategories = categories.map(cat => {
    const cName = (cat.name || '').toLowerCase();
    const cSlug = (cat.slug || '').toLowerCase();
    const count = products.filter(p => {
      const pCat = (p.category || '').toLowerCase();
      if (cSlug === 'televisions' || cName === 'televisions') {
        return p.screenSize !== undefined || ['google tvs', 'qled tvs', 'webos tvs', 'smart led tvs', 'led tv', 'televisions', 'tv'].includes(pCat);
      }
      return pCat.includes(cName) || pCat.includes(cSlug) || cName.includes(pCat);
    }).length;
    return { ...cat, count };
  });
  res.json({ success: true, categories: dynamicCategories });
});

// Admin Category CRUD
app.post('/api/admin/categories', requireAdmin, (req, res) => {
  const { name, image } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Category name is required' });
  }
  const cleanName = name.trim();
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (categories.some(c => c.slug === slug || c.name.toLowerCase() === cleanName.toLowerCase())) {
    return res.status(400).json({ success: false, message: 'Category already exists' });
  }
  const newCategory = {
    id: `cat-${slug}-${Date.now()}`,
    name: cleanName,
    slug,
    count: 0,
    image: image || '/images/televisions/dt-65qgt4k.webp'
  };
  categories.push(newCategory);
  res.status(201).json({ success: true, category: newCategory });
});

app.put('/api/admin/categories/:id', requireAdmin, (req, res) => {
  const idx = categories.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Category not found' });
  const { name, image } = req.body;
  const cleanName = name ? name.trim() : categories[idx].name;
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  categories[idx] = {
    ...categories[idx],
    name: cleanName,
    slug,
    image: image !== undefined ? image : categories[idx].image
  };
  res.json({ success: true, category: categories[idx] });
});

app.delete('/api/admin/categories/:id', requireAdmin, (req, res) => {
  categories = categories.filter(c => c.id !== req.params.id);
  res.json({ success: true, message: 'Category deleted' });
});

// 4. Coupon Verification
app.post('/api/coupons/verify', (req, res) => {
  const { code, cartTotal } = req.body;
  if (!code) return res.status(400).json({ success: false, message: 'Coupon code required' });

  const found = coupons.find(c => c.code === code.trim().toUpperCase() && c.isActive);
  if (!found) {
    return res.status(404).json({ success: false, message: 'Invalid or expired coupon code' });
  }

  if (cartTotal < found.minOrderValue) {
    return res.status(400).json({
      success: false,
      message: `Minimum order value of ₹${found.minOrderValue.toLocaleString('en-IN')} required for coupon ${found.code}`
    });
  }

  let discount = 0;
  if (found.discountType === 'percentage') {
    discount = Math.min(Math.round((cartTotal * found.value) / 100), found.maxDiscount);
  } else {
    discount = found.value;
  }

  res.json({
    success: true,
    code: found.code,
    discount,
    discountType: found.discountType,
    value: found.value,
    message: `Coupon ${found.code} applied successfully! You saved ₹${discount.toLocaleString('en-IN')}`
  });
});

// 5. Auth API
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email and password are required' });
  }

  const existing = users.find(u => u.email === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ success: false, message: 'An account with this email already exists' });
  }

  const newUser = {
    _id: `usr_${Date.now()}`,
    name,
    email: email.toLowerCase(),
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'customer',
    phone: phone || '',
    addresses: [],
    createdAt: new Date().toISOString()
  };
  users.push(newUser);

  const token = generateToken(newUser);
  res.status(201).json({
    success: true,
    user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role, phone: newUser.phone },
    token
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const normalized = (email || '').trim().toLowerCase();

  // Match by email, 10-digit phone, or admin username
  const digits = (email || '').replace(/\D/g, '');
  const user = users.find(u =>
    u.email.toLowerCase() === normalized ||
    (digits.length === 10 && String(u.phone || '').replace(/\D/g, '') === digits) ||
    (normalized === 'sumit0123' && u.role === 'admin')
  );

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  // Support bcrypt password, or admin password '012345'
  const isPasswordValid =
    bcrypt.compareSync(password, user.passwordHash) ||
    (user.role === 'admin' && password === '012345');

  if (!isPasswordValid) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const token = generateToken(user);
  res.json({
    success: true,
    user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone },
    token
  });
});

app.post('/api/auth/forgot-password-mobile', (req, res) => {
  const { phone, newPassword } = req.body;
  const cleanPhone = String(phone || '').replace(/\D/g, '');
  if (cleanPhone.length !== 10 || !newPassword || newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'Valid 10-digit mobile number and password (min 6 chars) are required' });
  }
  const user = users.find(u => String(u.phone || '').replace(/\D/g, '') === cleanPhone);
  if (user) {
    user.passwordHash = bcrypt.hashSync(newPassword, 10);
  }
  res.json({ success: true, message: 'Password reset successfully. Please sign in with your new password.' });
});

app.get('/api/auth/profile', authenticate, (req, res) => {
  const user = users.find(u => u._id === req.user.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      addresses: user.addresses || []
    }
  });
});

// 6. Razorpay Payments & Order Creation
const handleCreateOrder = async (req, res) => {
  try {
    if (!razorpay || !process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.status(401).json({ success: false, message: 'Razorpay credentials are not configured on the server' });
    }

    const { items, couponCode, amount: rawAmount, totalAmount: clientTotal, currency = 'INR', receipt } = req.body;
    let subtotal = 0;
    let discount = 0;

    if (items && items.length > 0) {
      items.forEach(it => {
        const p = products.find(prod => prod._id === it.productId);
        if (p) subtotal += p.sellingPrice * (it.quantity || 1);
      });

      if (couponCode) {
        const cp = coupons.find(c => c.code === couponCode.toUpperCase() && c.isActive);
        if (cp && subtotal >= cp.minOrderValue) {
          discount = cp.discountType === 'percentage'
            ? Math.min(Math.round((subtotal * cp.value) / 100), cp.maxDiscount)
            : cp.value;
        }
      }
    }

    const totalAmount = subtotal > 0 ? Math.max(0, subtotal - discount) : Number(clientTotal || 0);
    const amountInPaise = totalAmount > 0 ? Math.round(totalAmount * 100) : Number(rawAmount || 0);
    const gstAmount = Math.round(totalAmount * 0.18 / 1.18); // 18% embedded GST

    if (!Number.isFinite(amountInPaise) || amountInPaise < 100) {
      return res.status(400).json({ success: false, message: 'Minimum order amount is 100 paise (₹1)' });
    }

    const rzpOrder = await razorpay.orders.create({
      amount: Math.round(amountInPaise),
      currency,
      receipt: receipt || `rcpt_${Date.now()}`
    });

    res.json({
      success: true,
      order_id: rzpOrder.id,
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      subtotal,
      discount,
      gstAmount,
      totalAmount
    });
  } catch (err) {
    console.error('[Razorpay Create Order Error]:', err);
    const statusCode = err?.statusCode === 401 ? 401 : 500;
    res.status(statusCode).json({
      success: false,
      message: err?.error?.description || err.message || 'Failed to create Razorpay order'
    });
  }
};

app.post('/api/payments/create-order', handleCreateOrder);
app.post('/api/create-order', handleCreateOrder);

// Razorpay Payment Verification
const handleVerifyPayment = (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    orderDetails
  } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ success: false, message: 'Missing required Razorpay payment fields' });
  }

  if (!process.env.RAZORPAY_KEY_SECRET) {
    return res.status(500).json({ success: false, message: 'Razorpay key secret is not configured' });
  }

  const generated = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (generated !== razorpay_signature) {
    return res.status(400).json({ success: false, message: 'Razorpay payment signature verification failed' });
  }

  if (!orderDetails) {
    return res.json({ success: true, verified: true, razorpay_order_id, razorpay_payment_id });
  }

  // Create new order record
  const newOrder = {
    _id: `ord_${Date.now()}`,
    orderNumber: `DT-AURA-${Math.floor(10000 + Math.random() * 90000)}`,
    user: orderDetails.customerInfo,
    shippingAddress: orderDetails.shippingAddress,
    items: orderDetails.items,
    pricing: orderDetails.pricing,
    payment: {
      method: 'razorpay',
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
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

  orders.unshift(newOrder);

  // Decrement stock
  newOrder.items.forEach(it => {
    const p = products.find(prod => prod._id === it.productId);
    if (p) p.stockCount = Math.max(0, p.stockCount - it.quantity);
  });

  res.json({
    success: true,
    message: 'Payment verified and order placed successfully!',
    order: newOrder
  });
};

app.post('/api/payments/verify', handleVerifyPayment);
app.post('/api/verify-payment', handleVerifyPayment);

// 7. Orders API
app.get('/api/orders/track/:orderNumberOrId', (req, res) => {
  const query = (req.params.orderNumberOrId || '').trim();
  const order = orders.find(o => (o.orderNumber && o.orderNumber.toLowerCase() === query.toLowerCase()) || o._id === query);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found with the provided details' });
  }
  res.json({ success: true, order });
});

app.get('/api/orders/user', authenticate, (req, res) => {
  const userOrders = orders.filter(o => o.user?.email === req.user.email || o.user?.userId === req.user.id);
  res.json({ success: true, count: userOrders.length, orders: userOrders });
});

// 8. Admin APIs
app.get('/api/admin/overview', requireAdmin, (req, res) => {
  // Total Revenue is calculated ONLY from orders that are completed/paid (not cancelled)
  const completedPaidOrders = orders.filter(
    o => o.payment?.status === 'completed' && o.orderStatus !== 'Cancelled'
  );
  const totalRevenue = completedPaidOrders.reduce((sum, o) => sum + (o.pricing?.totalAmount || 0), 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.orderStatus !== 'Delivered' && o.orderStatus !== 'Cancelled').length;
  const lowStockCount = products.filter(p => p.stockCount < 10).length;

  res.json({
    success: true,
    metrics: {
      totalRevenue,
      completedPaidCount: completedPaidOrders.length,
      totalOrders,
      totalCustomers: users.filter(u => u.role === 'customer').length,
      totalProducts: products.length,
      pendingOrders,
      lowStockCount
    },
    recentOrders: orders.slice(0, 5),
    lowStockProducts: products.filter(p => p.stockCount < 10)
  });
});

app.get('/api/admin/orders', requireAdmin, (req, res) => {
  res.json({ success: true, count: orders.length, orders });
});

app.get('/api/admin/customers', requireAdmin, (req, res) => {
  const customers = users
    .filter(u => u.role === 'customer')
    .map(u => {
      const custOrders = orders.filter(
        o => o.user?.userId === u._id || o.user?.email?.toLowerCase() === u.email.toLowerCase()
      );
      const totalSpent = custOrders
        .filter(o => o.payment?.status === 'completed' && o.orderStatus !== 'Cancelled')
        .reduce((sum, o) => sum + (o.pricing?.totalAmount || 0), 0);
      return {
        _id: u._id,
        name: u.name,
        email: u.email,
        phone: u.phone || '',
        addresses: u.addresses || [],
        orderCount: custOrders.length,
        totalSpent,
        createdAt: u.createdAt || null
      };
    });
  res.json({ success: true, count: customers.length, customers });
});

app.patch('/api/admin/orders/:id/status', requireAdmin, (req, res) => {
  const { status, note } = req.body;
  const order = orders.find(o => o._id === req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

  order.orderStatus = status;
  order.statusTimeline.push({
    status,
    timestamp: new Date(),
    note: note || `Order updated to ${status}`
  });

  res.json({ success: true, message: `Order status updated to ${status}`, order });
});

// Dynamic Image Upload API (Base64 file upload from admin panel)
app.post('/api/admin/upload-image', requireAdmin, (req, res) => {
  try {
    const { imageBase64, filename } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ success: false, message: 'No image data provided' });
    }

    const matches = imageBase64.match(/^data:image\/([A-Za-z0-9+]+);base64,(.+)$/);
    let buffer;
    let ext = 'webp';

    if (matches && matches.length === 3) {
      ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
      buffer = Buffer.from(matches[2], 'base64');
    } else {
      buffer = Buffer.from(imageBase64, 'base64');
    }

    const uploadsDir = path.resolve('..', 'FRONTEND', 'public', 'images', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const safeName = (filename ? filename.replace(/\.[^/.]+$/, "") : `aura_product_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '_');
    const finalFilename = `${safeName}_${Date.now()}.${ext}`;
    const filePath = path.join(uploadsDir, finalFilename);

    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/images/uploads/${finalFilename}`;
    res.json({
      success: true,
      url: publicUrl,
      filename: finalFilename,
      message: 'Image uploaded and published successfully!'
    });
  } catch (err) {
    console.error('Upload Error:', err);
    res.status(500).json({ success: false, message: 'Failed to process and save image' });
  }
});

// Admin Product CRUD
app.post('/api/admin/products', requireAdmin, (req, res) => {
  const newProduct = {
    _id: `prod_${Date.now()}`,
    ...req.body,
    inStock: true,
    rating: 5.0,
    reviewCount: 1
  };
  products.unshift(newProduct);
  res.status(201).json({ success: true, product: newProduct });
});

app.put('/api/admin/products/:id', requireAdmin, (req, res) => {
  const idx = products.findIndex(p => p._id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Product not found' });
  products[idx] = { ...products[idx], ...req.body };
  res.json({ success: true, product: products[idx] });
});

app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
  products = products.filter(p => p._id !== req.params.id);
  res.json({ success: true, message: 'Product deleted' });
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`=======================================================`);
  console.log(` DT Dynamic Televisions API Running on http://localhost:${PORT}`);
  console.log(` Mode: ${process.env.NODE_ENV || 'development'}`);
  console.log(` Seeded Products: ${products.length} Aura Models Available`);
  console.log(`=======================================================`);
});
