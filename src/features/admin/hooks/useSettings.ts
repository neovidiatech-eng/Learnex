import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getSettings, updatePageContent, updateAppInfo, getAppInfo, getCommission, updateCommission } from "../services/settingsService";
import type { UpdatePagePayload, UpdateAppInfoPayload, CommissionPayload } from "../../../types/settings";

export const useSettings = (
    page: number = 1,
    limit: number = 10,
    search: string = "",
    locale: string = "ar"
) => {
    return useQuery({
        queryKey: ['settings', page, limit, search, locale],
        queryFn: () => getSettings(page, limit, search, locale),
    });
};

export const useAppInfo = () => {
    return useQuery({
        queryKey: ['app-info'],
        queryFn: getAppInfo,
    });
};

export const useUpdatePageContent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ slug, data }: { slug: string; data: UpdatePagePayload }) =>
            updatePageContent(slug, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['settings'] });
        },
    });
};

export const useUpdateAppInfo = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: UpdateAppInfoPayload) => updateAppInfo(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['settings'] });
            queryClient.invalidateQueries({ queryKey: ['app-info'] });
        },
    });
};

export const useGetCommission = () => {
    return useQuery({
        queryKey: ['commission'],
        queryFn: () => getCommission(),
    })
}

export const useUpdateCommission = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CommissionPayload) => updateCommission(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['commission'] });
        },
    })
}