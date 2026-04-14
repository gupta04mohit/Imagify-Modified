// import axios from "axios";

// const backendURL = import.meta.env.VITE_BACKEND_URL;

// // ✅ Create axios instance
// const API = axios.create({
//   baseURL: backendURL + "/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // ✅ Attach token automatically
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default API;

// client/src/api/axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

export default api;
