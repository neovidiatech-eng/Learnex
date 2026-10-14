import api from "../../../lib/axios";
import type { GetNotificationsResponse, CreateNotificationPayload } from "../../../types/notification";

export const getAllNotifications = async (page:number , limit:number):Promise<GetNotificationsResponse> => {
    const response = await api.get(`/api/v1/notification?page=${page}&limit=${limit}`);
    return response.data;
}

export const readNotification = async (id: string):Promise<GetNotificationsResponse> => {
    const response = await api.patch(`/api/v1/notification/${id}/read`);
    return response.data;
}

export const markAllNotificationsAsRead = async ():Promise<GetNotificationsResponse> => {
    const response = await api.patch(`/api/v1/notification/read-all`);
    return response.data;
}

export const deleteNotification = async (id: string):Promise<GetNotificationsResponse> => {
    const response = await api.delete(`/api/v1/notification/${id}`);
    return response.data;
}

export const createNotification = async (data: CreateNotificationPayload) => {
    const response = await api.post(`/api/v1/notification`, data);
    return response.data;
}