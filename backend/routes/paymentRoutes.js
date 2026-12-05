const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");
const { protect } = require("../middleware/auth");
const { sendEmail, wrapTemplate } = require("../utils/sendEmail");

const router = express.Router();

// Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Service pricing (in paise — ₹1 = 100 paise)
const SERVICE_PRICES = {
  "Wedding Photography": 1500000,   // ₹15,000 advance
  "Pre-Wedding Shoot": 800000,      // ₹8,000 advance
  "Birthday Event": 500000,         // ₹5,000 advance
  "Album Design": 300000,           // ₹3,000 advance
  "Video Editing": 250000,          // ₹2,500 advance
  "Studio Photoshoot": 200000,      // ₹2,000 advance
  "Other": 100000,                  // ₹1,000 advance
};

// ─── POST /api/payments/create-order ───────────────────────────────────────
// Creates a Razorpay order for a given booking
router.post("/create-order", protect, async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Only the booking owner can pay
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    // Don't allow paying for cancelled bookings
    if (booking.status === "Cancelled") {
      return res.status(400).json({ message: "Cancelled booking-ku payment panna mudiyathu" });
    }

    const amount = SERVICE_PRICES[booking.service] || 100000;

    // Check if already paid
    const existingPayment = await Payment.findOne({
      booking: bookingId,
      status: "paid",
    });
    if (existingPayment) {
      return res.status(400).json({ message: "Intha booking-ku already payment complete aaiduchu" });
    }

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `booking_${bookingId}`,
      notes: {
        bookingId: bookingId.toString(),
        service: booking.service,
        customerName: booking.name,
      },
    });

    // Save payment record
    const payment = await Payment.create({
      booking: bookingId,
      user: req.user._id,
      razorpayOrderId: order.id,
      amount,
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      paymentId: payment._id,
      keyId: process.env.RAZORPAY_KEY_ID,
      bookingDetails: {
        service: booking.service,
        name: booking.name,
        email: booking.email,
        phone: booking.phone,
      },
    });
  } catch (err) {
    console.error("Create order error:", err);
    res.status(500).json({ message: "Payment order create panna mudiyala", error: err.message });
  }
});

// ─── POST /api/payments/verify ─────────────────────────────────────────────
// Verifies Razorpay payment signature and marks payment as paid
router.post("/verify", protect, async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, bookingId } = req.body;

    // Verify signature
    const body = razorpayOrderId + "|" + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpaySignature) {
      return res.status(400).json({ message: "Payment verification failed — invalid signature" });
    }

    // Update payment record
    const payment = await Payment.findOneAndUpdate(
      { razorpayOrderId },
      {
        razorpayPaymentId,
        razorpaySignature,
        status: "paid",
      },
      { new: true }
    );

    // Update booking payment status
    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { paymentStatus: "paid", paymentId: payment._id },
      { new: true }
    );

    // Send confirmation email
    if (booking?.email) {
      const amountInRupees = (payment.amount / 100).toLocaleString("en-IN");
      sendEmail({
        to: booking.email,
        subject: `Payment Confirmed — ${booking.service} | Shree Shenthoor Digital Studio`,
        html: wrapTemplate(
          "Payment Successful! 🎉",
          `<p>Hi ${booking.name},</p>
           <p>Unga advance payment successfully receive aaiduchu!</p>
           <table style="width:100%;border-collapse:collapse;margin:16px 0;">
             <tr><td style="padding:8px;font-weight:bold;">Service</td><td>${booking.service}</td></tr>
             <tr><td style="padding:8px;font-weight:bold;">Amount Paid</td><td>₹${amountInRupees} (Advance)</td></tr>
             <tr><td style="padding:8px;font-weight:bold;">Payment ID</td><td>${razorpayPaymentId}</td></tr>
             <tr><td style="padding:8px;font-weight:bold;">Event Date</td><td>${new Date(booking.eventDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</td></tr>
           </table>
           <p>Unga booking confirm aana udane naanga contact pannuvom. Nandri! 🙏</p>`
        ),
      });
    }

    res.json({ success: true, payment, message: "Payment verified successfully" });
  } catch (err) {
    console.error("Verify payment error:", err);
    res.status(500).json({ message: "Payment verify panna mudiyala", error: err.message });
  }
});

// ─── GET /api/payments/status/:bookingId ──────────────────────────────────
// Get payment status for a booking
router.get("/status/:bookingId", protect, async (req, res) => {
  try {
    const payment = await Payment.findOne({
      booking: req.params.bookingId,
      user: req.user._id,
    }).sort({ createdAt: -1 });

    if (!payment) return res.json({ status: "not_paid" });

    res.json({
      status: payment.status,
      amount: payment.amount,
      razorpayPaymentId: payment.razorpayPaymentId,
      paidAt: payment.updatedAt,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ─── GET /api/payments (admin) ────────────────────────────────────────────
// All payments list for admin
router.get("/", protect, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admin only" });
  const payments = await Payment.find()
    .populate("booking", "service name eventDate")
    .populate("user", "name email")
    .sort({ createdAt: -1 });
  res.json(payments);
});

module.exports = router;
