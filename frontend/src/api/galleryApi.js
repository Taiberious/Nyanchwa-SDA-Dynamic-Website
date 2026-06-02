import API from "./axios";

export const fetchGallery = () => API.get("/gallery");
export const fetchGalleryItem = (id) => API.get(`/gallery/${id}`);
export const uploadGalleryItem = (data) => API.post("/gallery", data);
export const deleteGalleryItem = (id) => API.delete(`/gallery/${id}`);
