import axios from "axios";

export const api = axios.create({
  baseURL: "https://backend-nosotros.onrender.com/api", // <- tu URL de Render
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = token;
  return config;
});
