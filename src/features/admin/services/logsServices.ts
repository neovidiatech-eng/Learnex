import api from "../../../lib/axios";
import type { ActivityLog, GetActivityLogsResponse, LogsStatsResponse } from "../../../types/logs";

export const getStatsLogs = async (): Promise<LogsStatsResponse> => {
  const response = await api.get(`/api/v1/admin/activityLogs/stats`);
  return response.data;
};

export const getActivityLogs = async (
  page: number = 1,
  limit: number = 10,
  action?: string
): Promise<GetActivityLogsResponse> => {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  const act = (action || "all").toLowerCase();
  params.append("action", act);
  const response = await api.get(`/api/v1/admin/activityLogs?${params.toString()}`);
  return response.data;
};

export const getActivityLogsById = async (id: string): Promise<ActivityLog> => {
  const response = await api.get(`/api/v1/admin/activityLogs/${id}`);
  return response.data?.data?.log ?? response.data?.data ?? response.data;
};