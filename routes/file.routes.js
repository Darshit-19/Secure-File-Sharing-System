import express from "express";
import {
  authorizeRoles,
  isAuthenticated,
} from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";
import {
  uploadFile,
  downloadFile,
  myfiles,
  deleteFile,
} from "../controllers/file.controller.js";

const router = express.Router();

router.post("/upload", isAuthenticated, upload.single("file"), uploadFile);
router.post("/download/:fileId", downloadFile);
router.get("/my", isAuthenticated, myfiles);
router.delete("/delete/:fileId", isAuthenticated, deleteFile);

export default router;
