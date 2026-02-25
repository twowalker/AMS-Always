const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');

// Razorpay Initialize
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 1. Create Order (Frontend par checkout button dabte hi ye chalega)
const createOrder = async (req, res) => {
  const { amount, currency } = req.body;

  try {
    const options = {
      amount: amount * 100, // Amount in paise (1 INR = 100 paise)
      currency: currency || "INR",
      receipt: `receipt_order_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    res.status(200).json({
      success: true,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    console.error("Razorpay Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Verify Payment (Payment hone ke baad secure verification)
const verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const crypto = require("crypto");
  const hmac = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET);

  hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
  const generated_signature = hmac.digest("hex");

  if (generated_signature === razorpay_signature) {
    // Yahan hum database (PostgreSQL) mein entry karenge baad mein
    res.status(200).json({ success: true, message: "Payment Verified Successfully" });
  } else {
    res.status(400).json({ success: false, message: "Invalid Signature" });
  }
};

// --- ROUTES ---
router.post('/create-order', createOrder);
router.post('/verify', verifyPayment);

module.exports = router;