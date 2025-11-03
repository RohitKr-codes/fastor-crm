import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/database.js";
import User from "./models/User.js";
import authRoutes from "./routes/authRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import { authenticate } from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Fastor CRM backend is live!");
});

// Sync database
await sequelize.sync({ alter: true });
console.log("🗄️ Database synced");

// Auth routes
app.use("/api/auth", authRoutes);

// Protected test route
app.get("/api/protected", authenticate, (req, res) => {
  res.json({ message: `Welcome ${req.user.email}, this route is protected.` });
});

// Enquiry routes
app.use("/api/enquiries", enquiryRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
