import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaCheckCircle,
  FaTimesCircle
} from "react-icons/fa";

import Layout from "../../components/layout/Layout";
import { getDashboardStats } from "../../services/dashboardService";
import { getDailyStats } from "../../services/attendanceService";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalChildren: 0,
    presentToday: 0,
    absentToday: 0
  });

  const [day, setDay] = useState("");
  const [daily, setDaily] = useState({ present: 0, absent: 0 });

  const loadStats = async () => {
    const res = await getDashboardStats();
    setStats(res.data);
  };

  const loadDaily = async () => {
    if (!day) return;
    const res = await getDailyStats(day);
    setDaily(res.data);
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h3 className="mb-4">Dashboard</h3>

        {/* Overall Stats */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <motion.div whileHover={{ scale: 1.03 }}>
              <div className="card shadow-sm border-0">
                <div className="card-body d-flex align-items-center">
                  <FaUsers size={40} className="text-primary me-3" />
                  <div>
                    <h6 className="text-muted mb-1">Total Children</h6>
                    <h3>{stats.totalChildren}</h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-md-4">
            <motion.div whileHover={{ scale: 1.03 }}>
              <div className="card shadow-sm border-0">
                <div className="card-body d-flex align-items-center">
                  <FaCheckCircle size={40} className="text-success me-3" />
                  <div>
                    <h6 className="text-muted mb-1">Present Today</h6>
                    <h3>{stats.presentToday}</h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-md-4">
            <motion.div whileHover={{ scale: 1.03 }}>
              <div className="card shadow-sm border-0">
                <div className="card-body d-flex align-items-center">
                  <FaTimesCircle size={40} className="text-danger me-3" />
                  <div>
                    <h6 className="text-muted mb-1">Absent Today</h6>
                    <h3>{stats.absentToday}</h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Daily Stats */}
        <h5 className="mb-3">Daily Attendance</h5>

        <div className="row mb-3">
          <div className="col-md-3">
            <input
              type="date"
              className="form-control"
              value={day}
              onChange={(e) => setDay(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" onClick={loadDaily}>
              View
            </button>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">Present</h6>
                <h3 className="text-success">{daily.present}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">Absent</h6>
                <h3 className="text-danger">{daily.absent}</h3>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
};

export default Dashboard;
