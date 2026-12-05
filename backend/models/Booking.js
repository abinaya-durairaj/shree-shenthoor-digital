const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    service: {
      type: String,
      required: true,
      enum: [
        "Wedding Photography",
        "Pre-Wedding Shoot",
        "Birthday Event",
        "Album Design",
        "Video Editing",
        "Studio Photoshoot",
        "Other",
      ],
    },
    eventDate: { type: Date, required: true },
    message: { type: String },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
    paymentStatus: {
      type: String,
      enum: ["not_paid", "paid"],
      default: "not_paid",
    },
    paymentId: { type: mongoose.Schema.Types.ObjectId, ref: "Payment", default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
