import sequelize from "../config/database.js";
import User from "../models/User.js";
import Enquiry from "../models/Enquiry.js";

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log("🧹 Database reset complete.");

    // Demo users
    const users = await User.bulkCreate([
      { name: "Alice", email: "alice@fastor.com", password: "password123" },
      { name: "Bob", email: "bob@fastor.com", password: "password123" }
    ]);
    console.log("👥 Users created:", users.map(u => u.email));

    // Demo enquiries
    await Enquiry.bulkCreate([
      { name: "John Doe", email: "john@gmail.com", message: "Interested in Data Science", priority: "high" },
      { name: "Jane Smith", email: "jane@gmail.com", message: "Need help choosing a course", priority: "medium" },
      { name: "Alex Ray", email: "alex@gmail.com", message: "Looking for AI & ML programs", priority: "low" }
    ]);
    console.log("📬 Demo enquiries created successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error during seeding:", error);
    process.exit(1);
  }
};

seed();
