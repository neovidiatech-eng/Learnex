import { AlertCircle, X, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

interface RejectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (reason: string) => void;
    requestCode?: string;
    requesterName?: string;
    isLoading?: boolean;
}

export default function RejectModal({
    isOpen,
    onClose,
    onConfirm,
    requestCode,
    requesterName,
    isLoading = false
}: RejectModalProps) {
    const { t } = useTranslation();
    const [reason, setReason] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) {
            setReason("");
            setError("");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleConfirm = () => {
        if (!reason.trim()) {
            setError(t('requests.reasonRequired', 'Please provide a rejection reason.'));
            return;
        }
        onConfirm(reason.trim());
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={isLoading ? undefined : onClose}
            />
            <div className="relative bg-white rounded-3xl shadow-xl w-full max-w-md p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-primary">{t('requests.rejectTitle', 'Reject Request')}</h2>
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2 -mr-2 rtl:-ml-2 rtl:mr-0 rounded-lg hover:bg-red-50 disabled:opacity-50 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="bg-red-50/80 border border-red-100 rounded-2xl p-5 flex gap-3 mt-4">
                    <AlertCircle className="text-red-500 w-5 h-5 shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-1">
                        <h3 className="font-semibold text-[15px] text-red-600">{t('requests.confirmReject', 'Confirm Rejection')}</h3>
                        <p className="text-[13px] text-red-600/90 leading-relaxed">
                            {t('requests.confirmRejectMsg', {
                                code: requestCode || (requesterName ? `(${requesterName})` : ''),
                                defaultValue: `You are rejecting request ${requestCode || ''}. A reason must be provided to the requester.`
                            })}
                        </p>
                    </div>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                    <label className="text-[13px] font-semibold text-gray-700">
                        {t('requests.reasonLabel', 'Rejection Reason')} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        value={reason}
                        onChange={(e) => {
                            setReason(e.target.value);
                            if (error) setError("");
                        }}
                        rows={3}
                        placeholder={t('requests.reasonPlaceholder', 'State why this request is being rejected...')}
                        disabled={isLoading}
                        className="w-full p-3 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-red-400 focus:bg-white transition-colors resize-none disabled:opacity-60"
                    />
                    {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
                </div>

                <div className="mt-6 flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        {t('common.cancel', 'Cancel')}
                    </button>
                    <button
                        type="button"
                        onClick={handleConfirm}
                        disabled={isLoading || !reason.trim()}
                        className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-colors flex items-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
                    >
                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                        <span>{isLoading ? t('requests.rejecting', 'Rejecting...') : t('requests.rejectRequest', 'Reject Request')}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
