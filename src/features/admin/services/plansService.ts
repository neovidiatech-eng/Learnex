import api from "../../../lib/axios";
import type { Plan, PlansResponse } from "../../../types/plan";

export interface GetPlanParams {
  page?: number;
  limit?: number;
  search?: string;
  teacherId?: string;
  sortOrder?: "asc" | "desc";
  lang?: string;
}

export const getPlans = async (params: GetPlanParams = {}): Promise<PlansResponse> => {
  const {
    page = 1,
    limit = 10,
    search = '',
    teacherId = '',
    sortOrder = 'asc',
    lang = 'en',
  } = params;

  const query = new URLSearchParams();
  query.append('page',String(page));
  query.append('limit',String(limit));
  if(search) query.append('search',search);
  if(teacherId) query.append('teacherId',teacherId);
  if(sortOrder) query.append('sortOrder',sortOrder);
  if(lang) query.append('lang',lang)

const response = await api.get(`/api/v1/admin/plans?${query.toString()}`);
return response.data


}

export const getPlanById = async (id: string, lang: string = "en"): Promise<Plan> => {
  const response = await api.get(`/api/v1/admin/plans/${id}?lang=${lang}`);
  return response.data?.data?.plan || response.data?.data || response.data?.plan || response.data;
};

