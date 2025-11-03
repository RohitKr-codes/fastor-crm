import Enquiry from "../models/Enquiry.js";
import User from "../models/User.js";

// Create a new enquiry
export const createEnquiry = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Auto-detect priority
    const lowerMsg = message.toLowerCase();
    let priority = "medium";
    if (
      lowerMsg.includes("urgent") ||
      lowerMsg.includes("refund") ||
      lowerMsg.includes("not working")
    ) {
      priority = "high";
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      message,
      priority,
      creatorId: req.user.id,
    });

    res
      .status(201)
      .json({ message: "Enquiry created successfully", enquiry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating enquiry" });
  }
};

// Get all enquiries (admin only)
export const getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll({
      include: [
        { model: User, as: "creator", attributes: ["id", "name", "email"] },
        { model: User, as: "assignedTo", attributes: ["id", "name", "email"] },
      ],
    });
    res.status(200).json(enquiries);
  } catch (error) {
    res.status(500).json({ message: "Error fetching enquiries" });
  }
};

// Get enquiries created by the logged-in user
export const getMyEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll({
      where: { creatorId: req.user.id },
      include: [
        { model: User, as: "creator", attributes: ["id", "name", "email"] },
        { model: User, as: "assignedTo", attributes: ["id", "name", "email"] },
      ],
    });
    res.status(200).json(enquiries);
  } catch (error) {
    res.status(500).json({ message: "Error fetching your enquiries" });
  }
};

// Assign enquiry to an agent (admin only)
export const assignEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const { assignedToId } = req.body;

    const enquiry = await Enquiry.findByPk(id);
    if (!enquiry)
      return res.status(404).json({ message: "Enquiry not found" });

    await enquiry.update({ assignedToId, status: "assigned" });

    res
      .status(200)
      .json({ message: "Enquiry assigned successfully", enquiry });
  } catch (error) {
    res.status(500).json({ message: "Error assigning enquiry" });
  }
};

// Get enquiry statistics (admin only)
export const getEnquiryStats = async (req, res) => {
  try {
    const total = await Enquiry.count();
    const open = await Enquiry.count({ where: { status: "open" } });
    const assigned = await Enquiry.count({ where: { status: "assigned" } });
    const highPriority = await Enquiry.count({
      where: { priority: "high" },
    });

    res.json({ total, open, assigned, highPriority });
  } catch (error) {
    res.status(500).json({ message: "Error fetching stats" });
  }
};
