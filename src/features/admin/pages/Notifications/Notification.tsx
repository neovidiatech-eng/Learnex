
import  { useState } from "react";
import NotifCard from "./NotifCard";
import { Bell, CircleCheckBig, CircleAlert, Clock, Send, type LucideIcon } from "lucide-react"
import SendNotification from "../../../../components/models/SendNotification";
import SchedualeModal from "../../../../components/models/SchedualeModal";

type NotifInfo = {
    title: string;
    desc: string;
    time: string;
    icon: LucideIcon;
    iconColor: string;
    iconBg: string;
}

const notifData: NotifInfo[] = [
    { title: "New Student Registration", desc: "A new student has registered for the course", time: "2 hours ago", icon: Bell, iconColor: "text-[#163f5f]", iconBg: "bg-[#163f5f]/10" },
    { title: "Payment Successful", desc: "Payment of $120 received successfully", time: "2 hours ago", icon: CircleCheckBig, iconColor: "text-[#1aa06d]", iconBg: "bg-[#e2f5ed]" },
    { title: "System Alert", desc: "Server maintenance scheduled for tonight", time: "3 hours ago", icon: CircleAlert, iconColor: "text-[#e53935]", iconBg: "bg-[#ffebee]" },
    { title: "New Course Review", desc: "Sarah left a 5-star review on Advanced React", time: "5 hours ago", icon: Bell, iconColor: "text-[#f2a71b]", iconBg: "bg-[#fff8e6]" },
    { title: "Registration Approved", desc: "Ahmed's registration request was approved", time: "1 day ago", icon: CircleCheckBig, iconColor: "text-[#1aa06d]", iconBg: "bg-[#e2f5ed]" },
    { title: "Failed Payment", desc: "Subscription renewal failed for user #4592", time: "2 days ago", icon: CircleAlert, iconColor: "text-[#e53935]", iconBg: "bg-[#ffebee]" },
]

function NotificationsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSchdualeOpen , setIsSchdualeOpen] = useState(false);

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="page-title">Notifications</h1>
                    <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{notifData.length} notifications found</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <button className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-xl transition-colors text-[#4a5568]">
                        <CircleCheckBig className="w-5 h-5" />
                        <span className="font-medium text-sm whitespace-nowrap">Mark all read</span>
                    </button>
                    
                    <button
                    onClick={()=> setIsSchdualeOpen(true) }
                    className="flex items-center gap-2 cursor-pointer bg-[#e2e8f0] hover:bg-[#cbd5e1] px-4 py-2.5 rounded-xl transition-colors text-primary">
                        <Clock className="w-5 h-5" />
                        <span className="font-medium text-sm whitespace-nowrap">Schedule</span>
                    </button>

                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 cursor-pointer bg-primary hover:bg-[#0f293e] px-5 py-2.5 rounded-xl transition-colors text-white shadow-md"
                    >
                        <Send className="w-4 h-4" />
                        <span className="font-medium text-sm whitespace-nowrap">Create</span>
                    </button>
                </div>
            </div>


            <div className="flex flex-col lg:flex-row gap-6 w-full">
                <div className="flex flex-col gap-3 w-full lg:w-[70%]">
                    {notifData.map((notif, index) => {
                        const IconComponent = notif.icon;
                        return (
                            <div key={index} className="flex flex-col bg-white p-4 rounded-xl gap-2 shadow-sm">
                                <div className="flex flex-row gap-2 items-center">
                                    <div className={`${notif.iconBg} p-2 rounded-full`}>
                                        <IconComponent className={`w-5 h-5 ${notif.iconColor}`} />
                                    </div>
                                    <h1 className="text-lg font-bold text-[#1a1a2e]">{notif.title}</h1>
                                </div>
                                <p className="text-sm text-[#8b9ab0] ml-11">{notif.desc}</p>
                                <p className="text-xs text-gray-400 ml-11">{notif.time}</p>
                            </div>
                        )
                    })}
                </div>

                <div className="flex flex-col gap-4 w-full lg:flex-1">
                    <NotifCard />
                </div>
            </div>
            <SendNotification isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <SchedualeModal isOpen={isSchdualeOpen} onClose={() => setIsSchdualeOpen(false)} />
        </div>
    )
}
export default NotificationsPage