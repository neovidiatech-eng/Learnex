import { Bell, CircleCheckBig, CircleAlert, type LucideIcon } from "lucide-react"


export interface RecentNotif {
    icon: LucideIcon;
    title: string;
    p: string;
    iconColor: string;
    bgColor: string;
}
const dummy: RecentNotif[] = [
    {
        icon: Bell,
        title: "New Student Registration",
        p: "Sarah Johnson just registered for Complete Web Development 2024.",
        iconColor: "text-blue-600",
        bgColor: "bg-blue-50"
    },
    {
        icon: CircleCheckBig,
        title: "Payment Received",
        p: "$89.00 payment received from Ethan Brown.",
        iconColor: "text-green-600",
        bgColor: "bg-green-50"
    },
    {
        icon: CircleCheckBig,
        title: "Course Approved",
        p: "Machine Learning with Python has been reviewed and approved.",
        iconColor: "text-green-600",
        bgColor: "bg-green-50"
    },
    {
        icon: CircleAlert,
        title: "Teacher Application",
        p: "New teacher application from Prof. Carlos Rivera pending review.",
        iconColor: "text-orange-600",
        bgColor: "bg-orange-50"
    }
]

function RecentNotif() {
    return (
        <div className='bg-white w-full flex-1 p-5 rounded-xl shadow-lg flex flex-col'>
            <div className="flex flex-row justify-between items-center">
                <h3 className='font-bold text-black ml-3 mb-4'>Recent Notifications</h3>
                <span className="text-[#163f5f] ml-3 mb-3 text-sm font-medium mr-2 cursor-pointer">View All</span>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto">
                {dummy.map((item, index) => (
                    <div key={index} className="flex flex-row items-center gap-4 p-2 border-b border-gray-100 last:border-0">
                        <div className={`p-2 rounded-lg flex items-center justify-center ${item.bgColor}`}>
                            <item.icon size={23} className={item.iconColor} />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-medium text-sm text-gray-800">{item.title}</span>
                            <span className="text-xs text-gray-400 mt-1">{item.p}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecentNotif