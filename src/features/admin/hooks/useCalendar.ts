import { useQuery } from "@tanstack/react-query"
import { getCalender, getSessionInDay } from "../services/calenderServices"

export const useCalendar = (month?: string | number, year?: string | number) => {
  const defaultMonth = String(new Date().getMonth() + 1);
  const defaultYear = String(new Date().getFullYear());
  const queryMonth = month !== undefined ? String(month) : defaultMonth;
  const queryYear = year !== undefined ? String(year) : defaultYear;

  return useQuery({
    queryKey: ["calendar", queryMonth, queryYear],
    queryFn: () => getCalender(queryMonth, queryYear),
  });
};

export const useSessionInDay = (id?: string) => {
  return useQuery({
    queryKey: ["session", id],
    queryFn: () => getSessionInDay(id as string),
    enabled: Boolean(id),
  });
};