import { CheckCircle, X, Loader2 } from "lucide-react";

interface ApproveModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    requestCode?: string;
    requesterName?: string;
    isLoading?: boolean;
}

export default function ApproveModal({
    isOpen,
    onClose,
    onConfirm,
    requestCode,
    requesterName,
    isLoading = false
}: ApproveModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={isLoading ? undefined : onClose}
            />
            <div className="relative bg-white rounded-3xl shadow-xl w-full max-w-md p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-primary">Approve Request</h2>
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2 -mr-2 rounded-lg hover:bg-red-50 disabled:opacity-50 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="bg-emerald-50/80 border border-emerald-100 rounded-2xl p-5 flex gap-3 mt-4">
                    <CheckCircle className="text-emerald-600 w-5 h-5 shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-1">
                        <h3 className="font-semibold text-[15px] text-emerald-800">Confirm Request Approval</h3>
                        <p className="text-[13px] text-emerald-700 leading-relaxed">
                            Are you sure you want to approve request{" "}
                            <span className="font-bold">{requestCode || "this request"}</span>
                            {requesterName ? (
                                <>
                                    {" "}for <span className="font-bold">{requesterName}</span>
                                </>
                            ) : null}
                            ? This action will mark the request as approved.
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors flex items-center gap-2 shadow-sm disabled:opacity-60 cursor-pointer"
                    >
                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                        <span>{isLoading ? "Approving..." : "Approve Request"}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
