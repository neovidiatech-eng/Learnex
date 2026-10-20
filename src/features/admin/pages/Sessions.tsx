import { createColumnHelper } from "@tanstack/react-table";
import { EyeIcon } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";

import ViewSessionModal from "../../../components/models/Session/ViewSessionModal";
import { useNavigate } from "react-router-dom";
import { useGetAllSessions } from "../../../features/admin/hooks/useSessions";
import type { Session } from "../../../types/sessions";
import type { Tabs } from '../services/sessionService'
import dayjs from "dayjs";

const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    return dayjs(dateStr).format("DD MMM YYYY");
};

const formatTime = (dateStr?: string) => {
    if (!dateStr) return "-";
    return dayjs(dateStr).format("hh:mm A");
};

const columnHelper = createColumnHelper<Session>();

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
}

function Sessions() {
    const [currentTab, setCurrentTab] = useState<Tabs>("today");
    const [searchTerm, setSearchTerm] = useState("");
    const { data } = useGetAllSessions(1, 10, currentTab, searchTerm);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedSession, setSelectedSession] = useState<Session | undefined>(undefined);
    const navigate = useNavigate();

    const sessions: Session[] = useMemo(() => {
        if (!data) return [];
        if (Array.isArray(data.data)) return data.data;
        if (data.data && typeof data.data === "object" && Array.isArray((data.data as any).sessions)) {
            return (data.data as any).sessions;
        }
        if (Array.isArray((data as any).sessions)) return (data as any).sessions;
        return [];
    }, [data]);

    const pagination = (data?.data && typeof data.data === "object" && !Array.isArray(data.data))
        ? (data.data as any).pagination
        : data?.pagination;
    const totalCount = pagination?.totalItems ?? sessions.length;

    const columns: any[] = useMemo(() => [
        columnHelper.accessor('title',
            {
                header: 'SESSION',
                cell: (info) => (
                    <div className="flex items-center gap-3 min-w-32.5">
                        <div className="flex flex-col leading-tight">
                            {info.getValue()}
                        </div>
                    </div>
                )
            }
        ),
        columnHelper.accessor('teacher', {
            header: 'Teacher',
            cell: (info) => <span className="text-[#4a6680]">{info.getValue()?.fullName}</span>
        }),
        columnHelper.accessor('student', {
            header: 'Student',
            cell: (info) => <span className="text-[#4a6680]">{info.getValue()?.fullName}</span>
        }),

        columnHelper.accessor('startAt', {
            header: 'Start At',
            cell: (info) => (
                <div className="flex flex-col text-xs">
                    <span className="font-medium text-[#1a1a2e]">{formatDate(info.getValue())}</span>
                    <span className="text-[#8b9ab0]">{formatTime(info.getValue())}</span>
                </div>
            ),
        }),
        columnHelper.accessor('endAt', {
            header: 'End At',
            cell: (info) => (
                <div className="flex flex-col text-xs">
                    <span className="font-medium text-[#1a1a2e]">{formatDate(info.getValue())}</span>
                    <span className="text-[#8b9ab0]">{formatTime(info.getValue())}</span>
                </div>
            ),
        }),
        columnHelper.accessor('createdAt', {
            header: 'Created At',
            cell: (info) => <span className="text-[#4a6680] text-xs">{formatDate(info.getValue())}</span>
        }),
        columnHelper.accessor('status', {
            header: 'STATUS',
            cell: (info) => (
                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[11px] font-bold rounded-lg tracking-wider uppercase inline-block">
                    {info.getValue()}
                </span>
            ),
        }),
        columnHelper.display({
            id: 'actions',
            header: 'ACTIONS',
            cell: (info) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button
                        onClick={() => {
                            setSelectedSession(info.row.original);
                            setIsViewModalOpen(true);
                        }}
                        className="hover:text-primary transition-colors hover:cursor-pointer" aria-label="View">
                        <EyeIcon className='w-4 h-4' />
                    </button>
                </div>
            ),
        }),
    ], []);

    return (
        <div className="flex flex-col  gap-6 w-full pt-4 ">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
                <div>
                    <h1 className="page-title">Sessions</h1>
                    <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{totalCount} sessions found</p>
                </div>
            </div>
            <div className="bg-white rounded-xl">
                <div className="flex flex-col justify-end items-end bg-transparent p-1.5 rounded-xl w-full md:w-auto overflow-x-auto no-scrollbar">
                    <div className="flex flex-col sm:flex-row w-full justify-between gap-4 bg-transparent p-1.5">
                        <div className="relative w-full sm:max-w-100">
                            <Search className='w-4 h-4 text-[#8b9ab0] absolute left-3.5 top-1/2 -translate-y-1/1 ' />
                            <input
                                type="text"
                                placeholder="Search sessions..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-primary/20 focus:bg-white transition-colors"
                            />
                        </div>
                        <div className="flex w-full sm:w-auto overflow-x-auto no-scrollbar h-full bg-slate-100/80 p-1.5 rounded-lg">
                            {([
                                { label: "History", value: "history" as const },
                                { label: "Today", value: "today" as const },
                                { label: "Upcoming", value: "upcoming" as const },
                            ]).map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => setCurrentTab(tab.value)}
                                    className={`flex-1 md:min-w-30 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap ${currentTab === tab.value ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"} hover:cursor-pointer`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <Table data={sessions} columns={columns} pagination={true} pageSize={8} />
            </div>
            <div className="flex flex-col bg-white p-3 rounded-xl w-full lg:w-[40%] h-95 shadow-sm border border-primary/10 mt-6 lg:mt-0">
                <div className="flex flex-row justify-between p-3 shrink-0">
                    <div className="text-sm font-semibold text-primary pb-3">Instructor Availability</div>
                    <button
                        onClick={() => (navigate('/calender'))}
                        className="text-xs font-bold text-primary hover:text-primary hover:cursor-pointer transition-colors">View Calendar</button>
                </div>

                <div className="flex flex-col overflow-y-auto flex-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                    {sessions.filter((item) => item.status?.toLowerCase() === "upcoming").map((item, index) => (
                        <div className="p-4 flex flex-row gap-3" key={item.id || index}>
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-row gap-3">
                                    <div className="rounded-full w-8 h-8 bg-primary text-white flex items-center justify-center text-xs font-semibold shrink-0">{getInitials(item.teacher?.fullName || item.title)}</div>
                                    <div className="flex flex-col">
                                        <h2 className="text-md font-semibold text-sm text-black">{item.teacher?.fullName || item.title}</h2>
                                        <div className="flex flex-row justify-between items-center gap-2">
                                            <p className="text-xs text-lime-600 font-bold">Avalible</p>
                                            <div className="w-1 h-1 rounded-full bg-primary"></div>
                                            <p className="text-xs text-primary font-bold">112$/HR</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <ViewSessionModal
                isOpen={isViewModalOpen}
                onClose={() => { setIsViewModalOpen(false); setSelectedSession(undefined); }}
                sessionData={selectedSession}
            />

        </div>
    )
}

export default Sessions