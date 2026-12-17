
import API_BASE_URL from "@/constants/base-url";
import useAuthStore from "@/store/authStore";
import axios, { AxiosInstance, AxiosError } from "axios";

interface ApiInstance extends AxiosInstance {
  authorize: (token: string) => void;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 50000,
  // withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json" ,
  },
}) as ApiInstance;


api.authorize = function (token: string) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

api.interceptors.request.use((config) => {
  const { user, hasHydrated } = useAuthStore.getState();

  if (!hasHydrated) return config;

  if (user?.token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${user.token}`;
  }

  return config;
});



api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<unknown>) => {
      const status = error.response?.status;
  
      const message =
        (error.response?.data as { message?: string })?.message ||
        error.message ||
        "Something went wrong";
  
      if (status === 401) {
        useAuthStore.getState().logout();
      }
  
      return Promise.reject({
        status,
        message,
        originalError: error,
      });
    }
  );
  

export default api;
