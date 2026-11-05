import { exportExcel, getFinanceOverView } from "../services/finance";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetFinanceOverView = (year: number, locale: string) => {
  return useQuery({
    queryKey: ['finance', year, locale],
    queryFn: () => getFinanceOverView(year, locale)
  });
};

export const useExportExcel = () => {
  return useMutation({
    mutationFn: () => exportExcel(),
  });
};
