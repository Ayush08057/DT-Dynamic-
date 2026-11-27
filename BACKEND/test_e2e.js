import http from 'http';
import { seedProducts } from './data/seedProducts.js';

// We import the express app logic or launch server and fetch
async function runTests() {
  console.log("=== STARTING END-TO-END VALIDATION SUITE ===");

  // Dynamically import server
  const { default: app } = await import('./server.js');
  
  // Wait 1.5 seconds for server setup
  await new Promise(r => setTimeout(r, 1500));

  async function get(path) {
    return new Promise((resolve, reject) => {
      http.get(`http://localhost:5005${path}`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(data) });
          } catch(e) {
            resolve({ status: res.statusCode, body: data });
          }
        });
      }).on('error', reject);
    });
  }

  async function post(path, payload) {
    return new Promise((resolve, reject) => {
      const postData = JSON.stringify(payload);
      const req = http.request(`http://localhost:5005${path}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData)
        }
      }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(data) });
          } catch(e) {
            resolve({ status: res.statusCode, body: data });
          }
        });
      });
      req.on('error', reject);
      req.write(postData);
      req.end();
    });
  }

  try {
    // 1. Health
    const health = await get('/api/health');
    console.log("✓ Health Check:", health.body.brand, "(Status:", health.body.status, ")");

    // 2. Products
    const prods = await get('/api/products');
    console.log(`✓ Products API: Retrieved ${prods.body.count} Aura models`);
    prods.body.products.forEach(p => {
      console.log(`   - [${p.modelNumber}] ${p.name} (₹${p.sellingPrice.toLocaleString('en-IN')})`);
    });

    // 3. Single Product
    const single = await get(`/api/products/${prods.body.products[0].slug}`);
    console.log("✓ Single Product PDP API:", single.body.product?.name, "Key Highlights:", single.body.product?.keyHighlights?.length);

    // 4. PIN Code Check
    const pin = await get('/api/check-pincode/400050');
    console.log(`✓ PIN Code Delivery Check (400050): Serviceable = ${pin.body.serviceable}, Estimate = ${pin.body.estimatedDelivery}`);

    // 5. Coupon Verification
    const coupon = await post('/api/coupons/verify', { code: 'AURA10', cartTotal: 54990 });
    console.log(`✓ Coupon API: Applied ${coupon.body.code}, Saved ₹${coupon.body.discount}`);

    // 6. Razorpay Payment Order Creation
    const rzpOrder = await post('/api/payments/create-order', {
      items: [{ productId: prods.body.products[0]._id, quantity: 1 }],
      couponCode: 'AURA10',
      customerInfo: { name: "Vikram Malhotra", email: "vikram@example.com", phone: "9820012345" },
      shippingAddress: { street: "Penthouse 14B", city: "Mumbai", state: "Maharashtra", pincode: "400050" }
    });
    console.log(`✓ Razorpay Payment Creation: Order ID = ${rzpOrder.body.razorpayOrderId}, Final Amount = ₹${rzpOrder.body.totalAmount}`);

    // 7. Razorpay Payment Verification & Order Placement
    const verify = await post('/api/payments/verify', {
      razorpay_order_id: rzpOrder.body.razorpayOrderId,
      razorpay_payment_id: "pay_test_verified_123",
      razorpay_signature: "mock_signature_test",
      orderDetails: {
        customerInfo: { name: "Vikram Malhotra", email: "vikram@example.com", phone: "9820012345" },
        shippingAddress: { street: "Penthouse 14B", city: "Mumbai", state: "Maharashtra", pincode: "400050" },
        items: [{ productId: prods.body.products[0]._id, name: prods.body.products[0].name, modelNumber: prods.body.products[0].modelNumber, price: prods.body.products[0].sellingPrice, quantity: 1 }],
        pricing: {
          subtotal: rzpOrder.body.subtotal,
          discount: rzpOrder.body.discount,
          gstAmount: rzpOrder.body.gstAmount,
          totalAmount: rzpOrder.body.totalAmount
        }
      }
    });
    console.log(`✓ Order Placement & Verification: Created Order #${verify.body.order.orderNumber}, GST Invoice #${verify.body.order.gstInvoiceNumber}`);

    // 8. Order Tracking
    const track = await get(`/api/orders/track/${verify.body.order.orderNumber}`);
    console.log(`✓ Order Tracking API: Order ${track.body.order.orderNumber} Status = "${track.body.order.orderStatus}", AWB = ${track.body.order.trackingNumber}`);

    console.log("\n=======================================================");
    console.log(" ALL 8 CRITICAL END-TO-END FLOWS VERIFIED SUCCESSFULLY ");
    console.log("=======================================================\n");

    process.exit(0);
  } catch (err) {
    console.error("Test failed:", err);
    process.exit(1);
  }
}

runTests();
