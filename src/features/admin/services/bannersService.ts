import api from "../../../lib/axios";
import type { BannerFormData } from "../../../lib/schema/BannerSchema";
import { type Banners, type BannersResponse } from "../../../types/banners";



export interface GetBannersParams {
    page?: number;
    limit?: number;
    search?: string;
    locale?: string;
    isActive?: boolean;
}
export const getAllBanners = async (params:GetBannersParams) =>{
    const urlParams = new URLSearchParams()
    if(params.page)urlParams.append('page',params.page.toString());
    if(params.limit)urlParams.append('limit',params.limit.toString());
    if(params.search)urlParams.append('search',params.search);
    if(params.locale)urlParams.append('locale',params.locale);
    if(params.isActive!==undefined)urlParams.append('isActive',params.isActive.toString());
    
const response = await api.get<BannersResponse>(`api/v1/admin/banners?${urlParams.toString()}`)
return response.data
}

export const getBannerById = async (id: string, locale: string = 'en'): Promise<Banners> => {
    const response = await api.get(`api/v1/admin/banners/${id}?locale=${locale}`);
    return response.data?.data?.banner ?? response.data?.data?.banners ?? response.data?.data ?? response.data;
};

export const createBanner = async (payload: FormData | BannerFormData) => {
    const response = await api.post<BannersResponse>('/api/v1/admin/banners', payload);
    return response.data;
};

export const updateBanner = async (id: string, payload: FormData | BannerFormData) => {
    const response = await api.patch<BannersResponse>(`/api/v1/admin/banners/${id}`, payload);
    return response.data;
};


export const updateStatus= async (id:string,isActive:boolean) =>{
    const response = await api.patch<BannersResponse>(`/api/v1/admin/banners/${id}/status`, { isActive });
    return response.data;
}

export const reorderBanner =async (id:string,order:number)=>{
    const response = await api.patch<BannersResponse>(`/api/v1/admin/banners/${id}/re-order`, { order });
    return response.data;
}

export const deleteBanner = async (id: string) => {
    const response = await api.delete<BannersResponse>(`/api/v1/admin/banners/${id}`);
    return response.data;
};
