const express = require("express");
const Booking = require("../models/Booking");
const { protect, adminOnly } = require("../middleware/auth");
const { sendEmail, wrapTemplate } = require("../utils/sendEmail");

const router = express.Router();

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Create booking (logged-in user)
router.post("/", protect, async (req, res) => {
  try {
    const { name, phone, email, service, eventDate, message } = req.body;
    const booking = await Booking.create({
      user: req.user._id,
      name,
      phone,
      email,
      service,
      eventDate,
      message,
    });

    // Confirm to the customer that we received it
    if (email) {
      sendEmail({
        to: email,
        subject: "Booking request received — Shree Shenthoor Digital Studio",
        html: wrapTemplate(
          "We've Got Your Request! 📸",
          `<p>Hi ${name},</p>
           <p>Unga <strong>${service}</strong> booking request (event date: <strong>${formatDate(eventDate)}</strong>) success ah submit aagiduchu.</p>
           <p>Status: <strong>Pending</strong> — naanga seekrathula review pannitu confirm pannuvom.</p>
           <p>Nandri!</p>`
        ),
      });
    }

    // Notify the studio so admin doesn't have to keep checking the dashboard
    if (process.env.ADMIN_NOTIFY_EMAIL) {
      sendEmail({
        to: process.env.ADMIN_NOTIFY_EMAIL,
        subject: `New booking: ${service} — ${name}`,
        html: wrapTemplate(
          "New Booking Request",
          `<p><strong>${name}</strong> (${phone}${email ? `, ${email}` : ""}) requested <strong>${service}</strong>.</p>
           <p>Event date: <strong>${formatDate(eventDate)}</strong></p>
           ${message ? `<p>Message: ${message}</p>` : ""}
           <p>Dashboard la login pannitu confirm/cancel pannunga.</p>`
        ),
      });
    }

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Get my bookings (logged-in user)
router.get("/my", protect, async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(bookings);
});

// Get all bookings (admin only)
router.get("/", protect, adminOnly, async (req, res) => {
  const bookings = await Booking.find().populate("user", "name email phone").sort({ createdAt: -1 });
  res.json(bookings);
});

// Update booking status (admin only) — this is what sends the accept/reject email
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const statusCopy = {
      Confirmed: { title: "Booking Confirmed! 🎉", line: "Ungalukku great news — unga booking confirm aaiduchu!" },
      Cancelled: { title: "Booking Update", line: "Mannichukonga, unga booking request-a naanga accept panna mudila." },
      Completed: { title: "Thank You! 🙏", line: "Unga event successfully complete aaiduchu. Studio-va choose panninathukku nandri!" },
      Pending: { title: "Booking Update", line: "Unga booking status update aaiduchu." },
    };
    const copy = statusCopy[booking.status] || statusCopy.Pending;

    if (booking.email) {
      sendEmail({
        to: booking.email,
        subject: `${copy.title} — ${booking.service}`,
        html: wrapTemplate(
          copy.title,
          `<p>Hi ${booking.name},</p>
           <p>${copy.line}</p>
           <p><strong>Service:</strong> ${booking.service}<br/>
              <strong>Event Date:</strong> ${formatDate(booking.eventDate)}<br/>
              <strong>Status:</strong> ${booking.status}</p>
           <p>Edhachum kelvi irundha enga ku reply pannunga.</p>`
        ),
      });
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Delete booking (admin only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking deleted" });
});

module.exports = router;
