import crypto from 'crypto';

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const allowedOrigin = origin === 'https://dtdynamic.in' || origin === 'https://www.dtdynamic.in' ? origin : 'https://dtdynamic.in';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderDetails } = req.body || {};

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Missing required Razorpay payment fields' });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return res.status(500).json({ success: false, message: 'Razorpay key secret is not configured' });
    }

    const generated = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generated !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Razorpay payment signature verification failed' });
    }

    const newOrder = {
      _id: `ord_${Date.now()}`,
      orderNumber: `DT-AURA-${Math.floor(10000 + Math.random() * 90000)}`,
      user: orderDetails?.customerInfo,
      shippingAddress: orderDetails?.shippingAddress,
      items: orderDetails?.items || [],
      pricing: orderDetails?.pricing || {},
      payment: {
        method: 'razorpay',
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        status: 'completed'
      },
      orderStatus: 'Order Placed',
      createdAt: new Date().toISOString()
    };

    return res.status(200).json({
      success: true,
      verified: true,
      message: 'Payment verified and order placed successfully!',
      order: newOrder
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Verification failed' });
  }
}
