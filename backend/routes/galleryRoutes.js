const express = require("express");
const Gallery = require("../models/Gallery");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Public - anyone can view gallery
router.get("/", async (req, res) => {
  const items = await Gallery.find().sort({ createdAt: -1 });
  res.json(items);
});

// Admin only - add image (we store an imageUrl, e.g. an uploaded/hosted link)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, category, imageUrl } = req.body;
    const item = await Gallery.create({
      title,
      category,
      imageUrl,
      addedBy: req.user._id,
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Admin only - delete image
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Gallery.findByIdAndDelete(req.params.id);
  res.json({ message: "Gallery item deleted" });
});

module.exports = router;
