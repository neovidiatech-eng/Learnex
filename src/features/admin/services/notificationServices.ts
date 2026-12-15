import api from "../../../lib/axios";
import type { GetNotificationsResponse, CreateNotificationPayload } from "../../../types/notification";

export const getAllNotifications = async (page: number, limit: number): Promise<GetNotificationsResponse> => {
  const response = await api.get(`/api/v1/notification?page=${page}&limit=${limit}`);
  return response.data;
};

export const getUnreadNotificationCount = async (): Promise<number> => {
  const response = await api.get(`/api/v1/notification/unread-count`);
  const d = response.data;
  return Number(d?.data?.unreadCount ?? d?.data?.count ?? d?.unreadCount ?? d?.count ?? 0);
};

export const readNotification = async (id: string): Promise<GetNotificationsResponse> => {
  const response = await api.patch(`/api/v1/notification/${id}/read`);
  return response.data;
};

export const markAllNotificationsAsRead = async (): Promise<GetNotificationsResponse> => {
  const response = await api.patch(`/api/v1/notification/read-all`);
  return response.data;
};

export const createNotification = async (data: CreateNotificationPayload) => {
  const response = await api.post(`/api/v1/notification`, data);
  return response.data;
};

export const getOffersNotifications = async (
  page: string,
  limit: string,
  type: string,
  scope?: string
): Promise<GetNotificationsResponse> => {
  const params = new URLSearchParams({ page, limit, type });
  if (scope) params.append("scope", scope);
  const response = await api.get(`/api/v1/notification?${params.toString()}`);
  return response.data;
};

export const deleteNotification = async (id: string): Promise<GetNotificationsResponse> => {
  const response = await api.delete(`/api/v1/notification/${id}`);
  return response.data;
};
