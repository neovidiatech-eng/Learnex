import { Download, FileDownIcon, Filter } from "lucide-react";
import ReportStats from "./components/ReportStats";
import RevenueBar from "./components/RevenueBar";
import StudentBar from "./components/StudentBar";
import TopSellingCourses from "./components/TopSellingCourses";
import { useReports, useExportPdf, useExportExcel } from "../../hooks/useReports";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import LoadingSpinner from "../../../../components/ui/LoadingSpinner";

export default function Reports() {
  const { t } = useTranslation();
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const { data: response, isLoading, error } = useReports(selectedYear.toString());
  const { mutate: exportPdf, isPending: isExportingPdf } = useExportPdf();
  const { mutate: exportExcel, isPending: isExportingExcel } = useExportExcel();

  const reports = response?.data;

  const handleExportPdf = () => {
    exportPdf(selectedYear.toString());
  };

  const handleExportExcel = () => {
    exportExcel(selectedYear.toString());
  };

  if (isLoading && !reports) {
    return <LoadingSpinner fullScreen={false} />;
  }

  if (error) {
    return (
      <div className="p-8 text-center bg-white rounded-xl shadow-sm border border-red-100 my-4">
        <p className="text-red-500 font-semibold mb-2">{t("reports.failedToLoad")}</p>
        <p className="text-gray-500 text-sm">{error instanceof Error ? error.message : "Unknown error"}</p>
      </div>
    );
  }

  const currentYear = new Date().getFullYear();
  const yearOptions = [currentYear, currentYear - 1, currentYear - 2, currentYear - 3, currentYear - 4];

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-black">{t("reports.title")}</h3>
          <span className="text-gray-400 text-[13px]">{t("reports.subtitle")}</span>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex items-center bg-white border border-gray-200 rounded-lg px-2 h-7">
            <Filter className="w-3 h-3 text-[#2c3e50] me-1.5" />
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="text-[#2c3e50] text-xs bg-transparent focus:outline-none cursor-pointer"
            >
              {yearOptions.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleExportPdf}
            disabled={isExportingPdf}
            className="bg-[#2c3e50] h-7 px-4 rounded-lg text-white text-xs flex gap-2 items-center hover:cursor-pointer whitespace-nowrap disabled:opacity-50 transition-opacity"
          >
            <FileDownIcon className="w-4 h-4" />
            {isExportingPdf ? t("reports.exportingPdf") : t("reports.exportPdf")}
          </button>
          <button
            onClick={handleExportExcel}
            disabled={isExportingExcel}
            className="bg-white h-7 px-4 rounded-lg text-[#2c3e50] border border-gray-200 text-xs flex gap-2 items-center hover:bg-gray-50 hover:cursor-pointer whitespace-nowrap disabled:opacity-50 transition-opacity"
          >
            <Download className="w-4 h-4" />
            {isExportingExcel ? t("reports.exportingExcel") : t("reports.exportExcel")}
          </button>
        </div>
      </div>

      <ReportStats cards={reports?.cards} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
        <RevenueBar />
        <StudentBar studentsGrowth={reports?.studentsGrowth} />
      </div>

      <TopSellingCourses courses={reports?.topCourses} />
    </>
  );
}
