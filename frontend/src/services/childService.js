import api from "./api";

export const getChildren = () => api.get("/children");
export const addChild = (data) => api.post("/children", data);
