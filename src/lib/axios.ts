import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000/";

const instance = axios.create({
  baseURL: API_BASE,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

instance.interceptors.request.use((config) => {
  console.log(`API Requestttttttttt: ${config.method?.toUpperCase()} ${config.url}`);
  try {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Token added to request");
    } 
  } catch (e) {
    console.error("Error getting token:", e);
  }
  return config;
});

instance.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.statusText}`);
    return response;
  },
  (error) => {
    console.error(` API Error: ${error.message}`, error.response?.data);
    return Promise.reject(error);
  }
);

export default instance;
