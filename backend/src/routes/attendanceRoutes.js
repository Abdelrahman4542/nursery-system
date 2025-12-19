import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  markAttendance,
  getAttendanceHistory,
  getAttendanceByDate,
  getDailyStats,
  exportAttendanceExcel
} from "../controllers/attendanceController.js";

const router = express.Router();

// protect all routes
router.use(authMiddleware);

// mark present / absent
router.post("/", markAttendance);

// attendance history for a child
router.get("/history/:childId", getAttendanceHistory);

// attendance for specific date (all children)
router.get("/by-date", getAttendanceByDate);

// daily statistics
router.get("/daily-stats", getDailyStats);

// export attendance excel
router.get("/export", exportAttendanceExcel);

export default router;
