import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "x-tenant-id": "company-1",
  },
});

export default api;