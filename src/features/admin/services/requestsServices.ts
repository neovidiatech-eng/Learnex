import api from "../../../lib/axios";
import type {
    RequestFilterParams,
    RequestPriority,
    RequestStatus,
    RequestTab,
    RequestType,
    RequestsResponse,
    RequestStatsResponse
} from "../../../types/requests";

export const getRequests = async (
    paramsOrPage?: RequestFilterParams | string | number,
    limit?: string | number,
    search?: string,
    tab?: RequestTab | string,
    type?: RequestType | string,
    priority?: RequestPriority | string,
    status?: RequestStatus | string
): Promise<RequestsResponse> => {
    const params: RequestFilterParams | undefined =
        typeof paramsOrPage === "object"
            ? paramsOrPage
            : paramsOrPage !== undefined
            ? {
                  page: paramsOrPage,
                  limit,
                  ...(search ? { search } : {}),
                  ...(tab ? { tab } : {}),
                  ...(type ? { type } : {}),
                  ...(priority ? { priority } : {}),
                  ...(status ? { status } : {}),
              }
            : undefined;

    const response = await api.get<RequestsResponse>(`/api/v1/admin/requests`, { params });
    return response.data;
};

export const getStatsRequests = async (tab: RequestTab | string): Promise<RequestStatsResponse> => {
    const response = await api.get<RequestStatsResponse>(`/api/v1/admin/requests/stats`, {
        params: { tab }
    });
    return response.data;
};

export const getRequestById = async (requestId: string) => {
    const response = await api.get(`/api/v1/admin/requests/${requestId}`);
    return response.data;
};
export const approveRequest = async (requestId: string) => {
    const response = await api.patch(`/api/v1/admin/requests/${requestId}/approve`);
    return response.data;
};
export const rejectRequest = async (requestId: string, rejectionReason: string) => {
    const response = await api.patch(`/api/v1/admin/requests/${requestId}/reject`, { rejectionReason });
    return response.data;
};
    