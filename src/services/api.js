import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080" // change this to your deployed backend URL when live
});

// Members
export const getMembers = () => API.get("/members");
export const getMember = (id) => API.get(`/members/${id}`);
export const addMember = (data) => API.post("/members", data);
export const updateMember = (id, data) => API.put(`/members/${id}`, data); // <--- added

// Events
export const getEvents = () => API.get("/events");
export const addEvent = (data) => API.post("/events", data);