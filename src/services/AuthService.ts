import axios from "axios";
import api from "../lib/axios";
import { baseURL } from "../const";
import type { LoginInput } from "../lib/schema/LoginSchema";

export const login = async (data: LoginInput) => {
  const response = await api.post("/api/v1/admin/auth/login", data);
  return response.data;
};

export const refreshAccessToken = async () => {
  const refreshToken = localStorage.getItem("refresh_token") || sessionStorage.getItem("refresh_token");
  const response = await axios.get(`${baseURL}/api/v1/admin/auth/refresh-token`, {
      headers: {
          Authorization: `Bearer ${refreshToken}`
      }
  });
  return response.data;
}


export const logOut = async ()=>{
  try {
    const response = await api.post("/api/v1/admin/auth/logout")
    return response.data
  } finally {
    localStorage.removeItem("access_token");
    sessionStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    sessionStorage.removeItem("refresh_token");
    window.location.href = "/login";
  }
}