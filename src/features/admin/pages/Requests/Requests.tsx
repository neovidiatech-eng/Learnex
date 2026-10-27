import { Download, FileDownIcon } from "lucide-react";
import RequestsTabs from "../../components/RequestsTabs";
import { useExcel } from "../../../../hooks/useExcel";
import { useStatsRequests } from "../../hooks/useRequests";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export default function Requests() {
  const { t } = useTranslation();
  const { exportToExcel } = useExcel();
  const { data: studentStats } = useStatsRequests("STUDENT");
  const { data: teacherStats } = useStatsRequests("TEACHER");
  const { data: withdrawStats } = useStatsRequests("WITHDRAWAL");

  const allRequestsSummary = useMemo(() => [
    {
      type: t("requests.studentRequests"),
      total: studentStats?.data?.total ?? studentStats?.data?.totalRequests ?? 0,
      pending: studentStats?.data?.pending ?? studentStats?.data?.pendingRequests ?? 0,
      approved: studentStats?.data?.approved ?? studentStats?.data?.approvedRequests ?? 0,
    },
    {
      type: t("requests.teacherRequests"),
      total: teacherStats?.data?.total ?? teacherStats?.data?.totalRequests ?? 0,
      pending: teacherStats?.data?.pending ?? teacherStats?.data?.pendingRequests ?? 0,
      approved: teacherStats?.data?.approved ?? teacherStats?.data?.approvedRequests ?? 0,
    },
    {
      type: t("requests.withdrawRequests"),
      total: withdrawStats?.data?.total ?? withdrawStats?.data?.totalRequests ?? 0,
      pending: withdrawStats?.data?.pending ?? withdrawStats?.data?.pendingRequests ?? 0,
      approved: withdrawStats?.data?.approved ?? withdrawStats?.data?.approvedRequests ?? 0,
    }
  ], [studentStats, teacherStats, withdrawStats, t]);

  return (
    <>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">{t("requests.title")}</h1>
          <span className="text-gray-400 text-[13px]">{t("requests.subtitle")}</span>
        </div>
        <div className="flex gap-2">
           <button className="bg-[#2c3e50] h-7 px-4 rounded-lg text-white text-xs flex gap-2 items-center">
            <FileDownIcon className="w-4 h-4"/> 
            {t("requests.exportPdf")}
            </button>
             <button 
              onClick={() => exportToExcel(allRequestsSummary, "RequestsSummary", "Summary")}
              className="bg-white h-7 px-4 rounded-lg text-[#2c3e50] text-xs flex gap-2 items-center hover:cursor-pointer"
             >
            <Download className="w-4 h-4"/> 
            {t("requests.exportExcel")}
            </button>
        </div>
    </div>
    <RequestsTabs />
    </>
  )
}
