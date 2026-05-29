import axios from "./axios";

export const makeDonation = (data) =>
    axios.post("/donations", data);