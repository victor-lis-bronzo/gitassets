import axios, { type AxiosInstance } from "axios";
import { getSession, signOut } from "next-auth/react";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || "não leu direito",
});

api.interceptors.request.use(
  async (config) => {
    const session = await getSession();

    if (session?.accessToken) {
      config.headers.Authorization = `Bearer ${session.accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      error.response?.data?.code === "SESSION_INVALIDATED"
    ) {
      signOut({ callbackUrl: "/login" });
    }
    return Promise.reject(error);
  }
);

export const useAPI = () => {
  const instance = axios.create({
    baseURL:
      process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || "não leu direito",
  });

  instance.interceptors.request.use(
    async (config) => {
      const session = await getSession();

      if (session?.accessToken) {
        config.headers.Authorization = `Bearer ${session.accessToken}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (
        error.response?.status === 401 &&
        error.response?.data?.code === "SESSION_INVALIDATED"
      ) {
        signOut({ callbackUrl: "/login" });
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

export default api;
