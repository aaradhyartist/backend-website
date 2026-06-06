/**
 * Seed / update the admin user.
 * Run from backend-website:  node src/scripts/seedAdmin.js
 * Uses ADMIN_EMAIL and ADMIN_PASSWORD from .env.
 */
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../modules/user/user.model.js";

dotenv.config();

const run = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD || "Admin@123";

  if (!email) {
    console.error("ADMIN_EMAIL is missing in .env");
    process.exit(1);
  }

  await connectDB();

  let user = await User.findOne({ email });

  if (user) {
    user.role = "admin";
    user.password = password; // pre-save hook hashes it
    user.provider = "manual";
    user.isVerified = true;
    await user.save();
    console.log(`✓ Admin updated: ${email}`);
  } else {
    user = await User.create({
      slug: "admin",
      firstName: "Admin",
      lastName: "User",
      email,
      password, // pre-save hook hashes it
      role: "admin",
      provider: "manual",
      isVerified: true,
    });
    console.log(`✓ Admin created: ${email}`);
  }

  console.log(`  Login with:  ${email}  /  ${password}`);
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
