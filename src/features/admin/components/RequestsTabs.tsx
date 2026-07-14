import { useState } from "react";
import StudentRequests from "../pages/Requests/components/StudentRequests";
import TeacherRequests from "../pages/Requests/components/TeacherRequests";
import WithdrawRequests from "../pages/Requests/components/WithdrawRequests";

const Tabs = ["Student Requests", "Teacher Requests", "Withdrawal Requests"]


export default function RequestsTabs() {
    const [activeTab, setActiveTab] = useState("Student Requests");
  return (
    <div className="mt-6">
        <div className="flex border-b border-gray-200 cursor-pointer">
            {Tabs.map((tab) => (
                <button
                key={tab}
                onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-[13px] cursor-pointer ${activeTab === tab ? "text-[#163f5f] font-semibold border-b-2 border-[#163f5f]" : "text-gray-500"}`}
                >
                {tab}
                </button>
            ))}
        </div>
        {activeTab === "Student Requests" && <StudentRequests />}
        {activeTab === "Teacher Requests" && <TeacherRequests />}
        {activeTab === "Withdrawal Requests" && <WithdrawRequests />}
    </div>  
  )
}
