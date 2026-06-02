import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const fetchMinistries = async () => {
    return API.get("/ministries");
};

export const fetchMinistryBySlug = async (slug) => {
    return API.get(`/ministries/${slug}`);
};