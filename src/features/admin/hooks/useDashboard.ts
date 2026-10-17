import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../services/dashboardServices";

export const useDashboard = (year: number, locale: string) => {
  return useQuery({
    queryKey: ["dashboard", year, locale],
    queryFn: () => getDashboard(year, locale),
    staleTime: 1000 * 60 * 15,
    refetchOnWindowFocus: false,
  });
};