import type { Staff } from "../../../types/staff";
import { useStaffById } from "../../../features/admin/hooks/useStaff";
import { X, Mail, ShieldUser, Activity, Clock, XCircle, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    staff: Staff | null;
}

export default function ViewModal({ isOpen, onClose, staff }: ViewModalProps) {
    const { t } = useTranslation();
    const { data: staffData, isLoading: isLoadingStaff } = useStaffById(staff?.id as string);

    if (isLoadingStaff) {
        return (
             <div className="flex items-center justify-center p-5">
                <Loader2 className="w-5 h-5 animate-spin" />
             </div>
        )
    };

    const getStatusIconInfo = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'active':
            case 'approved':
                return { Icon: Activity, bg: 'bg-emerald-50', text: 'text-emerald-500' };
            case 'inactive':
            case 'rejected':
                return { Icon: XCircle, bg: 'bg-red-50', text: 'text-red-500' };
            case 'pending':
            case 'schedule':
                return { Icon: Clock, bg: 'bg-orange-50', text: 'text-orange-500' };
            default:
                return { Icon: Activity, bg: 'bg-[#F4F7FA]', text: 'text-[#8b9ab0]' };
        }
    }

    if (!isOpen || !staff) return null;

    const member = (staffData as any)?.data?.staff || (staffData as any)?.staff || staffData;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center ">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">{t("modals.users.viewTitle", "Staff Member Details")}</h2>
                            <p className="text-[13px] font-medium text-slate-500">{t("modals.users.viewDetailsDesc", "View staff member details below.")}</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {/* Scrollable Fields Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">

                        {/* Top Details Card */}
                        <div className="bg-[#EEF4F9] rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                            <div className="flex flex-col items-start ">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">{member?.fullName}</h3>
                                <p className="text-[13px] font-medium text-slate-500">{(member?.role?.roleTranslations?.[0]?.name || member?.role?.slug || 'Admin')}</p>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Member ID */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0">
                                    <ShieldUser className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.users.memberId", "Member ID")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{member?.id}</p>
                                </div>
                            </div>

                            {/* Member Email */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm overflow-hidden">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.users.memberEmail", "Member Email")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e] truncate">{member?.email}</p>
                                </div>
                            </div>

                            {/* Status */}
                            {(() => {
                                const { Icon, bg, text } = getStatusIconInfo(member?.status || 'active');
                                return (
                                    <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                        <div className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center ${text} shrink-0`}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.users.status", "Status")}</p>
                                            <p className="text-[14px] font-bold text-[#1a1a2e] capitalize">{String(t(`status.${member?.status?.toLowerCase()}`, (member?.status || 'Active') as string))}</p>
                                        </div>
                                    </div>
                                )
                            })()}

                            {/* Date */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.users.joiningDate", "Member Joining Date")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{member?.createdAt ? new Date(member?.createdAt).toLocaleDateString() : ''}</p>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="col-span-1 sm:col-span-2 bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.users.description", "Description")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{(member?.role?.roleTranslations?.[0]?.name || member?.role?.slug || 'Admin')}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            {t("common.close", "Close")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}