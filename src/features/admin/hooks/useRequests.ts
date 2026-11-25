import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { approveRequest, getRequestById, getRequests, getStatsRequests, rejectRequest } from "../services/requestsServices";
import type {
    RequestFilterParams,
    RequestPriority,
    RequestStatus,
    RequestTab,
    RequestType
} from "../../../types/requests";
import { message } from "antd";

export const useRequests = (
    paramsOrPage: RequestFilterParams | string | number = "1",
    limit: string | number = "10",
    search?: string,
    tab?: RequestTab | string,
    type?: RequestType | string,
    priority?: RequestPriority | string,
    status?: RequestStatus | string
) => {
    const params: RequestFilterParams =
        typeof paramsOrPage === "object"
            ? paramsOrPage
            : {
                  page: paramsOrPage,
                  limit,
                  ...(search ? { search } : {}),
                  ...(tab ? { tab } : {}),
                  ...(type ? { type } : {}),
                  ...(priority ? { priority } : {}),
                  ...(status ? { status } : {}),
              };

    return useQuery({
        queryKey: ["requests", params],
        queryFn: () => getRequests(params),
    });
};


export const useStatsRequests = (tab: RequestTab | string) => {
    return useQuery({
        queryKey: ["requests-stats", tab],
        queryFn: () => getStatsRequests(tab),
    });
};

export const useRequestById = (requestId?: string | null, enabled: boolean = true) => {
    return useQuery({
        queryKey: ["requests", requestId],
        queryFn: () => getRequestById(requestId!),
        enabled: Boolean(requestId) && enabled,
    });
};

export const useApproveRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (requestId: string) => approveRequest(requestId),
        onSuccess: (_data, requestId) => {
            message.success("Request approved successfully");
            queryClient.invalidateQueries({ queryKey: ["requests"] });
            queryClient.invalidateQueries({ queryKey: ["requests-stats"] });
            queryClient.invalidateQueries({ queryKey: ["requests", requestId] });
            queryClient.invalidateQueries({ queryKey: ["course"] });
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            queryClient.invalidateQueries({ queryKey: ["teacher-courses"] });
        },
        onError: (error: any) => {
            message.error(error?.response?.data?.message || "Failed to approve request");
        }
    });
};

export const useRejectRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({requestId, rejectionReason}: {requestId: string, rejectionReason: string}) => rejectRequest(requestId, rejectionReason),
        onSuccess: (_data, { requestId }) => {
            message.success("Request rejected successfully");
            queryClient.invalidateQueries({ queryKey: ["requests"] });
            queryClient.invalidateQueries({ queryKey: ["requests-stats"] });
            queryClient.invalidateQueries({ queryKey: ["requests", requestId] });
            queryClient.invalidateQueries({ queryKey: ["course"] });
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            queryClient.invalidateQueries({ queryKey: ["teacher-courses"] });
        },
        onError: (error: any) => {
            message.error(error?.response?.data?.message || "Failed to reject request");
        }
    });
};