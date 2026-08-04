import axios from "axios";

const api = axios.create({
  baseURL: "https://support-crm-production-1b35.up.railway.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;