import { Download, FileDownIcon } from "lucide-react";
import RequestsTabs from "../../components/RequestsTabs";


export default function Requests() {

  return (
    <>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
<h3 className="text-lg font-semibold text-black">Requests</h3>
<span className="text-gray-400 text-[13px]"> Manage incoming requests from students, teachers, and withdrawals </span>
        </div>
        <div className="flex gap-2">
           <button className="bg-[#2c3e50] h-7 px-4 rounded-lg text-white text-xs flex gap-2 items-center">
            <FileDownIcon className="w-4 h-4"/> 
            Export PDF
            </button>
             <button className="bg-white h-7 px-4 rounded-lg text-[#2c3e50] text-xs flex gap-2 items-center">
            <Download className="w-4 h-4"/> 
            Export Excel
            </button>
        </div>
    </div>
    <RequestsTabs />
    
    </>
  )
}
