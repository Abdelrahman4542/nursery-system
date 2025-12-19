import Attendance from "../models/Attendance.js";
import ExcelJS from "exceljs";

/* =========================
   Mark Attendance
========================= */
export const markAttendance = async (req, res) => {
  try {
    const { childId, date, status } = req.body;

    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // HH:mm

    const existing = await Attendance.findOne({ childId, date });

    const updateData = {
      status,
      markedBy: req.admin.id
    };

    // يسجل وقت الدخول مرة واحدة فقط
    if (status === "present" && !existing?.timeIn) {
      updateData.timeIn = currentTime;
    }

    // يسجل وقت الخروج مرة واحدة فقط
    if (status === "absent" && !existing?.timeOut) {
      updateData.timeOut = currentTime;
    }

    const attendance = await Attendance.findOneAndUpdate(
      { childId, date },
      updateData,
      { new: true, upsert: true }
    );

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* =========================
   Attendance History (Child)
========================= */
export const getAttendanceHistory = async (req, res) => {
  try {
    const { childId } = req.params;

    const history = await Attendance.find({ childId }).sort({ date: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   Attendance By Date
========================= */
export const getAttendanceByDate = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }

    const records = await Attendance.find({ date })
      .populate("childId", "fullName")
      .sort({ status: 1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   Daily Stats
========================= */
export const getDailyStats = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }

    const present = await Attendance.countDocuments({
      date,
      status: "present"
    });

    const absent = await Attendance.countDocuments({
      date,
      status: "absent"
    });

    res.json({ present, absent });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   Export Attendance Excel
========================= */
export const exportAttendanceExcel = async (req, res) => {
  try {
    const { date } = req.query;

    const records = await Attendance.find({ date })
      .populate("childId", "fullName");

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Attendance");

    sheet.columns = [
      { header: "Child Name", key: "name", width: 30 },
      { header: "Status", key: "status", width: 15 }
    ];

    records.forEach(r => {
      sheet.addRow({
        name: r.childId.fullName,
        status: r.status
      });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=attendance-${date}.xlsx`
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
