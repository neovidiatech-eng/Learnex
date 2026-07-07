import { TrendingDownIcon, TrendingUpIcon, type LucideIcon } from "lucide-react";

export type OffersNotifCardProps = {
    title: string;
    number: string;
    icon:LucideIcon;
    upOrDown?: boolean;
    numberOfUpDown?:string;
    ishiddenArrow?: boolean
}

const colors: Record<string, string> = {
    total: "text-[#163f5f] bg-[#163f5f]/10",
    active: "text-[#1aa06d] bg-[#e2f5ed]",
    expiring: "text-[#f2a71b] bg-[#fff8e6]",
    expired: "text-[#e53935] bg-[#ffebee]",
    unread: "text-[#fa8c16] bg-[#ffddc1]",
    alerts: "text-[#e53935] bg-[#ffebee]",
    messages: "text-[#1aa06d] bg-[#e2f5ed]"
}

const getIconColor = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('active')) return colors.active;
    if (t.includes('expiring')) return colors.expiring;
    if (t.includes('expired')) return colors.expired;
    if (t.includes('unread')) return colors.unread;
    if (t.includes('alert')) return colors.alerts;
    if (t.includes('message')) return colors.messages;
    return colors.total;
}

export default function OffersNotifCard({ title, number, icon: Icon, upOrDown, ishiddenArrow, numberOfUpDown }: OffersNotifCardProps) {
  return (
    <div className="bg-white rounded-2xl px-4 py-2 shadow-sm mb-4 flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
            <h3 className="text-sm  text-gray-400">{title}</h3>
            <span className="text-lg font-semibold text-gray-700">{number}</span>
           <div className="flex items-center gap-2">
            {!ishiddenArrow && (upOrDown? <TrendingUpIcon className="w-4 h-4 text-green-500"/> : <TrendingDownIcon className="w-4 h-4 text-red-500"/>)}
             <span className={`text-[12px] ${upOrDown? "text-green-500" : "text-red-500"}`}>{numberOfUpDown}</span> 
           </div>
        </div>
        <Icon className={`${getIconColor(title)} w-8 h-8 rounded-full p-2`} />
    </div>
  )
}


