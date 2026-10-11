import api from "../../../lib/axios";
import type { GetRolesResponse } from "../../../types/role";

export const getRoles=async(page:number,limit:number,search?:string):Promise<GetRolesResponse>=>{
    const response = await api.get(`/api/v1/admin/roles?search=${search}&page=${page}&limit=${limit}`)
    return response.data;
}
    
