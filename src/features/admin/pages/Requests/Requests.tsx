import { Download, FileDownIcon } from "lucide-react";
import RequestsTabs from "../../components/RequestsTabs";
import { useExcel } from "../../../../hooks/useExcel";

const allRequestsSummary = [
  { type: "Student Requests", total: 15, pending: 5, approved: 10 },
  { type: "Teacher Requests", total: 8, pending: 2, approved: 6 },
  { type: "Withdrawal Requests", total: 12, pending: 4, approved: 8 }
];

export default function Requests() {
  const { exportToExcel } = useExcel();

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
