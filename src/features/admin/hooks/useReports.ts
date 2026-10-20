import { useQuery, useMutation } from "@tanstack/react-query";
import { getReports, exportPdf, exportExcel } from "../services/reportsServices";

export const useReports = (year: string) => {
  return useQuery({
    queryKey: ["reports", year],
    queryFn: () => getReports(year),
  });
};

export const useExportPdf = () => {
  return useMutation({
    mutationFn: (year: string) => exportPdf(year),
    onSuccess: (blob, year) => {
      const url = window.URL.createObjectURL(
        new Blob([blob], { type: "application/pdf" })
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = `Report_${year}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    },
  });
};

export const useExportExcel = () => {
  return useMutation({
    mutationFn: (year: string) => exportExcel(year),
    onSuccess: (blob, year) => {
      const url = window.URL.createObjectURL(
        new Blob([blob], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        })
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = `Report_${year}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    },
  });
};