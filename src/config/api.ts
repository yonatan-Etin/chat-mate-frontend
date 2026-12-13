import axios from "axios";
import { authModel } from "@/modules/auth/models/authModel";
import { TOKEN_STORAGE_KEY } from "@/modules/auth/utils/const";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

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
      authModel.logout();
    }

    throw error;
  },
);

export default api;
