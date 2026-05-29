import axios from "./axios";

export const getEvents = () =>
    axios.get("/events");