import api from "../../../lib/axios";
import type { GetCategoriesResponse } from "../../../types/categories"
import type { CreateCategoriesPayload } from "../../../types/categories";
import type { Categories } from "../../../types/categories";
import type { UpdateCategoryPayload } from "../../../types/categories";


export const getCategories = async (page: number, limit: number, search: string, locale: string): Promise<GetCategoriesResponse> => {
    const response = await api.get(`/api/v1/admin/categories/?page=${page}&limit=${limit}&search=${search}&locale=${locale}`)
    return response.data
}


export const createCategories = async (data: CreateCategoriesPayload): Promise<GetCategoriesResponse> => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("slug", data.slug || data.name.toLowerCase().trim().replace(/\s+/g, '-'));
    formData.append("locale", data.locale || "en");
    formData.append("image", data.image);

    const response = await api.post('/api/v1/admin/categories', formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};


export const getCategoriesById = async (id: string): Promise<Categories> => {
    const response = await api.get(`/api/v1/admin/categories/${id}`)
    return response.data?.data?.category ?? response.data?.data ?? response.data;

}

export const updateCategories = async (id: string, data: UpdateCategoryPayload): Promise<Categories> => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("slug", data.slug || data.name.toLowerCase().trim().replace(/\s+/g, '-'));
    formData.append("locale", data.locale || "en");
    if (data.image) {
        formData.append("image", data.image);
    }
    const response = await api.patch(`/api/v1/admin/categories/${id}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};


export const deleteCategories = async (id:string)=>{
    const response = await api.delete(`/api/v1/admin/categories/${id}`)
    return response.data;
}