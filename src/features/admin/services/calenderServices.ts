import api from "../../../lib/axios";
import type { CalendarResponse } from "../../../types/calender";

export const getCalender = async (month: string, year: string): Promise<CalendarResponse> => {
  const response = await api.get(`/api/v1/admin/calendar?month=${month}&year=${year}`);
  return response.data;
};

export const getSessionInDay = async (id: string): Promise<CalendarResponse> => {
  const response = await api.get(`/api/v1/admin/calendar/session/${id}`);
  return response.data;
};