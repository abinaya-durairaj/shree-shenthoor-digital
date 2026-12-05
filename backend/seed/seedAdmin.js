// Run this once with: npm run seed:admin
// It creates TWO admin users using values from your .env file
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");

const seedAdmins = async () => {
  await connectDB();

  const admins = [
    {
      name: process.env.ADMIN_NAME || "Studio Admin",
      email: (process.env.ADMIN_EMAIL || "admin@shreeshenthoor.com").toLowerCase(),
      password: process.env.ADMIN_PASSWORD || "Admin@123",
    },
    {
      name: process.env.ADMIN2_NAME || "Studio Admin Two",
      email: (process.env.ADMIN2_EMAIL || "admin2@shreeshenthoor.com").toLowerCase(),
      password: process.env.ADMIN2_PASSWORD || "Admin@123",
    },
  ];

  for (const admin of admins) {
    const exists = await User.findOne({ email: admin.email });
    if (exists) {
      // Make sure existing account has admin role
      exists.role = "admin";
      await exists.save();
      console.log(`ℹ️  Already existed, set as admin: ${admin.email}`);
    } else {
      await User.create({ ...admin, role: "admin" });
      console.log(`✅ Admin created: ${admin.email} / password: ${admin.password}`);
    }
  }

  console.log("🎉 Admin seeding complete.");
  await mongoose.connection.close();
  process.exit(0);
};

seedAdmins().catch((err) => {
  console.error("❌ Seeding failed:", err.message);
  process.exit(1);
});
