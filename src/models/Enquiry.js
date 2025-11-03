import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import User from "./User.js";

const Enquiry = sequelize.define("Enquiry", {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  message: DataTypes.TEXT,
  priority: { type: DataTypes.STRING, defaultValue: "medium" },
  status: { type: DataTypes.STRING, defaultValue: "open" },
});

Enquiry.belongsTo(User, { as: "creator" });
Enquiry.belongsTo(User, { as: "assignedTo", allowNull: true });

export default Enquiry;
