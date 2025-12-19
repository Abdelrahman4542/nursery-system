import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

import Layout from "../../components/layout/Layout";
import { getChildren } from "../../services/childService";
import { getAttendanceHistory } from "../../services/attendanceService";

const AttendanceHistory = () => {
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState("");
  const [history, setHistory] = useState([]);

  const loadChildren = async () => {
    const res = await getChildren();
    setChildren(res.data);
  };

  const loadHistory = async (childId) => {
    if (!childId) return;
    const res = await getAttendanceHistory(childId);
    setHistory(res.data);
  };

  useEffect(() => {
    loadChildren();
  }, []);

  const handleSelect = (e) => {
    const childId = e.target.value;
    setSelectedChild(childId);
    loadHistory(childId);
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
          <h3>Attendance History</h3>

          <select
            className="form-select"
            style={{ maxWidth: "260px" }}
            value={selectedChild}
            onChange={handleSelect}
          >
            <option value="">Select Child</option>
            {children.map((child) => (
              <option key={child._id} value={child._id}>
                {child.fullName}
              </option>
            ))}
          </select>
        </div>

        {/* Summary Card */}
        {selectedChild && (
          <div className="row mb-4">
            <div className="col-md-4">
              <div className="card shadow-sm border-0">
                <div className="card-body d-flex align-items-center">
                  <FaCalendarAlt size={36} className="text-primary me-3" />
                  <div>
                    <h6 className="text-muted mb-1">Total Records</h6>
                    <h3 className="mb-0">{history.length}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* History Table */}
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h5 className="mb-3">History</h5>

            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {history.map((record, index) => (
                  <motion.tr
                    key={record._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <td>{index + 1}</td>
                    <td>
                      {new Date(record.date).toLocaleDateString()}
                    </td>
                    <td>
                      {record.status === "present" ? (
                        <span className="badge bg-success">
                          <FaCheckCircle className="me-1" />
                          Present
                        </span>
                      ) : (
                        <span className="badge bg-danger">
                          <FaTimesCircle className="me-1" />
                          Absent
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {/* Empty States */}
            {selectedChild && history.length === 0 && (
              <p className="text-muted text-center mt-3">
                No attendance records found
              </p>
            )}

            {!selectedChild && (
              <p className="text-muted text-center mt-3">
                Please select a child to view attendance history
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </Layout>
  );
};

export default AttendanceHistory;
