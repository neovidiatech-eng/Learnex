import { createColumnHelper } from "@tanstack/react-table";
import { EyeIcon, Search } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import ViewSessionModal from "../../../components/models/Session/ViewSessionModal";
import { useNavigate } from "react-router-dom";
import { useGetAllSessions } from "../../../features/admin/hooks/useSessions";
import type { Session } from "../../../types/sessions";
import type { Tabs } from '../services/sessionService';
import dayjs from "dayjs";

const columnHelper = createColumnHelper<Session>();

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
};

function Sessions() {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

    const [currentTab, setCurrentTab] = useState<Tabs>("upcoming");
    const [searchTerm, setSearchTerm] = useState("");
    const { data } = useGetAllSessions(1, 10, currentTab, searchTerm);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedSession, setSelectedSession] = useState<Session | undefined>(undefined);
    const navigate = useNavigate();

    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "-";
        return dayjs(dateStr).format("DD MMM YYYY");
    };

    const formatTime = (dateStr?: string) => {
        if (!dateStr) return "-";
        return dayjs(dateStr).format("hh:mm A");
    };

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
        columnHelper.accessor('title', {
            header: isRtl ? 'الجلسة' : 'SESSION',
            cell: (info) => (
                <div className="flex items-center gap-3 min-w-32.5">
                    <span className="font-semibold text-slate-800">{info.getValue()}</span>
                </div>
            )
        }),
        columnHelper.accessor('teacher', {
            header: t('sessions.colTeacher'),
            cell: (info) => <span className="text-[#4a6680]">{info.getValue()?.fullName}</span>
        }),
        columnHelper.accessor('student', {
            header: isRtl ? 'الطالب' : 'Student',
            cell: (info) => <span className="text-[#4a6680]">{info.getValue()?.fullName}</span>
        }),
        columnHelper.accessor('startAt', {
            header: isRtl ? 'البدء' : 'Start At',
            cell: (info) => (
                <div className="flex flex-col text-xs font-mono">
                    <span className="font-medium text-[#1a1a2e]">{formatDate(info.getValue())}</span>
                    <span className="text-[#8b9ab0]">{formatTime(info.getValue())}</span>
                </div>
            ),
        }),
        columnHelper.accessor('endAt', {
            header: isRtl ? 'الانتهاء' : 'End At',
            cell: (info) => (
                <div className="flex flex-col text-xs font-mono">
                    <span className="font-medium text-[#1a1a2e]">{formatDate(info.getValue())}</span>
                    <span className="text-[#8b9ab0]">{formatTime(info.getValue())}</span>
                </div>
            ),
        }),
        columnHelper.accessor('createdAt', {
            header: isRtl ? 'تاريخ الإنشاء' : 'Created At',
            cell: (info) => <span className="text-[#4a6680] text-xs font-mono">{formatDate(info.getValue())}</span>
        }),
        columnHelper.accessor('status', {
            header: t('common.status'),
            cell: (info) => {
                const raw = String(info.getValue() || '').toLowerCase();
                const statusLabels: Record<string, string> = {
                    upcoming: isRtl ? 'قادمة' : 'Upcoming',
                    completed: isRtl ? 'مكتملة' : 'Completed',
                    cancelled: isRtl ? 'ملغاة' : 'Cancelled',
                    active: isRtl ? 'جارية' : 'Active',
                };
                return (
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[11px] font-bold rounded-lg tracking-wider uppercase inline-block">
                        {statusLabels[raw] || info.getValue()}
                    </span>
                );
            },
        }),
        columnHelper.display({
            id: 'actions',
            header: t('common.actions'),
            cell: (info) => (
                <div className="flex items-center gap-3 text-[#b0c0d0]">
                    <button
                        onClick={() => {
                            setSelectedSession(info.row.original);
                            setIsViewModalOpen(true);
                        }}
                        className="hover:text-primary transition-colors cursor-pointer"
                        aria-label={t('common.view')}
                        title={t('common.view')}
                    >
                        <EyeIcon className='w-4 h-4' />
                    </button>
                </div>
            ),
        }),
    ], [t, isRtl]);

    const tabsList: { label: string; value: Tabs }[] = [
        { label: isRtl ? 'السابق' : 'History', value: 'history' },
        { label: isRtl ? 'اليوم' : 'Today', value: 'today' },
        { label: isRtl ? 'القادمة' : 'Upcoming', value: 'upcoming' },
    ];

    return (
        <div className="flex flex-col gap-6 w-full pt-4 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
                <div>
                    <h1 className="page-title">{t('sessions.title')}</h1>
                    <p className="text-[#8b9ab0] text-[14px] font-medium m-0">
                        {isRtl ? `تم العثور على ${totalCount} جلسة` : `${totalCount} sessions found`}
                    </p>
                </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-primary/10 overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                    <div className="flex flex-col sm:flex-row w-full justify-between items-center gap-4">
                        <div className="relative w-full sm:max-w-100">
                            <Search className={`w-4 h-4 text-[#8b9ab0] absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3.5' : 'left-3.5'}`} />
                            <input
                                type="text"
                                placeholder={t('sessions.searchPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className={`w-full h-9.5 bg-[#f4f7fa] border border-transparent rounded-lg outline-none text-[13px] text-[#1a1a2e] ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} focus:border-primary/20 focus:bg-white transition-colors`}
                            />
                        </div>
                        <div className="flex w-full sm:w-auto overflow-x-auto no-scrollbar bg-slate-100/80 p-1 rounded-xl">
                            {tabsList.map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => setCurrentTab(tab.value)}
                                    className={`flex-1 sm:min-w-24 px-4 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                                        currentTab === tab.value ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <Table data={sessions} columns={columns} pagination={true} pageSize={8} className="border-none shadow-none rounded-none" />
            </div>

            <div className="flex flex-col bg-white p-4 rounded-xl w-full lg:w-[45%] shadow-sm border border-primary/10">
                <div className="flex flex-row justify-between items-center mb-3">
                    <div className="text-sm font-semibold text-primary">{isRtl ? 'توافر المعلمين' : 'Instructor Availability'}</div>
                    <button
                        onClick={() => navigate('/calender')}
                        className="text-xs font-bold text-primary hover:underline cursor-pointer"
                    >
                        {isRtl ? 'عرض التقويم' : 'View Calendar'}
                    </button>
                </div>

                <div className="flex flex-col overflow-y-auto max-h-72 divide-y divide-gray-100">
                    {sessions.filter((item) => String(item.status).toLowerCase() === "upcoming").map((item, index) => (
                        <div className="py-3 flex flex-row items-center justify-between gap-3" key={item.id || index}>
                            <div className="flex items-center gap-3">
                                <div className="rounded-full w-8 h-8 bg-primary text-white flex items-center justify-center text-xs font-semibold shrink-0">
                                    {getInitials(item.teacher?.fullName || item.title || 'T')}
                                </div>
                                <div className="flex flex-col">
                                    <h2 className="font-semibold text-sm text-slate-800">{item.teacher?.fullName || item.title}</h2>
                                    <span className="text-xs text-lime-600 font-bold">{isRtl ? 'متاح' : 'Available'}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    {sessions.filter((item) => String(item.status).toLowerCase() === "upcoming").length === 0 && (
                        <p className="text-xs text-gray-400 py-4 text-center">{isRtl ? 'لا توجد جلسات قادمة مسجلة' : 'No upcoming sessions'}</p>
                    )}
                </div>
            </div>

            <ViewSessionModal
                isOpen={isViewModalOpen}
                onClose={() => { setIsViewModalOpen(false); setSelectedSession(undefined); }}
                sessionData={selectedSession}
            />
        </div>
    );
}

export default Sessions;