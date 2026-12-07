
import axios, { type InternalAxiosRequestConfig } from "axios";
import { tokenStorage } from "./tokenStorage";

const API_URL = "http://localhost:5001/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Shared refresh request prevents simultaneous requests
// from trying to rotate the same refresh token.
let refreshPromise: Promise<string> | null = null;

const refreshAccessToken = async (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${API_URL}/auth/refresh`, {
        refreshToken: tokenStorage.getRefreshToken(),
      })
      .then((response) => {
        const { accessToken, refreshToken } = response.data.data;

        tokenStorage.setTokens(accessToken, refreshToken);

        return accessToken as string;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

// Attach access token to outgoing requests.
api.interceptors.request.use((config) => {
  const accessToken = tokenStorage.getAccessToken();

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// Automatically refresh expired access tokens.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || "";

    if (
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register") ||
      requestUrl.includes("/auth/refresh") ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const refreshToken = tokenStorage.getRefreshToken();

      if (!refreshToken) {
        throw new Error("No refresh token available");
      }

      const accessToken = await refreshAccessToken();

      // Logout must use the newly rotated refresh token.
      if (requestUrl.includes("/auth/logout")) {
        originalRequest.data = {
          ...originalRequest.data,
          refreshToken: tokenStorage.getRefreshToken(),
        };
      }

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      tokenStorage.clearTokens();
      window.location.assign("/login");

      return Promise.reject(refreshError);
    }
  }
);

export default api;
