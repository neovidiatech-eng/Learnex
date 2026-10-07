import api from "../../../lib/axios";
import type { StaffListResponse } from "../../../types/staff";

export const getAllStaff = async (page: number = 1, limit: number = 10) => {
  const response = await api.get<StaffListResponse>(`api/v1/admin/staff?page=${page}&limit=${limit}`);
  return response.data;
};
    