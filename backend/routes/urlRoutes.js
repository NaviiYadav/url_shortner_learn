import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";
import validateUrl from "../middleware/validateUrl.js";
import {
  shortenUrl,
  getUrlById,
  updateUrl,
  deleteUrl,
  getAllUrls,
} from "../controllers/urlController.js";

const router = Router();

// CREATE
router.post("/shorten", authMiddleware, validateUrl, shortenUrl);

// READ
router.get("/:id", authMiddleware, getUrlById);

// UPDATE
router.put("/:id", authMiddleware, validateUrl, updateUrl);

// DELETE
router.delete("/:id", authMiddleware, deleteUrl);

// ADMIN – READ ALL
router.get("/", authMiddleware, adminMiddleware, getAllUrls);

export default router;
