import { createColumnHelper } from "@tanstack/react-table";
import { EyeIcon } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { useState } from "react";
import AddButton from "../../../components/ui/AddButton";
import { Search } from "lucide-react";

type Sessions = {
    id: string;
    title: string;
    date: string;
    time: string;
    category: string;
    status: 'Upcoming' | 'Completed' | 'Cancelled';
}
const mockData: Sessions[] = [
    { id: "1", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Upcoming" },
    { id: "2", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Completed" },
    { id: "3", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Upcoming" },
    { id: "4", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Cancelled" },
    { id: "5", title: "Web development", date: "2023-01-01", time: "10:00 AM", category: "Development", status: "Completed" },
]

const columnHelper = createColumnHelper<Sessions>();

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
}


const columns = [
    columnHelper.accessor('title',
        {
            header: 'SESSION',
            cell: (info) => (
                <div className="flex items-center gap-3 min-w-[130px]">
                    <div className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-semibold ">
                        {getInitials(info.getValue())}
                    </div>
                    <div className="flex flex-col leading-tight">
                        {info.getValue().split(' ').map((word, i) => (
                            <span key={i} className="font-semibold text-[#1a1a2e]">{word}</span>
                        ))}
                    </div>
                </div>
            )
        }
    ),
    columnHelper.accessor('date', {
        header: 'DATE',
        cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>,
    }),
    columnHelper.accessor('time', {
        header: 'TIME',
        cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>
    }),
    columnHelper.accessor('category', {
        header: 'CATEGORY',
        cell: (info) => <span className="text-[#4a6680]">{info.getValue()}</span>
    }), columnHelper.display({
        id: 'actions',
        header: 'ACTIONS',
        cell: () => (
            <div className="flex items-center gap-3 text-[#b0c0d0]">
                <button className="hover:text-[#163f5f] transition-colors hover:cursor-pointer" aria-label="View">
                    <EyeIcon className='w-4 h-4' />
                </button>
            </div>
        ),
    }),
]
function Sessions() {
    const [data] = useState<Sessions[]>(mockData);
    const [currentTab, setCurrentTab] = useState("Today");
    return (
        <div className="flex flex-col  gap-6 w-full pt-4 ">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
                <div>
                    <h1 className="text-[24px] font-bold text-[#163f5f]">Sessions</h1>
                    <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{data.length} sessions found</p>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex bg-slate-100/80 p-1.5 rounded-xl w-full md:w-auto overflow-x-auto no-scrollbar items-center justify-center">
                        <AddButton>Add Session</AddButton>
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-xl">
                <div className="flex flex-col justify-end items-end bg-transparent p-1.5 rounded-xl w-full md:w-auto overflow-x-auto no-scrollbar">
                    <div className="flex flex-col sm:flex-row w-[100%] justify-between gap-4 bg-transparent p-1.5">
                        <div className="relative w-full sm:max-w-[400px]">
                            <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3.5 top-1/2 -translate-y-1/1 ' />
                            <input
                                type="text"
                                placeholder="Search sessions..."
                                className="w-full h-[38px] bg-[#f4f7fa] border border-transparent rounded-[8px] outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-[#163f5f]/20 focus:bg-white transition-colors"
                            />
                        </div>
                        <div className="flex w-full sm:w-auto overflow-x-auto no-scrollbar h-[100%] bg-slate-100/80 p-1.5 rounded-lg">
                            {["History", "Today", "Upcoming"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setCurrentTab(tab)}
                                    className={`flex-1 md:min-w-[120px] px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap ${currentTab === tab ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"} hover:cursor-pointer`}
                                >
                                    {tab}
                                </button>
                            ))}
                            </div>
                    </div>
                </div>
                <Table data={data} columns={columns} pagination={true} />
            </div>
        </div>
    )
}

export default Sessions