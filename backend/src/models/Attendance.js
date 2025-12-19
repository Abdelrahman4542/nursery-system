import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    childId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Child",
      required: true
    },
    date: {
      type: String, // YYYY-MM-DD
      required: true
    },
    status: {
      type: String,
      enum: ["present", "absent"],
      required: true
    },
    timeIn: {
      type: String // HH:mm
    },
    timeOut: {
      type: String // HH:mm
    },
    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin"
    }
  },
  { timestamps: true }
);

attendanceSchema.index({ childId: 1, date: 1 }, { unique: true });

export default mongoose.model("Attendance", attendanceSchema);
