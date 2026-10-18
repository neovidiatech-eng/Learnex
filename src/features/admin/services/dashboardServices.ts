import api from "../../../lib/axios";
import type { DashboardResponse } from "../../../types/dashboard";

export const getDashboard = async (year:number , locale:string) =>{
const response = await api.get(`/api/v1/admin/states?year=${year}&locale=${locale}`);
return response.data as DashboardResponse;
}