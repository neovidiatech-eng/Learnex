import api from "../../../lib/axios";
import type { FinanceOverViewResponse } from "../../../types/finance";

export const getFinanceOverView = async (year: number, locale: string): Promise<FinanceOverViewResponse> => {
    const response = await api.get<FinanceOverViewResponse>(`/api/v1/admin/finance/overview?year=${year}&locale=${locale}`);
    return response.data;
};


export const exportExcel = async () => {
    const response = await api.get(`/api/v1/admin/finance/export`, { responseType: 'blob' })
    return response.data
}