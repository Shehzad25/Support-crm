import axios from "axios";

const api = axios.create({
  baseURL: "https://support-crm-8bif.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;