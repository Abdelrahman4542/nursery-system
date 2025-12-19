import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import Children from "./pages/children/Children";
import Attendance from "./pages/attendance/Attendance";
import AttendanceHistory from "./pages/attendance/AttendanceHistory";
import AttendanceByDate from "./pages/attendance/AttendanceByDate";

import ProtectedRoute from "./components/common/ProtectedRoute";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { SidebarProvider } from "./context/SidebarContext";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SidebarProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Login />} />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/children"
                element={
                  <ProtectedRoute>
                    <Children />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/attendance"
                element={
                  <ProtectedRoute>
                    <Attendance />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/attendance-history"
                element={
                  <ProtectedRoute>
                    <AttendanceHistory />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/attendance-by-date"
                element={
                  <ProtectedRoute>
                    <AttendanceByDate />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </BrowserRouter>
        </SidebarProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
