import { useQuery } from "@tanstack/react-query";
import { getActivityLogs, getActivityLogsById, getStatsLogs } from "../services/logsServices";
import type { GetActivityLogsResponse, LogsStatsResponse, ActivityLog } from "../../../types/logs";

export const useActivityLogs = (page: number = 1, limit: number = 10, action?: string) => {
  return useQuery<GetActivityLogsResponse>({
    queryKey: ["activity-logs", page, limit, action],
    queryFn: () => getActivityLogs(page, limit, action),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useStatsLogs = () => {
  return useQuery<LogsStatsResponse>({
    queryKey: ["stats-logs"],
    queryFn: getStatsLogs,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useActivityLogsById = (id?: string, enabled = true) => {
  return useQuery<ActivityLog>({
    queryKey: ["activity-logs", id],
    queryFn: () => getActivityLogsById(id!),
    enabled: !!id && enabled,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};