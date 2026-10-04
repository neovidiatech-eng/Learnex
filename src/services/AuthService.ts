import axios from "axios";
import api from "../lib/axios";
import { baseURL } from "../const";
import type { LoginInput } from "../lib/schema/LoginSchema";

export const login = async (data: LoginInput) => {
  const response = await api.post("/api/v1/admin/auth/login", data);
  return response.data;
};

export const refreshAccessToken = async () => {
  const response = await axios.get(`${baseURL}/api/v1/admin/auth/refresh-token`, {
      withCredentials: true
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
    window.location.href = "/login";
  }
}