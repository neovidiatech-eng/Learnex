import { BookOpen, UserPlus, BookMarked, UserCheck, type LucideIcon } from "lucide-react"


export interface RecentActivity {
    icon: LucideIcon;
    title: string;
    date: string;
    iconColor: string;
    bgColor: string;
}
const dummy: RecentActivity[] = [
    {
        icon: UserPlus,
        title: "Sarah Johnson enrolled in Complete Web Dev",
        date: "2 hours ago",
        iconColor: "text-black",
        bgColor: "bg-grey"
    },
    {
        icon: UserCheck,
        title: "Ahmed joined Advanced React",
        date: "3 hours ago",
        iconColor: "text-green-700",
        bgColor: "bg-green-100"
    },
    {
        icon: BookOpen,
        title: "New Course 'UI Design' published",
        date: "5 hours ago",
        iconColor: "text-purple-700",
        bgColor: "bg-purple-100"
    },
    {
        icon: BookMarked,
        title: "Ali bookmarked 3 lessons",
        date: "1 day ago",
        iconColor: "text-cyan-700",
        bgColor: "bg-cyan-100"
    }
]

function RecentActivity() {
    return (
        <div className='bg-white w-full flex-1 p-5 rounded-xl shadow-lg flex flex-col'>
            <div className="flex flex-row justify-between items-center">
                <h3 className='font-bold text-black ml-3 mb-4'>Recent Activity</h3>
                <span className="text-[#163f5f] ml-3 mb-4 text-sm font-medium mr-2 cursor-pointer">View All</span>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto">
                {dummy.map((item, index) => (
                    <div key={index} className="flex flex-row items-center gap-4 p-2 border-b border-gray-100 last:border-0">
                        <div className={`p-2 bg-blue-50 rounded-lg flex items-center justify-center ${item.bgColor}`}>
                            <item.icon size={23} className={item.iconColor} />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-medium text-sm text-gray-800">{item.title}</span>
                            <span className="text-xs text-gray-400 mt-1">{item.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecentActivity