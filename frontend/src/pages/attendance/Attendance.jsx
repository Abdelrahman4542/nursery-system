import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaTimes, FaSave } from "react-icons/fa";
import { toast } from "react-toastify";

import Layout from "../../components/layout/Layout";
import { getChildren } from "../../services/childService";
import { markAttendance } from "../../services/attendanceService";

const Attendance = () => {
  const [children, setChildren] = useState([]);
  const [date, setDate] = useState("");
  const [statusMap, setStatusMap] = useState({});

  const loadChildren = async () => {
    const res = await getChildren();
    setChildren(res.data);
  };

  useEffect(() => {
    loadChildren();
  }, []);

  const setStatus = (childId, status) => {
    setStatusMap((prev) => ({ ...prev, [childId]: status }));
  };

  const submitAttendance = async () => {
    if (!date) {
      toast.error("Please select a date");
      return;
    }

    let saved = 0;

    for (const child of children) {
      const status = statusMap[child._id];
      if (!status) continue;

      try {
        await markAttendance({
          childId: child._id,
          date,
          status
        });
        saved++;
      } catch (err) {
        // duplicate or other errors are safely ignored here
      }
    }

    toast.success(`Attendance saved for ${saved} children`);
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
          <h3>Attendance</h3>

          <input
            type="date"
            className="form-control"
            style={{ maxWidth: "200px" }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* Attendance Table */}
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Child Name</th>
                  <th className="text-center">Status</th>
                </tr>
              </thead>

              <tbody>
                {children.map((child, index) => {
                  const status = statusMap[child._id];

                  return (
                    <motion.tr
                      key={child._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <td>{index + 1}</td>
                      <td>{child.fullName}</td>

                      <td className="text-center">
                        {/* Present */}
                        <button
                          className={`btn btn-sm me-2 ${
                            status === "present"
                              ? "btn-success"
                              : "btn-outline-success"
                          }`}
                          onClick={() =>
                            setStatus(child._id, "present")
                          }
                        >
                          <FaCheck />
                        </button>

                        {/* Absent */}
                        <button
                          className={`btn btn-sm ${
                            status === "absent"
                              ? "btn-danger"
                              : "btn-outline-danger"
                          }`}
                          onClick={() =>
                            setStatus(child._id, "absent")
                          }
                        >
                          <FaTimes />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>

            {children.length === 0 && (
              <p className="text-muted text-center">
                No children found
              </p>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="text-end mt-3">
          <button className="btn btn-primary" onClick={submitAttendance}>
            <FaSave className="me-2" />
            Save Attendance
          </button>
        </div>
      </motion.div>
    </Layout>
  );
};

export default Attendance;
