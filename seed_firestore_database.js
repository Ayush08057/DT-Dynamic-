// ==============================================================================
// DT ELECTRONICS – CLOUD FIRESTORE DATABASE SEEDER & ARCHITECT
// Creates 6 Simple, Clean, Optimized Collections in Firebase (dt-dynamic):
//   1. products       (51 Aura Models: TVs, Washers, Fridges, ACs, Audio)
//   2. categories     (5 Main Brand Categories)
//   3. coupons        (AURA10, FESTIVE25, WELCOME500)
//   4. orders         (Sample Luxury Orders + Live Order Schema)
//   5. users          (Admin & Customer Profiles)
//   6. store_config   (Store Settings & Global Metadata)
// ==============================================================================

import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  setDoc,
  collection,
  getDocs,
  terminate
} from 'firebase/firestore';
import { seedProducts, seedCategories } from './BACKEND/data/seedProducts.js';

const firebaseConfig = {
  apiKey: "AIzaSyDTDQUxde7WyjyBpHGn-txZwNb53OtqItU",
  authDomain: "dt-dynamic.firebaseapp.com",
  projectId: "dt-dynamic",
  storageBucket: "dt-dynamic.firebasestorage.app",
  messagingSenderId: "706640239788",
  appId: "1:706640239788:web:32a708797fd20d54ff5309",
  measurementId: "G-KQJ0EGKG0B"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const divider = '='.repeat(68);

async function seedOptimizedDatabase() {
  console.log('\x1b[36m%s\x1b[0m', divider);
  console.log('\x1b[1m\x1b[33m%s\x1b[0m', '   CREATING OPTIMIZED FIRESTORE COLLECTIONS FOR: dt-dynamic');
  console.log('\x1b[36m%s\x1b[0m', divider);

  const timestamp = new Date().toISOString();

  // --------------------------------------------------------------------------
  // 1. CATEGORIES COLLECTION
  // --------------------------------------------------------------------------
  console.log('\n\x1b[34m[1/6] Seeding "categories" collection...\x1b[0m');
  const categoriesData = [
    {
      id: 'televisions',
      name: 'Televisions',
      slug: 'televisions',
      productCount: 11,
      image: '/images/televisions/dt-65qgt4k.webp',
      heroTagline: '4K Quantum Dot QLED, Google TV 5.0 and WebOS Cinema Displays (24" to 100")',
      sortOrder: 1
    },
    {
      id: 'air-conditioners',
      name: 'Air Conditioners',
      slug: 'air-conditioners',
      productCount: 6,
      image: '/images/air-conditioners/dt-ac-155s.webp',
      heroTagline: 'Arctic Dual Inverter 5-Star & 3-Star Split ACs with 100% Grooved Copper',
      sortOrder: 2
    },
    {
      id: 'washing-machines',
      name: 'Washing Machines',
      slug: 'washing-machines',
      productCount: 16,
      image: '/images/washing-machines/dt-wm-fa105.webp',
      heroTagline: 'Fully Automatic Inverter & Heavy-Duty Semi-Automatic Twin Tubs (7.5 to 12.5 KG)',
      sortOrder: 3
    },
    {
      id: 'refrigerators',
      name: 'Refrigerators',
      slug: 'refrigerators',
      productCount: 11,
      image: '/images/refrigerators/dt-rf-ff230.webp',
      heroTagline: 'Frost-Free 10-in-1 Convertible & Direct Cool Minibars with Digital Inverters',
      sortOrder: 4
    },
    {
      id: 'audio',
      name: 'Audio & Sound',
      slug: 'audio',
      productCount: 7,
      image: '/images/soundbars/dt-sb-240w.webp',
      heroTagline: '240W Dolby Atmos Soundbars, Wireless Down-Firing Subs & Studio Party Audio',
      sortOrder: 5
    }
  ];

  for (const cat of categoriesData) {
    await setDoc(doc(db, 'categories', cat.id), {
      ...cat,
      updatedAt: timestamp
    });
  }
  console.log(`  ✔ Seeded ${categoriesData.length} categories.`);

  // --------------------------------------------------------------------------
  // 2. PRODUCTS COLLECTION (All 51 Aura Models)
  // --------------------------------------------------------------------------
  console.log('\n\x1b[34m[2/6] Seeding "products" collection (51 Models)...\x1b[0m');
  let productCount = 0;

  for (const prod of seedProducts) {
    const docId = prod.slug || prod.modelNumber.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    // Clean, optimized document schema
    const optimizedProduct = {
      _id: docId,
      name: prod.name,
      slug: prod.slug,
      modelNumber: prod.modelNumber,
      category: prod.category,
      series: prod.series || 'Aura Luxury Series',
      mrp: prod.mrp || Math.round(prod.sellingPrice * 1.4),
      sellingPrice: prod.sellingPrice,
      discountPercent: prod.discountPercent || Math.round(((prod.mrp - prod.sellingPrice) / prod.mrp) * 100),
      emiStarting: prod.emiStarting || Math.round(prod.sellingPrice / 12),
      inStock: prod.inStock !== false,
      stockCount: prod.stockCount || 50,
      isFeatured: Boolean(prod.isFeatured),
      isBestseller: Boolean(prod.isBestseller),
      isNewArrival: Boolean(prod.isNewArrival),
      badge: prod.badge || (prod.isFeatured ? 'Flagship Luxury' : 'Aura Selection'),
      rating: prod.rating || 4.8,
      reviewCount: prod.reviewCount || 42,
      heroHighlight: prod.heroHighlight || '',
      keyHighlights: prod.keyHighlights || [],
      images: prod.images || { primary: '/images/hero-banner.jpg' },
      screenSize: prod.screenSize || null,
      displayTech: prod.displayTech || null,
      operatingSystem: prod.operatingSystem || null,
      capacity: prod.capacity || null,
      star: prod.star || null,
      type: prod.type || null,
      specifications: prod.specifications || {},
      syncedAt: timestamp
    };

    await setDoc(doc(db, 'products', docId), optimizedProduct, { merge: true });
    productCount++;
    process.stdout.write(`\r  Progress: ${productCount}/${seedProducts.length} products saved...`);
  }
  console.log(`\n  ✔ Seeded all ${productCount} products into Cloud Firestore.`);

  // --------------------------------------------------------------------------
  // 3. COUPONS COLLECTION
  // --------------------------------------------------------------------------
  console.log('\n\x1b[34m[3/6] Seeding "coupons" collection...\x1b[0m');
  const couponsData = [
    {
      code: 'AURA10',
      type: 'percentage',
      discountValue: 10,
      minOrderAmount: 10000,
      maxDiscountAmount: 15000,
      description: 'Extra 10% instant discount on all Aura Series televisions & appliances',
      active: true,
      validUntil: '2027-12-31T23:59:59Z'
    },
    {
      code: 'FESTIVE25',
      type: 'flat',
      discountValue: 2500,
      minOrderAmount: 30000,
      maxDiscountAmount: 2500,
      description: 'Flat ₹2,500 off on premium orders above ₹30,000',
      active: true,
      validUntil: '2027-12-31T23:59:59Z'
    },
    {
      code: 'WELCOME500',
      type: 'flat',
      discountValue: 500,
      minOrderAmount: 4999,
      maxDiscountAmount: 500,
      description: '₹500 welcome discount for first-time DT customers',
      active: true,
      validUntil: '2027-12-31T23:59:59Z'
    }
  ];

  for (const coupon of couponsData) {
    await setDoc(doc(db, 'coupons', coupon.code), {
      ...coupon,
      updatedAt: timestamp
    });
  }
  console.log(`  ✔ Seeded ${couponsData.length} promotional coupons.`);

  // --------------------------------------------------------------------------
  // 4. USERS COLLECTION (Demo Profiles)
  // --------------------------------------------------------------------------
  console.log('\n\x1b[34m[4/6] Seeding "users" collection...\x1b[0m');
  const usersData = [
    {
      uid: 'usr_admin_001',
      name: 'DT Admin',
      email: 'admin@dtelectronics.in',
      phone: '+91 9876543210',
      role: 'admin',
      addresses: [
        {
          tag: 'Headquarters',
          street: 'DT Aura Tower, Level 24, BKC',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400051',
          isDefault: true
        }
      ]
    },
    {
      uid: 'usr_customer_001',
      name: 'Vikram Malhotra',
      email: 'vikram@example.com',
      phone: '+91 9820012345',
      role: 'customer',
      addresses: [
        {
          tag: 'Home',
          street: 'Penthouse 14B, Sky Heights, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400050',
          isDefault: true
        }
      ]
    }
  ];

  for (const u of usersData) {
    await setDoc(doc(db, 'users', u.uid), {
      ...u,
      createdAt: timestamp,
      updatedAt: timestamp
    });
  }
  console.log(`  ✔ Seeded ${usersData.length} user profiles.`);

  // --------------------------------------------------------------------------
  // 5. ORDERS COLLECTION (Demonstration Order + Live Schema)
  // --------------------------------------------------------------------------
  console.log('\n\x1b[34m[5/6] Seeding "orders" collection...\x1b[0m');
  const demoOrders = [
    {
      orderNumber: 'DT-2026-8841',
      customerInfo: {
        name: 'Vikram Malhotra',
        email: 'vikram@example.com',
        phone: '+91 9820012345',
        userId: 'usr_customer_001'
      },
      shippingAddress: {
        street: 'Penthouse 14B, Sky Heights, Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400050'
      },
      items: [
        {
          productId: 'dt-65-inch-uhd-qled-google-tv-65qgt4k',
          modelNumber: 'DT 65QGT4K',
          name: 'DT 65-inch Flagship 4K UHD Google QLED TV',
          price: 54990,
          quantity: 1,
          image: '/images/televisions/dt-65qgt4k.webp'
        }
      ],
      pricing: {
        subtotal: 54990,
        discount: 5499,
        gstAmount: 8908,
        totalAmount: 49491,
        couponApplied: 'AURA10'
      },
      payment: {
        method: 'Razorpay UPI/Cards',
        paymentId: 'pay_live_aura_8841002',
        status: 'Paid'
      },
      status: 'Confirmed',
      delivery: {
        courier: 'BlueDart Luxury Express',
        trackingNumber: 'BD-AURA-884109',
        estimatedDeliveryDate: '2-3 Business Days',
        whiteGloveInstallation: 'Included (Free Demo)'
      },
      createdAt: timestamp
    }
  ];

  for (const ord of demoOrders) {
    await setDoc(doc(db, 'orders', ord.orderNumber), ord);
  }
  console.log(`  ✔ Seeded demo order: ${demoOrders[0].orderNumber}.`);

  // --------------------------------------------------------------------------
  // 6. STORE_CONFIG COLLECTION (Global Store Settings)
  // --------------------------------------------------------------------------
  console.log('\n\x1b[34m[6/6] Seeding "store_config" collection...\x1b[0m');
  const storeSettings = {
    brandName: 'DT Dynamic Televisions',
    series: 'Aura Luxury Series 2026',
    tagline: 'Precision Engineering. Acoustic Grandeur.',
    currency: 'INR',
    currencySymbol: '₹',
    supportPhone: '1800-200-AURA',
    supportEmail: 'concierge@dtelectronics.in',
    warrantyPeriod: '2 Years Comprehensive Pan-India Home Service',
    installationPolicy: 'Free White-Glove Wall Mounting within 48 Hours',
    taxRateGST: 0.18,
    freeDelivery: true,
    activePromotions: ['AURA10', 'FESTIVE25', 'WELCOME500'],
    updatedAt: timestamp
  };

  await setDoc(doc(db, 'store_config', 'global_settings'), storeSettings);
  console.log('  ✔ Saved global store configuration.');

  // --------------------------------------------------------------------------
  // SUMMARY
  // --------------------------------------------------------------------------
  console.log('\n\x1b[36m%s\x1b[0m', divider);
  console.log('\x1b[32m✔ SUCCESS: All 6 collections created and populated in dt-dynamic!\x1b[0m');
  console.log(`
  📁 Collection Breakdown:
     • products     : 51 documents (Complete Aura catalog)
     • categories   : 5 documents (TVs, Washers, Fridges, ACs, Audio)
     • coupons      : 3 documents (AURA10, FESTIVE25, WELCOME500)
     • orders       : 1 document (Live sample order with tracking)
     • users        : 2 documents (Admin and customer accounts)
     • store_config : 1 document (Global policies and contact numbers)
  `);
  console.log('\x1b[36m%s\x1b[0m\n', divider);

  await terminate(db);
  process.exit(0);
}

seedOptimizedDatabase().catch(err => {
  console.error('\nSeeding error:', err);
  process.exit(1);
});
