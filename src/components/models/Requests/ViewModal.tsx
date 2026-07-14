import { User, Activity, AlertCircle, Clock, X, DollarSign, Wallet, FileText, CreditCard, UserCheck } from "lucide-react";

export interface RequestData {
    id?: string;
    teacher?: string;
    student?: string;
    type?: string;
    priority?: string;
    status?: string;
    created?: string;
    assignedTo?: string;
    amount?: string;
    method?: string;
    account?: string;
    date?: string;
    description?: string;
}

interface ViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    requestedData: RequestData | null;
}

export default function ViewModal({ isOpen, onClose, requestedData }: ViewModalProps) {
    if (!isOpen || !requestedData)
        return null;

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
                            <h2 className="text-[16px] font-bold text-slate-900">Request Details</h2>
                            <p className="text-[13px] font-medium text-slate-500">View request details below.</p>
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
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        {/* Top Details Card */}
                        <div className="bg-[#163f5f]/[0.03] border border-[#163f5f]/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                            <div className="flex flex-row items-center gap-3 ">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">
                                    {requestedData.id?.startsWith("REQ-") ? requestedData.id : `REQ-${requestedData.id}`}
                                </h3>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {/* Teacher or Student */}
                            {(requestedData.teacher || requestedData.student) && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">
                                            {requestedData.teacher ? 'Teacher' : 'Student'}
                                        </p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">
                                            {requestedData.teacher || requestedData.student}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Status */}
                            {requestedData.status && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                                        <Activity className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Status</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.status}</p>
                                    </div>
                                </div>
                            )}

                            {/* Priority */}
                            {requestedData.priority && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                                        <AlertCircle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Priority</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.priority}</p>
                                    </div>
                                </div>
                            )}

                            {/* Amount */}
                            {requestedData.amount && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0">
                                        <DollarSign className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Amount</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.amount}</p>
                                    </div>
                                </div>
                            )}

                            {/* Method */}
                            {requestedData.method && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500 shrink-0">
                                        <Wallet className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Method</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.method}</p>
                                    </div>
                                </div>
                            )}

                            {/* Account */}
                            {requestedData.account && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                                        <CreditCard className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Account / Wallet</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.account}</p>
                                    </div>
                                </div>
                            )}

                            {/* Created / Date */}
                            {(requestedData.created || requestedData.date) && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center text-sky-500 shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Date</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.created || requestedData.date}</p>
                                    </div>
                                </div>
                            )}

                            {/* Assigned To */}
                            {requestedData.assignedTo && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
                                        <UserCheck className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Assigned To</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.assignedTo}</p>
                                    </div>
                                </div>
                            )}

                            {/* Type */}
                            {requestedData.type && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-500 shrink-0">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Type</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.type}</p>
                                    </div>
                                </div>
                            )}

                            {/* Description */}
                            {requestedData.description && (
                                <div className="col-span-1 sm:col-span-2 bg-white border border-gray-100 rounded-2xl p-4 flex flex-col gap-2 shadow-sm ">
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider">Description</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{requestedData.description}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}