import api from "../../../lib/axios";
import type { Coupon, CouponsResponse, CreateCouponPayload, UpdateCouponPayload } from "../../../types/coupons";

export const getCoupons = async(page: number, limit: number, search?: string): Promise<CouponsResponse> => {
    const searchParam = search ? `&search=${encodeURIComponent(search)}` : '';
    const response = await api.get(`/api/v1/admin/coupons?page=${page}&limit=${limit}${searchParam}`);
    return response.data;
}

export const createCoupons = async (data: CreateCouponPayload) => {
    const response = await api.post(`/api/v1/admin/coupons`, data);
    return response.data;
}

export const getCouponById = async (id: string): Promise<Coupon> => {
    const response = await api.get(`/api/v1/admin/coupons/${id}`);
    return response.data?.data?.coupon ?? response.data?.data ?? response.data;
}

export const activeCoupon = async (id: string) : Promise<Coupon> => {
    const response = await api.patch(`/api/v1/admin/coupons/${id}/toggle-status`);
    return response.data;
}

export const updateCoupon = async (id: string, data: UpdateCouponPayload) : Promise<Coupon> => {
    const response = await api.patch(`/api/v1/admin/coupons/${id}`, data);
    return response.data;
}

export const deleteCoupon = async (id: string) => {
    const response = await api.delete(`/api/v1/admin/coupons/${id}`);
    return response.data;
}