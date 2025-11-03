// src/scripts/makeAdmin.js
// Usage: node src/scripts/makeAdmin.js user@example.com

import dotenv from "dotenv";
dotenv.config();

import sequelize from "../config/database.js";
import User from "../models/User.js";

const email = process.argv[2];

if (!email) {
  console.error("Usage: node src/scripts/makeAdmin.js user@example.com");
  process.exit(1);
}

const run = async () => {
  try {
    await sequelize.authenticate();
    // sync not required; models already exist, but safe to sync 
    await sequelize.sync();

    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.error("User not found:", email);
      process.exit(1);
    }

    user.role = "admin";
    await user.save();

    console.log(`Success: ${email} is now an admin.`);
    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
};

run();
