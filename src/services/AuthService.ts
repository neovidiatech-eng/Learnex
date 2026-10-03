import api from "../lib/axios";
import type { LoginInput } from "../lib/schema/LoginSchema";

export const login = async (data: LoginInput) => {
  const response = await api.post("/api/v1/admin/auth/login", data);
  return response.data;
};

export const refreshAccessToken = async () => {
  const response = await api.get("/api/v1/admin/auth/refresh-token");
  return response.data;
}


export const logOut = async ()=>{
  const response = await api.post("/api/v1/admin/auth/logout")
  return response.data
}