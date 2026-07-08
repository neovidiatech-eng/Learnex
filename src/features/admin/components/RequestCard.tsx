import { TrendingDownIcon, TrendingUpIcon, type LucideIcon } from "lucide-react";


export type RequestCardProps = {
    title: string;
    number: string;
    icon:LucideIcon;
    upOrDown?: boolean;
    numberOfUpDown?:string;
    ishiddenArrow?: boolean;
    iconColorClass?: string;
}

const colors: Record<string, string> = {
    total: "text-[#2c3e50] bg-[#c6d8ec]",
    pending: "text-[#fa8c16] bg-[#ffddc1]",
    approved: "text-green-500 bg-[#d1e7dd]",
    rejected: "text-red-500 bg-[#f8c7c7]"
}

export default function RequestCard({ title, number, icon: Icon, upOrDown, ishiddenArrow, numberOfUpDown, iconColorClass }: RequestCardProps) {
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
        <Icon className={`${iconColorClass || colors[title.toLowerCase().includes('pending') ? 'pending' : title.toLowerCase().includes('approved') ? 'approved' : title.toLowerCase().includes('rejected') ? 'rejected' : 'total']} w-8 h-8 rounded-full p-2`} />
    </div>
  )
}
