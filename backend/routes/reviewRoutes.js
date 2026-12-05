const express = require("express");
const Review = require("../models/Review");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Public — everyone can see reviews (like a Google Business listing)
router.get("/", async (req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 });

  const count = reviews.length;
  const average = count ? reviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;

  const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => { breakdown[r.rating] = (breakdown[r.rating] || 0) + 1; });

  res.json({
    reviews,
    summary: { average: Math.round(average * 10) / 10, count, breakdown },
  });
});

// Logged-in users only — write or update their own review
router.post("/", protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    if (!rating || !comment) {
      return res.status(400).json({ message: "Rating mattrum comment required" });
    }

    const review = await Review.findOneAndUpdate(
      { user: req.user._id },
      { user: req.user._id, name: req.user.name, rating, comment },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Logged-in users — get my own review (so the UI can pre-fill the form)
router.get("/my", protect, async (req, res) => {
  const review = await Review.findOne({ user: req.user._id });
  res.json(review);
});

// Admin only — remove an inappropriate review
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  res.json({ message: "Review deleted" });
});

module.exports = router;
