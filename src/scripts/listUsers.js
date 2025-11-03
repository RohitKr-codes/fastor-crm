// src/scripts/listUsers.js
import dotenv from "dotenv";
dotenv.config();

import sequelize from "../config/database.js";
import User from "../models/User.js";

const run = async () => {
  await sequelize.authenticate();
  await sequelize.sync();
  const users = await User.findAll({ attributes: ["id", "name", "email", "role"] });
  console.table(users.map(u => u.toJSON()));
  process.exit(0);
};

run();
