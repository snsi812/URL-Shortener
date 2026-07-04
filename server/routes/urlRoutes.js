import express from "express";
import { createUrl, getUrls, deleteUrl } from "../controllers/urlController.js";
import { protect } from "../middleware/authMiddleware.js";
import { createUrlLimiter } from "../middleware/rateLimiters.js";

const router = express.Router();

router.post("/", protect, createUrlLimiter, createUrl);
router.get("/", protect, getUrls);
router.delete("/:id", protect, deleteUrl);

export default router;
