import api from "../../../lib/axios";
import type { GetReportsResponse } from "../../../types/report";

export const getReports = async (year: string): Promise<GetReportsResponse> => {
    const response = await api.get<GetReportsResponse>(`/api/v1/admin/reports?year=${year}`);
    return response.data;
};

export const exportPdf = async (year: string): Promise<Blob> => {
    const response = await api.get(`/api/v1/admin/reports/pdf?year=${year}`, {
        responseType: 'blob',
    });
    return response.data;
}; 

export const exportExcel = async (year: string): Promise<Blob> => {
    const response = await api.get(`/api/v1/admin/reports/excel?year=${year}`, {
        responseType: 'blob',
    });
    return response.data;
};