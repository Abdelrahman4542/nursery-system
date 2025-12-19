import Child from "../models/Child.js";
import Attendance from "../models/Attendance.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalChildren = await Child.countDocuments();

    // تاريخ اليوم بصيغة String زي Attendance
    const today = new Date().toISOString().split("T")[0];

    const presentToday = await Attendance.countDocuments({
      date: today,
      status: "present"
    });

    const absentToday = await Attendance.countDocuments({
      date: today,
      status: "absent"
    });

    res.json({
      totalChildren,
      presentToday,
      absentToday
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
