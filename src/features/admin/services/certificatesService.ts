import api from "../../../lib/axios";

export const getAllCertificates = async (page: number = 1, limit: number = 10, search: string = "") => {
    const response = await api.get(`/api/v1/admin/certificates?page=${page}&limit=${limit}${search}`);
    return response.data;
};

export const getCertificatesById = async (id: string) => {
    const response = await api.get(`/api/v1/admin/certificates/${id}`);
    return response.data?.data?.certificate ?? response.data?.data ?? response.data;
};

