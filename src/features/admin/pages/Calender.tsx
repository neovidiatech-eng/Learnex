import { Calendar, Clock, Video, XCircle } from "lucide-react";
import StatCard from "../../../components/ui/Card";
import { ScheduleFilled } from "@ant-design/icons";
import CalendarTable from "../components/CalendarTable";

export default function Calender() {
  return (
    <>
    <div className="flex justify-between items-center bg-[#163f5f] p-6 text-white rounded-xl ">
        <div>
            <h1 className="text-xl font-bold">Session Calendar</h1>
            <p className="text-gray-300 text-sm">Manage and track all study sessions</p>
        </div>
        <Calendar size={35}/>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 my-5">
    <StatCard label={"Total Sessions"} value={"16"} icon={<Video/> } />
    <StatCard label={"Scheduled"} value={"8"} icon={<Calendar/>} />
    <StatCard label={"Completed"} value={"5"} icon={<ScheduleFilled/>} />
    <StatCard label={"Cancelled"} value={"3"} icon={<XCircle/>} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 ">
    <div className="col-span-2">
     <CalendarTable/>
    </div>

    <div className="col-span-1 bg-white rounded-xl p-4">
        <div className="flex items-center gap-2 ">
            <h4 className="text-lg text-gray-900 font-bold">Today's Sessions</h4>
            <Clock size={20} className="text-gray-500" />
        </div>
        <div className="bg-[#fef9f5] p-4 rounded-xl my-4">
            <p className="text-[#f37c25] text-sm">No sessions scheduled for today.</p>
        </div>
        <div>
            
        </div>
    </div>

    </div>

    </>
  )
}
