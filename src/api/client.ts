import axios from "axios";
import * as SecureStore from "expo-secure-store";

export const API_BASE_URL = "https://aroundmyanmar.com/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("accessToken");
  if (token) {
    config.headers = {
      ...(config.headers || {}),
      Authorization: `Bearer ${token}`,
    } as any; // 👈 cast fixes TS typing issue
  }

  return config;
});