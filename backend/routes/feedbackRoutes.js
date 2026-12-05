const express = require("express");
const Feedback = require("../models/Feedback");
const { protect, adminOnly } = require("../middleware/auth");
const { sendEmail, wrapTemplate } = require("../utils/sendEmail");

const router = express.Router();

// Logged-in users — submit feedback (private, only admin will read it)
router.post("/", protect, async (req, res) => {
  try {
    const { subject, message } = req.body;
    if (!subject || !message) {
      return res.status(400).json({ message: "Subject mattrum message required" });
    }

    const feedback = await Feedback.create({
      user: req.user._id,
      name: req.user.name,
      email: req.user.email,
      subject,
      message,
    });

    if (process.env.ADMIN_NOTIFY_EMAIL) {
      sendEmail({
        to: process.env.ADMIN_NOTIFY_EMAIL,
        subject: `New feedback: ${subject}`,
        html: wrapTemplate(
          "New Feedback Received",
          `<p><strong>From:</strong> ${req.user.name} (${req.user.email})</p>
           <p><strong>Subject:</strong> ${subject}</p>
           <p style="white-space:pre-wrap;">${message}</p>`
        ),
      });
    }

    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Logged-in users — see their own submitted feedback
router.get("/my", protect, async (req, res) => {
  const items = await Feedback.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
});

// Admin only — see ALL feedback (this is the part that stays private)
router.get("/", protect, adminOnly, async (req, res) => {
  const items = await Feedback.find().sort({ createdAt: -1 });
  res.json(items);
});

// Admin only — mark as read
router.put("/:id/read", protect, adminOnly, async (req, res) => {
  const item = await Feedback.findByIdAndUpdate(req.params.id, { status: "Read" }, { new: true });
  if (!item) return res.status(404).json({ message: "Feedback not found" });
  res.json(item);
});

// Admin only — delete
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Feedback.findByIdAndDelete(req.params.id);
  res.json({ message: "Feedback deleted" });
});

module.exports = router;
