import type { GetCategoriesResponse, UpdateCategoryPayload } from "../../../types/categories";
import { deleteCategories, getCategories, updateCategories } from "../services/categoriesService";
import { useQuery } from "@tanstack/react-query";
import { createCategories } from "../services/categoriesService"
import type { CreateCategoriesPayload } from "../../../types/categories"
import { useQueryClient } from "@tanstack/react-query"
import { useMutation } from "@tanstack/react-query"
import type {Categories} from "../../../types/categories";
import { getCategoriesById } from "../services/categoriesService";



export const useGetCategories = (page: number = 1, limit: number = 10, search: string = "", locale: string = "en") => {
    return useQuery<GetCategoriesResponse>({
        queryKey: ["categories", page, limit, search, locale],
        queryFn: () => getCategories(page, limit, search, locale),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}


export const useCreateCategories = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateCategoriesPayload) => createCategories(data),
        onSuccess: () => {
            queryClient.invalidateQueries(
                { queryKey: ['categories'] }
            )
        }
    }
    )
}

export const useGetCategoryById = (id?: string, enabled = true) => {
    return useQuery<Categories>({
        queryKey: ["categories", id],
        queryFn: () => getCategoriesById(id!),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
        enabled: !!id && enabled,
    });
};


export const useUpdateCategories = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateCategoryPayload }) => updateCategories(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
    });
};


export const useDeleteCategories = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteCategories(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
    });
};