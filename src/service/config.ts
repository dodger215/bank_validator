import axios from "axios";

export const configService = axios.create({
  baseURL: "https://api.paystack.co",
  timeout: 5000,
});

configService.interceptors.request.use((config) => {
  if (process.env.SECRET_KEY) {
    config.headers.Authorization = `Bearer ${process.env.SECRET_KEY}`;
  }
  config.headers["Content-Type"] = "application/json";
  return config;
});