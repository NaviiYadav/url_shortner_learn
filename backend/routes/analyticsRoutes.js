import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";
import {
  myAnalytics,
  adminAnalytics,
} from "../controllers/analyticsController.js";

const router = Router();

router.get("/my", authMiddleware, myAnalytics);
router.get("/admin", authMiddleware, adminMiddleware, adminAnalytics);

export default router;
