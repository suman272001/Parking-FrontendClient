import api from "./axios";

// radius is in KILOMETERS
export const getNearbyLots = ({ lat, lng, radius = 5, vehicleType, minPrice, maxPrice, availableOnly }) =>
  api.get("/parking/nearby", {
    params: { lat, lng, radius, vehicleType, minPrice, maxPrice, availableOnly },
  });

export const searchLots = ({ q, vehicleType, minPrice, maxPrice, availableOnly }) =>
  api.get("/parking/search", { params: { q, vehicleType, minPrice, maxPrice, availableOnly } });

export const getLotById = (id) => api.get(`/parking/${id}`);
export const getMyLots = () => api.get("/parking/mine");
export const createLot = (payload) => api.post("/parking", payload);
export const updateLot = (id, payload) => api.put(`/parking/${id}`, payload);
export const deleteLot = (id) => api.delete(`/parking/${id}`);
