import api from "../../../lib/axios";
import { type CertificatesResponse, type Certificates } from "../../../types/certificates";

export const getAllCertificates = async (
    page: number = 1,
    limit: number = 10,
    search: string = ""
): Promise<CertificatesResponse> => {
    const params: Record<string, any> = { page, limit };
    if (search.trim()) params.search = search.trim();

    const response = await api.get<CertificatesResponse>("/api/v1/admin/certificates", { params });
    return response.data;
};

export const getCertificatesById = async (id: string): Promise<Certificates> => {
    const response = await api.get(`/api/v1/admin/certificates/${id}`);
    return response.data?.data?.certificate ?? response.data?.data ?? response.data;
};

export const verifyCertificate = async (certificateId: string) => {
    const response = await api.patch(`/api/v1/admin/teachers/certificate/${certificateId}/verify`);
    return response.data;
};

export const rejectCertificate = async (certificateId: string, rejectionReason: string) => {
    const response = await api.patch(`/api/v1/admin/teachers/certificate/${certificateId}/reject`, {
        rejectionReason,
    });
    return response.data;
};
