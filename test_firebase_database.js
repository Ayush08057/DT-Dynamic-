// ==============================================================================
// DT ELECTRONICS – FIREBASE DATABASE CONNECTOR & TESTER
// Connects to Firebase Cloud Firestore (Project: dt-dynamic)
// Usage:
//   node test_firebase_database.js         -> Test connection & read data
//   node test_firebase_database.js --sync  -> Upload/sync all 51 products
// ==============================================================================

import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  setDoc,
  limit,
  query,
  terminate
} from 'firebase/firestore';
import { seedProducts } from './BACKEND/data/seedProducts.js';

const firebaseConfig = {
  apiKey: "AIzaSyDTDQUxde7WyjyBpHGn-txZwNb53OtqItU",
  authDomain: "dt-dynamic.firebaseapp.com",
  projectId: "dt-dynamic",
  storageBucket: "dt-dynamic.firebasestorage.app",
  messagingSenderId: "706640239788",
  appId: "1:706640239788:web:32a708797fd20d54ff5309",
  measurementId: "G-KQJ0EGKG0B"
};

const divider = '='.repeat(68);

async function connectToFirebase() {
  console.log('\x1b[36m%s\x1b[0m', divider);
  console.log('\x1b[1m\x1b[33m%s\x1b[0m', '      CONNECTING TO FIREBASE DATABASE: dt-dynamic');
  console.log('\x1b[36m%s\x1b[0m', divider);

  console.log('Project ID        : dt-dynamic');
  console.log('Auth Domain       : dt-dynamic.firebaseapp.com');
  console.log('Database Type     : Cloud Firestore');

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  const shouldSync = process.argv.includes('--sync');

  console.log('\n[1] Pinging Cloud Firestore...');

  try {
    // Attempt read from 'products' collection
    const prodRef = collection(db, 'products');
    const snap = await getDocs(query(prodRef, limit(5)));

    console.log('\x1b[32m✔ SUCCESS: Connected to Cloud Firestore database!\x1b[0m');
    console.log(`Documents in 'products' collection: ${snap.docs.length} found`);

    if (snap.docs.length > 0) {
      console.log('\nSample Cloud Document:');
      const d = snap.docs[0].data();
      console.log(`  • ID: ${snap.docs[0].id} | Name: ${d.name || d.modelNumber}`);
    }

    // If --sync flag passed, upload products
    if (shouldSync) {
      console.log(`\n[2] Syncing ${seedProducts.length} Aura models to Cloud Firestore...`);
      let uploaded = 0;
      for (const product of seedProducts) {
        const docId = product.slug || product.modelNumber || product._id;
        await setDoc(doc(db, 'products', docId), {
          ...product,
          syncedAt: new Date().toISOString()
        }, { merge: true });
        uploaded++;
        process.stdout.write(`\r  Progress: ${uploaded}/${seedProducts.length} products synced...`);
      }
      console.log('\n\x1b[32m✔ All products successfully uploaded to Firebase!\x1b[0m');
    } else {
      console.log('\nTip: Run \x1b[36mnode test_firebase_database.js --sync\x1b[0m to upload all 51 models to Firestore.');
    }

    await terminate(db);
    console.log('\n\x1b[32m✔ Database connection test complete.\x1b[0m\n');
    process.exit(0);

  } catch (error) {
    console.log('\n\x1b[31m✖ Connection Notice: ' + error.code + '\x1b[0m');

    if (error.code === 'permission-denied') {
      console.log('\n\x1b[33mCAUSE: Firestore Security Rules are currently set to locked mode.\x1b[0m');
      console.log('\nTo allow your storefront to read & write data:');
      console.log('1. Go to: \x1b[36mhttps://console.firebase.google.com/project/dt-dynamic/firestore/rules\x1b[0m');
      console.log('2. Replace the rules with:\n');
      console.log('\x1b[32mrules_version = \'2\';');
      console.log('service cloud.firestore {');
      console.log('  match /databases/{database}/documents {');
      console.log('    match /{document=**} {');
      console.log('      allow read, write: if true; // Test mode for development');
      console.log('    }');
      console.log('  }');
      console.log('}\x1b[0m\n');
      console.log('3. Click "Publish", then run this test script again!');
    } else {
      console.log('Error details:', error.message);
    }

    process.exit(0);
  }
}

connectToFirebase();
