import axios from "axios";

// IMPORTANT: Replace with your system IP
const BASE_URL = "http://192.168.1.65:5002/api/babies";


const API = axios.create({
  baseURL: BASE_URL,
});

// GET all babies
export const getBabies = () => API.get("/");

// ADD baby (with image)
export const addBaby = (formData) =>
  API.post("/add", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// UPDATE vaccine for a baby
export const updateVaccine = (id, key, data) =>
  API.put(`/${id}/vaccine/${key}`, data);

// SEARCH baby
export const searchBabies = (name, dob) =>
  API.get(`/search?name=${name || ""}&dob=${dob || ""}`);
