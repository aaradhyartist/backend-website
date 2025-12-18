import express from "express";
import {
  createContact,
  getAllContacts,
  getContactById,
  replyToContact,
} from "./contact.controller.js";
import { authorize } from "../../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", createContact);
router.get("/", authorize("admin"), getAllContacts);
router.get("/:id", authorize("admin"), getContactById);
router.put("/:id/reply", authorize("admin"), replyToContact);

export default router;
