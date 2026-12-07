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
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return res.status(401).json({ success: false, message: 'Razorpay credentials not configured on server' });
    }

    const { items = [], totalAmount, amount: rawAmount, currency = 'INR', receipt } = req.body || {};

    let computedTotal = Number(totalAmount || 0);
    if (!computedTotal && Array.isArray(items) && items.length > 0) {
      computedTotal = items.reduce((sum, it) => sum + Number(it.price || 0) * Number(it.quantity || 1), 0);
    }

    const amountInPaise = rawAmount ? Math.round(Number(rawAmount)) : Math.round(computedTotal * 100);
    if (!Number.isFinite(amountInPaise) || amountInPaise < 100) {
      return res.status(400).json({ success: false, message: 'Minimum order amount is 100 paise (₹1)' });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency,
        receipt: receipt || `rcpt_${Date.now()}`
      })
    });

    const data = await rzpRes.json();
    if (!rzpRes.ok) {
      return res.status(rzpRes.status === 401 ? 401 : 500).json({
        success: false,
        message: data?.error?.description || 'Failed to create Razorpay order'
      });
    }

    return res.status(200).json({
      success: true,
      order_id: data.id,
      razorpayOrderId: data.id,
      amount: data.amount,
      currency: data.currency,
      keyId
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Server error creating order' });
  }
}
