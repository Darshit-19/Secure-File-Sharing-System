import express from "express";
import { getLogs } from "../controllers/audit.controller.js";
import { isAuthenticated, authorizeRoles} from "../middleware/auth.middleware.js";

const router = express.Router();


router.get("/:fileId", isAuthenticated, authorizeRoles('admin'), getLogs);

export default router;
