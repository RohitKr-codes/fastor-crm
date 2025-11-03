import express from "express";
import {
  createEnquiry,
  getAllEnquiries,
  getMyEnquiries,
  assignEnquiry,
  getEnquiryStats,
} from "../controllers/enquiryController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// User can create enquiry
router.post("/", authenticate, createEnquiry);

// User can view their own enquiries
router.get("/my", authenticate, getMyEnquiries);

// Admin can view all enquiries
router.get("/", authenticate, isAdmin, getAllEnquiries);

// Admin can assign enquiries
router.patch("/:id/assign", authenticate, isAdmin, assignEnquiry);

// Admin can view enquiry statistics
router.get("/stats", authenticate, isAdmin, getEnquiryStats);

export default router;
