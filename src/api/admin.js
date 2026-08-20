import api from "./axios";

export const getAllUsers = () => api.get("/admin/users");
export const deleteUserAdmin = (id) => api.delete(`/admin/users/${id}`);
export const getAllLotsAdmin = () => api.get("/admin/parking");
export const getAllBookingsAdmin = () => api.get("/admin/bookings");
export const getReports = () => api.get("/admin/reports");
