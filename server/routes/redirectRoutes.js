import express from "express";
import { redirectToOriginal } from "../controllers/urlController.js";
import { redirectLimiter } from "../middleware/rateLimiters.js";

const router = express.Router();

router.get("/:code", redirectLimiter, redirectToOriginal);

export default router;
