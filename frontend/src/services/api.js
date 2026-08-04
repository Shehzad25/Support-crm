import axios from "axios";

export default axios.create({
  baseURL: "https://support-crm-production-1b35.up.railway.app/api",
});