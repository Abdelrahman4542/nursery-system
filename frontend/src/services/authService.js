import api from "./api";

export const loginAdmin = (data) => api.post("/auth/login", data);
