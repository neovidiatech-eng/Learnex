import { Pagination } from "antd";

export interface Categories {
    id: string;
    slug: string;
    description?: string;
    image?: File | string | { url?: string; secure_url?: string; path?: string; [key: string]: any };
    imageUrl?: string;
    image_url?: string;
    coursesCount: number;
    studentsCount: number;
    createdAt: string;
    updatedAt: string;
    translations: Translations[];
}

export interface Translations {
    id: string;
    locale: string;
    name: string;
    description: string;
}

export interface Pagination {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
}

export interface GetCategoriesResponse {
    message: string;
    data: {
        categories: Categories[];
        pagination: Pagination;
    }
}

export interface CreateCategoriesPayload {
    name: string;
    description: string;
    slug: string;
    locale: string;
    image:File;
}


export interface UpdateCategoryPayload {
    name: string;
    description: string;
    slug?: string;
    locale: string;
    image?: File;
}