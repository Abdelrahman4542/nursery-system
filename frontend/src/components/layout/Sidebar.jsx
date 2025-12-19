import { Link, useLocation } from "react-router-dom";
import {
  FaUsers,
  FaCalendarCheck,
  FaChartBar,
  FaMoon,
  FaSun,
  FaSignOutAlt
} from "react-icons/fa";
import { useContext } from "react";

import { SidebarContext } from "../../context/SidebarContext";
import { AuthContext } from "../../context/AuthContext";
import { ThemeContext } from "../../context/ThemeContext";

const Sidebar = () => {
  const { pathname } = useLocation();
  const { dark, setDark } = useContext(ThemeContext);
  const { logout } = useContext(AuthContext);
  const { open, setOpen } = useContext(SidebarContext);

  const linkClass = (path) =>
    `list-group-item list-group-item-action ${
      pathname === path ? "active" : ""
    }`;

  return (
    <>
      {/* Overlay (Mobile) */}
      {open && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-md-none"
          style={{ zIndex: 998 }}
          onClick={() => setOpen(false)}
        />
      )}

      <div className={`sidebar bg-dark text-white p-3 ${open ? "open" : ""}`}>
        <h4 className="text-center mb-4">Nursery</h4>

        <div className="list-group list-group-flush">
          <Link
            to="/dashboard"
            className={linkClass("/dashboard")}
            onClick={() => setOpen(false)}
          >
            <FaChartBar className="me-2" /> Dashboard
          </Link>

          <Link
            to="/children"
            className={linkClass("/children")}
            onClick={() => setOpen(false)}
          >
            <FaUsers className="me-2" /> Children
          </Link>

          <Link
            to="/attendance"
            className={linkClass("/attendance")}
            onClick={() => setOpen(false)}
          >
            <FaCalendarCheck className="me-2" /> Attendance
          </Link>

          <Link
            to="/attendance-history"
            className={linkClass("/attendance-history")}
            onClick={() => setOpen(false)}
          >
            <FaCalendarCheck className="me-2" /> History
          </Link>

          <Link
            to="/attendance-by-date"
            className={linkClass("/attendance-by-date")}
            onClick={() => setOpen(false)}
          >
            📅 Attendance By Date
          </Link>

          {/* Dark Mode */}
          <button
            className="btn btn-outline-light w-100 mt-4"
            onClick={() => setDark(!dark)}
          >
            {dark ? <FaSun className="me-2" /> : <FaMoon className="me-2" />}
            {dark ? "Light Mode" : "Dark Mode"}
          </button>

          {/* Logout */}
          <button
            className="btn btn-danger w-100 mt-3"
            onClick={() => {
              logout();
              setOpen(false);
            }}
          >
            <FaSignOutAlt className="me-2" />
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
