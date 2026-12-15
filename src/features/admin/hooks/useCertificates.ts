import { getAllCertificates, getCertificatesById, verifyCertificate, rejectCertificate } from "../services/certificatesService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

export const useVerifyCertificate = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (certificateId: string) => verifyCertificate(certificateId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['certificates'] });
            queryClient.refetchQueries({ queryKey: ['certificates'] });
        },
    });
};

export const useRejectCertificate = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ certificateId, rejectionReason }: { certificateId: string; rejectionReason: string }) =>
            rejectCertificate(certificateId, rejectionReason),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['certificates'] });
            queryClient.refetchQueries({ queryKey: ['certificates'] });
        },
    });
};
