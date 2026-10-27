import { X, Calendar, CheckCircle2, FileText, ArrowRightLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { TransactionData } from "../../features/admin/pages/Transaction/Transaction";

interface ViewTransicationModalProps {
    isOpen: boolean;
    onClose: () => void;
    transaction: TransactionData | null;
}

export default function ViewTransicationModal({isOpen, onClose, transaction}: ViewTransicationModalProps) {
    const { t } = useTranslation();
    if (!isOpen || !transaction) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>
            <div className="relative bg-white rounded-3xl shadow-xl w-full max-w-3xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-[#163f5f]">{t("transactions.modalTitle")}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2 -me-2 rounded-lg hover:bg-red-50 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl border border-gray-100">
                        <span className="text-gray-500 text-sm font-medium mb-2">{t("transactions.amount")}</span>
                        <div className="flex items-baseline gap-1 mb-4">
                            <span className={`text-4xl sm:text-5xl font-bold ${transaction.amountColor || 'text-gray-900'}`}>
                                {transaction.amount}
                            </span>
                            <span className="text-xl font-semibold text-gray-500">{transaction.currency}</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold shadow-sm">
                            <CheckCircle2 className="w-4 h-4" />
                            {transaction.status}
                        </div>
                    </div>

                    <div className="flex-[1.5] space-y-4">
                        <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                                <ArrowRightLeft className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <span className="block text-xs font-medium text-gray-500 mb-1">{t("transactions.transactionType")}</span>
                                <span className={`text-base font-semibold ${transaction.typeColor || 'text-gray-900'}`}>{transaction.type}</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                            <div className="p-3 bg-orange-50 rounded-xl text-orange-600">
                                <Calendar className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <span className="block text-xs font-medium text-gray-500 mb-1">{t("transactions.colDate")}</span>
                                <span className="text-base font-medium text-gray-900">{transaction.date}</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                            <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <span className="block text-xs font-medium text-gray-500 mb-1">{t("transactions.colDescription")}</span>
                                <span className="text-base font-medium text-gray-900 leading-relaxed">{transaction.description}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2.5 bg-[#163f5f] hover:bg-[#0f293e] text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
                    >
                        {t("transactions.close")}
                    </button>
                </div>
            </div>
        </div>
    );
}
