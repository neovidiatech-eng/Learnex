import api from "../../../lib/axios";
import type { GetOffersResponse, GetOfferByIdResponse, CreateOfferPayload, UpdateOfferPayload, UpdateOfferStatusPayload } from "../../../types/offers";

export const getOffers = async (limit: string, page: string , locale : string): Promise<GetOffersResponse> => {
  const response = await api.get(`/api/v1/admin/offers`, { params: { limit, page , locale} });
  return response.data
}

export const getOfferById = async (offerId: string): Promise<GetOfferByIdResponse> => {
    const response = await api.get(`/api/v1/admin/offers/${offerId}`);
    return response.data
}

export const deleteoffer = async (offerId: string) => {
    const response = await api.delete(`/api/v1/admin/offers/${offerId}`);
    return response.data
}

export const createOffer = async (payload: CreateOfferPayload) =>{
    const response = await api.post(`/api/v1/admin/offers` , payload);
    return response.data
}

export const updateOffer = async (offerId: string , payload: UpdateOfferPayload) =>{
    const response = await api.patch(`/api/v1/admin/offers/${offerId}` , payload);
    return response.data
}

export const updateOfferStatus = async (offerId: string , payload: UpdateOfferStatusPayload) =>{
    const response = await api.patch(`/api/v1/admin/offers/${offerId}/status` , payload);
    return response.data
}