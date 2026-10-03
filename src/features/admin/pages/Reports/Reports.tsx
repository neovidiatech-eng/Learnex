import { Download, FileDownIcon, Filter } from "lucide-react";
import ReportStats from "./components/ReportStats";
import RevenueBar from "./components/RevenueBar";
import StudentBar from "./components/StudentBar";
import TopSellingCourses, { mockTopCoursesData } from "./components/TopSellingCourses";
import { useExcel } from "../../../../hooks/useExcel";

export default function Reports() {
  const { exportToExcel } = useExcel();
  return (
    <>
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
<h3 className="text-lg font-semibold text-black">Reports & Analytics</h3>
<span className="text-gray-400 text-[13px]">  Platform performance overview</span>
        </div>
          <div className="flex flex-wrap gap-2">
            <button className="h-7 px-4 rounded-lg text-[#2c3e50] text-xs flex gap-1 items-center hover:bg-gray-200 hover:cursor-pointer whitespace-nowrap">
                <Filter className="w-3 h-3"/>
                filters
            </button>
           <button className="bg-[#2c3e50] h-7 px-4 rounded-lg text-white text-xs flex gap-2 items-center hover:cursor-pointer whitespace-nowrap">
            <FileDownIcon className="w-4 h-4"/>             Export PDF

            </button>
             <button 
              onClick={() => exportToExcel(mockTopCoursesData, "TopSellingCourses", "Courses")}
              className="bg-white h-7 px-4 rounded-lg text-[#2c3e50] text-xs flex gap-2 items-center hover:cursor-pointer whitespace-nowrap"
             >
            <Download className="w-4 h-4"/>             Export Excel
            </button>
        </div>
        </div>

        <ReportStats/>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <RevenueBar/>
            <StudentBar/>
        </div>
        <TopSellingCourses/>
    </>
  )
}
