import axios from "axios";

const api = axios.create({
  baseURL: "https://resumecraft-7irw.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;