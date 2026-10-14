import { useQuery } from "@tanstack/react-query";
import { getPlans, type GetPlanParams, getPlanById } from "../services/plansService";

export const useGetPlans = (params: GetPlanParams) => {
  return useQuery({
    queryKey: ['plans', params],
    queryFn: () => getPlans(params),
    throwOnError: true

  })
}


export const useGetPlanById = (id?: string | null, lang: string = 'en') => {
  return useQuery({
    queryKey: ['plan', id, lang],
    queryFn: () => getPlanById(id!, lang),
    enabled: Boolean(id),
  });
};



