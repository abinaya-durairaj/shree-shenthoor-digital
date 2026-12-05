const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 600 },
  },
  { timestamps: true }
);

// One review per user — re-submitting updates their existing review
// (same behaviour customers expect from Google reviews).
reviewSchema.index({ user: 1 }, { unique: true });

module.exports = mongoose.model("Review", reviewSchema);
