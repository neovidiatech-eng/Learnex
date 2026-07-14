import { Star } from "lucide-react";

export default function ViewReviewModal({ onClose }: { onClose?: () => void }) {
    return (
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-112.5 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <h3 className="text-[16px] font-bold text-[#163f5f]">Review Details</h3>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
                {/* User Info */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-sm font-bold">
                        SJ
                    </div>
                    <div className="flex flex-col">
                        <h4 className="text-[14px] font-bold text-[#163f5f] leading-tight">Sarah Johnson</h4>
                        <span className="text-[12px] font-medium text-[#8b9ab0] mt-0.5">Apr 10, 2024</span>
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-y-5 gap-x-4">
                    <div>
                        <p className="text-[12px] font-medium text-[#8b9ab0] mb-1">Course</p>
                        <p className="text-[13px] font-semibold text-[#163f5f]">Complete Web Development</p>
                    </div>
                    <div>
                        <p className="text-[12px] font-medium text-[#8b9ab0] mb-1">Teacher</p>
                        <p className="text-[13px] font-semibold text-[#163f5f]">Dr. Emily Carter</p>
                    </div>
                    
                    <div className="col-span-2">
                        <p className="text-[12px] font-medium text-[#8b9ab0] mb-1">Rating</p>
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
                            <span className="text-[13px] font-semibold text-[#163f5f]">5.0</span>
                        </div>
                    </div>

                    <div className="col-span-2">
                        <p className="text-[12px] font-medium text-[#8b9ab0] mb-2">Review</p>
                        <div className="bg-[#f8fafc] rounded-xl p-4 border border-slate-100">
                            <p className="text-[13px] font-medium text-[#4a6680] leading-relaxed">
                                Absolutely fantastic course! Emily explains everything so clearly.
                            </p>
                        </div>
                    </div>

                    <div className="col-span-2">
                        <p className="text-[12px] font-medium text-[#8b9ab0] mb-1">Status</p>
                        <div className="inline-flex">
                            <span className="px-2.5 py-1 rounded-lg bg-[#e2f5ed] text-[#1aa06d] text-[12px] font-bold border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]">
                                Approved
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100 flex justify-end">
                <button 
                    onClick={onClose}
                    className="px-5 py-2 text-[13px] font-bold text-[#4a6680] hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
                >
                    Close
                </button>
            </div>
        </div>
    );
}
