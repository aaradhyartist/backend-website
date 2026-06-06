import express from "express";
import {  getAllSubscribers, getTrashSubscribers, moveToTrash, permanentDelete, restoreFromTrash, sendNewsLetterMail, subscribeNewsletter } from "./newsletter.controller.js";
import { authMiddleware, authorize } from "../../middleware/authMiddleware.js";


export const router = express.Router();

// Public: anyone can subscribe
router.post("/subscribe", subscribeNewsletter);

// Admin only
router.get("/", authMiddleware, authorize("admin"), getAllSubscribers);
router.get("/trash", authMiddleware, authorize("admin"), getTrashSubscribers);
router.patch("/trash/:id", authMiddleware, authorize("admin"), moveToTrash);
router.patch("/restore/:id", authMiddleware, authorize("admin"), restoreFromTrash);
router.delete("/permanent/:id", authMiddleware, authorize("admin"), permanentDelete);
router.post("/sendmail", authMiddleware, authorize("admin"), sendNewsLetterMail);

export default router