import axios from "axios";

const api = axios.create({
  baseURL: "https://support-crm-production-e04a.up.railway.app/api",
});

export default api;