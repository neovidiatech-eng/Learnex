// Logs Statistics
export interface LogsStats {
  total: number;
  login: number;
  logout: number;
  failed: number;
}

export interface GetLogsStatsResponse {
  message: string;
  data: LogsStats;
}

export type LogsStatsResponse = GetLogsStatsResponse;

// Activity Log Item
export interface ActivityLog {
  id: string;
  actorId: string;
  userName: string;
  role: string;
  action: string;
  module: string;
  status: "SUCCESS" | "FAILED" | string;
  ipAddress: string;
  createdAt: string;
}

// Activity Logs List Data & Response
export interface ActivityLogsData {
  logs: ActivityLog[];
  total: number;
  page: number;
  limit?: number;
}

export interface GetActivityLogsResponse {
  message: string;
  data: ActivityLogsData;
}

export type ActivityLogsResponse = GetActivityLogsResponse;
export type GetLogsResponse = GetActivityLogsResponse;
