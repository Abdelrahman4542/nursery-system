import { useState } from "react";
import { motion } from "framer-motion";
import { FaCalendarDay, FaDownload } from "react-icons/fa";

import Layout from "../../components/layout/Layout";
import { getAttendanceByDate } from "../../services/attendanceService";
import api from "../../services/api";

const AttendanceByDate = () => {
  const [date, setDate] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    if (!date) return;

    setLoading(true);
    try {
      const res = await getAttendanceByDate(date);
      setRecords(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const downloadExcel = async () => {
    if (!date) return;

    try {
      const res = await api.get(
        `/attendance/export?date=${date}`,
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `attendance-${date}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Failed to download excel", err);
    }
  };

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3>Attendance By Date</h3>

          <div className="d-flex gap-2">
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <button className="btn btn-primary" onClick={loadData}>
              <FaCalendarDay className="me-2" />
              View
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="card shadow-sm border-0">
          <div className="card-body">
            {loading ? (
              <p className="text-center text-muted">Loading...</p>
            ) : (
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Child Name</th>
                    <th>Status</th>
                    <th>Time In</th>
                    <th>Time Out</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((r, index) => (
                    <tr key={r._id}>
                      <td>{index + 1}</td>
                      <td>{r.childId.fullName}</td>
                      <td>
                        {r.status === "present" ? (
                          <span className="badge bg-success">Present</span>
                        ) : (
                          <span className="badge bg-danger">Absent</span>
                        )}
                      </td>
                      <td>{r.timeIn || "-"}</td>
                      <td>{r.timeOut || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {records.length === 0 && date && !loading && (
              <p className="text-muted text-center mt-3">
                No attendance found for this date
              </p>
            )}
          </div>
        </div>

        {/* Download Excel */}
        <div className="mt-3 text-end">
          <button
            className="btn btn-success"
            onClick={downloadExcel}
            disabled={!date || records.length === 0}
          >
            <FaDownload className="me-2" />
            Download Excel
          </button>
        </div>
      </motion.div>
    </Layout>
  );
};

export default AttendanceByDate;
