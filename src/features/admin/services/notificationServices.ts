import api from "../../../lib/axios";
import type { GetNotificationsResponse } from "../../../types/notification";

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
