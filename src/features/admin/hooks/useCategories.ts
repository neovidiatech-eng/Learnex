import type { GetCategoriesResponse } from "../../../types/categories";
import { getCategories } from "../services/categoriesService";
import { useQuery } from "@tanstack/react-query";
import { createCategories } from "../services/categoriesService"
import type { CreateCategoriesPayload } from "../../../types/categories"
import { useQueryClient } from "@tanstack/react-query"
import { useMutation } from "@tanstack/react-query"
import type {Categories} from "../../../types/categories";
import { getCategoriesById } from "../services/categoriesService";



export const useGetCategories = (page: number, limit: number, search: string, locale: string) => {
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
export const useGetCategoryById = (id?: string) => {
    return useQuery<Categories>({
        queryKey: ["categories", id],
        queryFn: () => getCategoriesById(id!),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
};