import express from "express";
import {
  createContact,
  deleteById,
  getAllContacts,
  getContactById,
  replyToContact,
  updateStatus,
} from "./contact.controller.js";
import { authMiddleware, authorize } from "../../middleware/authMiddleware.js";

const router = express.Router();

// Public: anyone can submit the contact form
router.post("/", createContact);

// Admin only: managing inquiries
router.get("/", authMiddleware, authorize("admin"), getAllContacts);
router.get("/:id", authMiddleware, authorize("admin"), getContactById);
router.put("/:id/reply", authMiddleware, authorize("admin"), replyToContact);
router.patch("/:id/status", authMiddleware, authorize("admin"), updateStatus);
router.delete("/:id", authMiddleware, authorize("admin"), deleteById);

export default router;
