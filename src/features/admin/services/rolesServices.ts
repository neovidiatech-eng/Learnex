import api from "../../../lib/axios";
import type { GetRolesResponse, GetPermissionsResponse, CreateRolePayload, UpdateRolePayload } from "../../../types/role";

export const getRoles=async(page:number,limit:number,):Promise<GetRolesResponse>=>{
    const response = await api.get(`/api/v1/admin/roles?page=${page}&limit=${limit}`)
    return response.data;
}

export const getRoleById = async (roleId: string) => {
    const response = await api.get(`/api/v1/admin/roles/${roleId}`);
    return response.data;
}

export const getPermissions = async (page?: number, limit?: number): Promise<GetPermissionsResponse> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    const query = params.toString() ? `?${params.toString()}` : "";
    const response = await api.get(`/api/v1/admin/roles/permissions${query}`);
    return response.data;
}

export const createRole = async (payload: CreateRolePayload) => {
    const response = await api.post(`/api/v1/admin/roles`, payload);
    return response.data;
}
    
export const updateRole = async(roleId:string,payload:UpdateRolePayload)=>{
    const response=await api.patch(`/api/v1/admin/roles/${roleId}`,payload)
    return response.data
}

export const deleteRole = async(roleId:string)=>{
    const response=await api.delete(`/api/v1/admin/roles/${roleId}`)
    return response.data
}