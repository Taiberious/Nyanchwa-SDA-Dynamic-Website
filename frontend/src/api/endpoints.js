import API from "./axios";

// AUTH
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const getMe = () => API.get("/auth/me");
export const googleAuthAPI = (data) => API.post("/auth/google", data);

// EVENTS
export const getEvents = () => API.get("/events");
export const getEvent = (id) => API.get(`/events/${id}`);

// SERMONS
export const getSermons = () => API.get("/sermons");
export const getSermon = (id) => API.get(`/sermons/${id}`);

// PRAYERS
export const sendPrayer = (data) => API.post("/prayers", data);

// DONATIONS
export const sendDonation = (data) => API.post("/donations", data);

// CONTACTS
export const getContacts = () => API.get("/contacts");