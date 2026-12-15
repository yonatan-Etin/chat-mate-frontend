import axios from "axios";
import { AUTH_UNAUTHORIZED_EVENT, TOKEN_STORAGE_KEY } from "@/modules/auth/utils/const";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim();

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is required");
}

const API_BASE_URL_PARSED = new URL(API_BASE_URL);

if (API_BASE_URL_PARSED.protocol !== "http:" && API_BASE_URL_PARSED.protocol !== "https:") {
  throw new Error("VITE_API_BASE_URL must use HTTP or HTTPS");
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      error.config?.url !== "/auth/login" &&
      localStorage.getItem(TOKEN_STORAGE_KEY)
    ) {
      window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
    }

    throw error;
  },
);

export default api;
