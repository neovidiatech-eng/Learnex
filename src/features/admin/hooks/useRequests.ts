import { useQuery } from "@tanstack/react-query";
import { getRequests, getStatsRequests } from "../services/requestsServices";
import type {
    RequestFilterParams,
    RequestPriority,
    RequestStatus,
    RequestTab,
    RequestType
} from "../../../types/requests";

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