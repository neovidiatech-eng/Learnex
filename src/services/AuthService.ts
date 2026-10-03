import api from "../lib/axios";
import type { LoginInput } from "../lib/schema/LoginSchema";

export const login = async (data: LoginInput) => {
  const response = await api.post("/api/v1/admin/auth/login", data);
  return response.data;
};