import api from "../../../lib/axios";
import type { CreateStaffPayload, Staff, StaffListResponse, StaffRolesResponse, UpdateStaffPayload } from "../../../types/staff";

export const getAllStaff = async (page: string, limit: string, search: string, status?: string, roleId?: string) : Promise<StaffListResponse> => {
  let url = `/api/v1/admin/staff?page=${page}&limit=${limit}&search=${search}`;
  if (status) {
    url += `&status=${status}`;
  }
  if (roleId && roleId !== "All Roles") {
    url += `&roleId=${roleId}`;
  }
  const response = await api.get(url);
  return response.data;
};

export const createStaff = async (data :CreateStaffPayload ) : Promise<Staff> =>{
  const response = await api.post(`/api/v1/admin/staff`, data);
  return response.data;
}

export const getStaffRoles = async() : Promise<StaffRolesResponse> =>{
  const response = await api.get(`/api/v1/admin/staff/roles`);
  return response.data;
}

export const getStaffById = async(staffId : string) : Promise<Staff> =>{
  const response = await api.get(`/api/v1/admin/staff/${staffId}`);
  return response.data;
}

export const exportStaff = async () => {
  const response = await api.get(`/api/v1/admin/staff/export`,{responseType: "blob"});
  return response.data;
}

export const updateStaffStatus = async(staffId : string, status: string) : Promise<any> =>{
  const response = await api.patch(`/api/v1/admin/staff/${staffId}/status`, { status });
  return response.data;
}

export const updateStaff = async(staffId : string, data : UpdateStaffPayload ) : Promise<Staff> =>{
  const response = await api.patch(`/api/v1/admin/staff/${staffId}`, data);
  return response.data;
}

export const deleteStaff = async(staffId : string) : Promise<Staff> =>{
  const response = await api.delete(`/api/v1/admin/staff/${staffId}`);
  return response.data;
}