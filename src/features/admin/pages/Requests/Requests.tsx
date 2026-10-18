import { Download, FileDownIcon } from "lucide-react";
import RequestsTabs from "../../components/RequestsTabs";
import { useExcel } from "../../../../hooks/useExcel";
import { useStatsRequests } from "../../hooks/useRequests";
import { useMemo } from "react";

export default function Requests() {
  const { exportToExcel } = useExcel();
  const { data: studentStats } = useStatsRequests("STUDENT");
  const { data: teacherStats } = useStatsRequests("TEACHER");
  const { data: withdrawStats } = useStatsRequests("WITHDRAWAL");

  const allRequestsSummary = useMemo(() => [
    {
      type: "Student Requests",
      total: studentStats?.data?.total ?? studentStats?.data?.totalRequests ?? 0,
      pending: studentStats?.data?.pending ?? studentStats?.data?.pendingRequests ?? 0,
      approved: studentStats?.data?.approved ?? studentStats?.data?.approvedRequests ?? 0,
    },
    {
      type: "Teacher Requests",
      total: teacherStats?.data?.total ?? teacherStats?.data?.totalRequests ?? 0,
      pending: teacherStats?.data?.pending ?? teacherStats?.data?.pendingRequests ?? 0,
      approved: teacherStats?.data?.approved ?? teacherStats?.data?.approvedRequests ?? 0,
    },
    {
      type: "Withdrawal Requests",
      total: withdrawStats?.data?.total ?? withdrawStats?.data?.totalRequests ?? 0,
      pending: withdrawStats?.data?.pending ?? withdrawStats?.data?.pendingRequests ?? 0,
      approved: withdrawStats?.data?.approved ?? withdrawStats?.data?.approvedRequests ?? 0,
    }
  ], [studentStats, teacherStats, withdrawStats]);

  return (
    <>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
<h1 className="page-title">Requests</h1>
<span className="text-gray-400 text-[13px]"> Manage incoming requests from students, teachers, and withdrawals </span>
        </div>
        <div className="flex gap-2">
           <button className="bg-[#2c3e50] h-7 px-4 rounded-lg text-white text-xs flex gap-2 items-center">
            <FileDownIcon className="w-4 h-4"/> 
            Export PDF
            </button>
             <button 
              onClick={() => exportToExcel(allRequestsSummary, "RequestsSummary", "Summary")}
              className="bg-white h-7 px-4 rounded-lg text-[#2c3e50] text-xs flex gap-2 items-center hover:cursor-pointer"
             >
            <Download className="w-4 h-4"/> 
            Export Excel
            </button>
        </div>
    </div>
    <RequestsTabs />
    
    </>
  )
}
