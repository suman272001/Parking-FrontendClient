import api from "./axios";

export const createBooking = (payload) => api.post("/bookings", payload);
export const payForBooking = (id) => api.put(`/bookings/${id}/pay`);
export const getMyBookings = () => api.get("/bookings/my");
export const getOwnerBookings = () => api.get("/bookings/owner");
export const cancelBooking = (id) => api.put(`/bookings/${id}/cancel`);
export const checkInBooking = (id, otp) => api.put(`/bookings/${id}/checkin`, { otp });
export const checkOutBooking = (id) => api.put(`/bookings/${id}/checkout`);
