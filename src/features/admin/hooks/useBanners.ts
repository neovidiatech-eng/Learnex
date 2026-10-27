import { useQuery, useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createBanner, deleteBanner, getAllBanners, getBannerById, updateBanner, updateStatus, reorderBanner, type GetBannersParams } from "../services/bannersService";
import type { BannerFormData } from "../../../lib/schema/BannerSchema";

export const useGetAllBanners = (params: GetBannersParams) => {
    return useQuery({
        queryKey: ['banners', params],
        queryFn: () => getAllBanners(params),
    });
};

export type GetInfiniteBannersParams = Omit<GetBannersParams, 'page'>;

export const useGetInfiniteBanners = (params: GetInfiniteBannersParams) => {
    return useInfiniteQuery({
        queryKey: ['banners', 'infinite', params],
        queryFn: ({ pageParam = 1 }) =>
            getAllBanners({
                ...params,
                page: pageParam as number,
            }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            const pagination = lastPage?.data?.pagination;
            if (pagination?.hasNextPage) {
                return pagination.page + 1;
            }
            return undefined;
        },
    });
};

export const useGetBannerById = (id?: string, locale: string = 'en', enabled: boolean = true) => {
    return useQuery({
        queryKey: ['banner', id, locale],
        queryFn: () => getBannerById(id!, locale),
        enabled: Boolean(id) && enabled,
    });
};

export const useCreateBanner = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: FormData | BannerFormData) => createBanner(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["banners"] });
        },
    });
};

export const useUpdateBanner = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: FormData | BannerFormData }) =>
            updateBanner(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["banners"] });
        },
    });
};

export const useUpdateStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
            updateStatus(id, isActive),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["banners"] });
            if (variables?.id) {
                queryClient.invalidateQueries({ queryKey: ["banner", variables.id] });
            }
        },
    });
};

export const useReorderBanner = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, order }: { id: string; order: number }) =>
            reorderBanner(id, order),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["banners"] });
            if (variables?.id) {
                queryClient.invalidateQueries({ queryKey: ["banner", variables.id] });
            }
        },
    });
};

export const useDeleteBanner = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => deleteBanner(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["banners"] });
        },
    });
};
