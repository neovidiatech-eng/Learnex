import { getAllCertificates, getCertificatesById } from "../services/certificatesService";
import { useQuery } from "@tanstack/react-query";
import { type CertificatesResponse, type Certificates } from "../../../types/certificates";

export const useGetAllCertificates = (page: number = 1, limit: number = 10, search: string = "") => {
    return useQuery<CertificatesResponse>({
        queryKey: ['certificates', page, limit, search],
        queryFn: () => getAllCertificates(page, limit, search),
    });
};

export const useGetCertificateById = (id?: string, enabled: boolean = true) => {
    return useQuery<Certificates>({
        queryKey: ['certificates', id],
        queryFn: () => getCertificatesById(id!),
        enabled: Boolean(id) && enabled,
    });
};
