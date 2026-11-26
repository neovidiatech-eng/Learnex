import { useState } from "react";
import {
    X,
    Activity,
    User,
    Shield,
    Globe,
    Calendar,
    Copy,
    Check,
    CheckCircle2,
    AlertCircle,
    Layers,
    Hash,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useActivityLogsById } from "../../../features/admin/hooks/useLogs";
import type { ActivityLog } from "../../../types/logs";

interface ViewModalProps {
    log: ActivityLog | null;
    isOpen: boolean;
    onClose: () => void;
}

const formatDate = (dateString?: string) => {
    if (!dateString) return "—";
    try {
        const d = new Date(dateString);
        return d.toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        });
    } catch {
        return dateString;
    }
};

const actionColors: Record<string, string> = {
    login: "bg-emerald-50 text-emerald-700 border-emerald-200",
    logout: "bg-slate-100 text-slate-700 border-slate-200",
    delete: "bg-rose-50 text-rose-700 border-rose-200",
    update: "bg-amber-50 text-amber-700 border-amber-200",
    create: "bg-blue-50 text-blue-700 border-blue-200",
    permission: "bg-purple-50 text-purple-700 border-purple-200",
    export: "bg-teal-50 text-teal-700 border-teal-200",
};

export default function ViewModal({ log, isOpen, onClose }: ViewModalProps) {
    const { t } = useTranslation();
    const [copiedField, setCopiedField] = useState<string | null>(null);

    const { data: logDetails, isLoading } = useActivityLogsById(
        log?.id,
        isOpen && !!log?.id
    );

    if (!isOpen || !log) return null;

    const rawDetails: any = logDetails;
    const data: ActivityLog =
        rawDetails?.data?.log ??
        rawDetails?.log ??
        rawDetails?.data ??
        rawDetails ??
        log;

    const handleCopy = (text: string, field: string) => {
        if (!text) return;
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const isSuccess = (data.status || "").toUpperCase() === "SUCCESS";
    const actionKey = (data.action || "").toLowerCase();
    const actionStyle =
        actionColors[actionKey] || "bg-slate-100 text-slate-700 border-slate-200";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Box */}
            <div className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-100">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Activity className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">{t("activity.modalTitle")}</h2>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                    {isLoading && !data ? (
                        <div className="flex flex-col items-center justify-center py-12 gap-3 text-slate-400">
                            <div className="w-8 h-8 border-3 border-primary/20 border-t-primary rounded-full animate-spin" />
                            <span className="text-sm font-medium">Loading details...</span>
                        </div>
                    ) : (
                        <>
                            {/* Action & Status Hero */}
                            <div className="bg-linear-to-br from-primary to-[#0f293e] rounded-2xl p-5 text-white shadow-md flex items-center justify-between">
                                <div className="space-y-1">
                                    <span className="text-[11px] text-slate-300 font-medium uppercase tracking-wider">
                                        Action Performed
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl font-bold tracking-tight text-white uppercase">
                                            {data.action}
                                        </span>
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${actionStyle}`}>
                                            {data.module || "System"}
                                        </span>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <span className="text-[11px] text-slate-300 font-medium uppercase tracking-wider block mb-1">
                                        Outcome
                                    </span>
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                                            isSuccess
                                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                                                : "bg-rose-500/20 text-rose-300 border border-rose-400/30"
                                        }`}
                                    >
                                        {isSuccess ? (
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                        ) : (
                                            <AlertCircle className="w-3.5 h-3.5" />
                                        )}
                                        {data.status}
                                    </span>
                                </div>
                            </div>

                            {/* User & Actor Info */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="bg-[#f8fafc] border border-slate-100 rounded-xl p-3.5 flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                                        <User className="w-3.5 h-3.5 text-slate-400" /> User Name
                                    </span>
                                    <span className="text-sm font-bold text-slate-800">
                                        {data.userName || "Unknown"}
                                    </span>
                                </div>

                                <div className="bg-[#f8fafc] border border-slate-100 rounded-xl p-3.5 flex flex-col gap-1">
                                    <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                                        <Shield className="w-3.5 h-3.5 text-slate-400" /> Role
                                    </span>
                                    <span className="text-sm font-bold text-slate-800 uppercase">
                                        {data.role || "—"}
                                    </span>
                                </div>
                            </div>

                            {/* Technical Network Details */}
                            <div className="border border-slate-100 rounded-xl p-4 bg-white space-y-3">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <Globe className="w-3.5 h-3.5 text-slate-400" />
                                    {t("activity.networkAndContext", "Network & Context")}
                                </h4>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[11px] font-medium text-slate-400">{t("activity.colIpAddress", "IP Address")}</span>
                                        <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                                            <span className="text-xs font-mono font-semibold text-slate-700">
                                                {data.ipAddress || "—"}
                                            </span>
                                            {data.ipAddress && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleCopy(data.ipAddress, "ip")}
                                                    className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                                                    title={t("common.copy", "Copy")}
                                                >
                                                    {copiedField === "ip" ? (
                                                        <Check className="w-3 h-3 text-emerald-600" />
                                                    ) : (
                                                        <Copy className="w-3 h-3" />
                                                    )}
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <span className="text-[11px] font-medium text-slate-400">{t("activity.colModule", "Module")}</span>
                                        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                                            <Layers className="w-3.5 h-3.5 text-slate-400" />
                                            <span className="text-xs font-semibold text-slate-700">
                                                {data.module || "General"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Identifiers & Timestamp */}
                            <div className="border border-slate-100 rounded-xl p-4 bg-white space-y-3">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <Hash className="w-3.5 h-3.5 text-slate-400" />
                                    {t("activity.identifiersAndTimestamp", "Identifiers & Timestamp")}
                                </h4>

                                <div className="space-y-2 text-xs">
                                    <div className="flex items-center justify-between py-1 border-b border-slate-50">
                                        <span className="text-slate-400">{t("activity.logId", "Log ID")}</span>
                                        <div className="flex items-center gap-1.5">
                                            <span className="font-mono text-slate-600 text-[11px]">
                                                {data.id}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => handleCopy(data.id, "id")}
                                                className="text-slate-400 hover:text-slate-700 cursor-pointer"
                                                title={t("common.copy", "Copy")}
                                            >
                                                {copiedField === "id" ? (
                                                    <Check className="w-3 h-3 text-emerald-600" />
                                                ) : (
                                                    <Copy className="w-3 h-3" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {data.actorId && (
                                        <div className="flex items-center justify-between py-1 border-b border-slate-50">
                                            <span className="text-slate-400">{t("activity.actorId", "Actor ID")}</span>
                                            <div className="flex items-center gap-1.5">
                                                <span className="font-mono text-slate-600 text-[11px]">
                                                    {data.actorId}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleCopy(data.actorId, "actorId")}
                                                    className="text-slate-400 hover:text-slate-700 cursor-pointer"
                                                >
                                                    {copiedField === "actorId" ? (
                                                        <Check className="w-3 h-3 text-emerald-600" />
                                                    ) : (
                                                        <Copy className="w-3 h-3" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between py-1">
                                        <span className="text-slate-400 flex items-center gap-1">
                                            <Calendar className="w-3 h-3 text-slate-400" /> Timestamp
                                        </span>
                                        <span className="font-semibold text-slate-800">
                                            {formatDate(data.createdAt)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end px-6 py-4 bg-slate-50/70 border-t border-slate-100 shrink-0">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-sm"
                    >
                        {t("common.close")}
                    </button>
                </div>
            </div>
        </div>
    );
}
