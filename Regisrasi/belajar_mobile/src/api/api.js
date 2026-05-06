import axios from "axios";

const api = axios.create({
  baseURL: "http://20.5.24.229:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;