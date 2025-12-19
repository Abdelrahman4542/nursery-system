import api from "./api";

export const markAttendance = (data) =>
  api.post("/attendance", data);

export const getAttendanceByChild = (childId) =>
  api.get(`/attendance/child/${childId}`);

export const getAttendanceHistory = (childId) =>
  api.get(`/attendance/history/${childId}`);

export const getAttendanceByDate = (date) =>
  api.get(`/attendance/by-date?date=${date}`);
export const getDailyStats = (date) =>
  api.get(`/attendance/daily-stats?date=${date}`);
