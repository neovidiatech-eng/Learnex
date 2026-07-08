import { Send} from "lucide-react"

type Stats = {
    title: string;
    number: string;
    numberColor: string;

}

type QuickSend = {
    title: string;
    icon: string;
}

const statsData: Stats[] = [
    { title: "Total Notifications", number: "128", numberColor: "text-[#163f5f]" },
    { title: "unread notifications", number: "128", numberColor: "text-[#059669]" },
    { title: "alerts", number: "128", numberColor: "text-[#DC2626]" },
    { title: "messages", number: "128", numberColor: "text-[#5A9BC4]" }


]
const quickSendData: QuickSend[] = [
    { title: "Welcome New Students", icon: "message" },
    { title: "Course Update Alert", icon: "message" },
    { title: "Weekly Digest", icon: "message" },
    { title: "Maintenance Notice", icon: "message" },


]
function NotifCard() {

    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="bg-white shadow-sm p-4 rounded-xl w-full">
                <div className="flex flex-col gap-2 mb-4">
                    <h3 className="font-bold text-[#163f5f] text-lg">Notification Stats</h3>
                </div>
                <div className="flex flex-col gap-3">
                    {statsData.map((stat, index) => (
                        <div key={index} className="flex items-center gap-2 justify-between">
                            <h2 className="text-sm font-medium text-[#1a1a2e] capitalize">{stat.title}</h2>
                            <p className={`text-sm font-bold ${stat.numberColor} bg-[#f4f7fa] px-3 py-1 rounded-full`}>{stat.number}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white shadow-sm p-4 rounded-xl w-full">
                <div className="flex flex-col gap-2 mb-4">
                    <h3 className="font-bold text-[#163f5f] text-lg">Quick Actions</h3>
                </div>
                <div className="flex flex-col gap-3">
                    {quickSendData.map((quickSend, index) => (
                        <div key={index} className="flex items-center gap-3 cursor-pointer hover:bg-[#f4f7fa] p-2 rounded-lg transition-colors">
                            <div className="bg-[#1aa06d]/10 p-2 flex items-center justify-center rounded-full">
                                <Send className="w-5 h-5 text-[#1aa06d]" />
                            </div>
                            <h2 className="text-sm font-medium text-[#1a1a2e]">{quickSend.title}</h2>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default NotifCard