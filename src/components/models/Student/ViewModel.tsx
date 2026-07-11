import { X, User } from 'lucide-react';
import type { Student } from '../../../features/admin/pages/Students';

interface ViewModelProps {
    isOpen: boolean;
    onClose: () => void;
    student: Student | null;
}

export default function ViewModel({ isOpen, onClose, student }: ViewModelProps) {
    if (!isOpen || !student) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center ">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 p-6 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between mb-6 shrink-0">
                    <h2 className="text-xl font-bold text-[#163f5f]">Student Details</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex flex-col flex-1 min-h-0">
                    {/* Scrollable Fields Area */}
                    <div className="flex-1 flex flex-col gap-5 overflow-y-auto pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className='flex justify-center items-center'>
                            <div className=' w-30 h-30 rounded-full border border-gray-200 bg-[#EEF4F9] flex items-center justify-center'>
                                <User className='w-15 h-15 text-[#163F5F]' />
                            </div>
                        </div>

                        {/* Read-only Data Fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-8 px-2 mt-4">
                            <div className='flex flex-col'>
                                <span className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-1">Full Name</span>
                                <span className="text-[15px] font-semibold text-[#1a1a2e]">{student.name}</span>
                            </div>
                            <div className='flex flex-col'>
                                <span className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-1">Email Address</span>
                                <span className="text-[15px] font-semibold text-[#1a1a2e]">{student.email}</span>
                            </div>

                            <div className='flex flex-col'>
                                <span className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-1">Country</span>
                                <span className="text-[15px] font-semibold text-[#1a1a2e]">{student.country}</span>
                            </div>
                            <div className='flex flex-col'>
                                <span className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-1">Status</span>
                                <div>
                                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide inline-block
                                        ${student.status === 'Active' ? 'bg-[#e2f5ed] text-[#1aa06d]' : 
                                          student.status === 'Inactive' ? 'bg-[#f4f7fa] text-[#8b9ab0]' : 
                                          'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {student.status}
                                    </span>
                                </div>
                            </div>

                            <div className='flex flex-col'>
                                <span className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-1">Joined Date</span>
                                <span className="text-[15px] font-semibold text-[#1a1a2e]">{student.joined}</span>
                            </div>
                            <div className='flex flex-col'>
                                <span className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-1">Assigned Courses</span>
                                <span className="text-[15px] font-semibold text-[#1a1a2e]">{student.courses} Courses</span>
                            </div>

                            <div className='flex flex-col col-span-1 sm:col-span-2 mt-2'>
                                <span className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-3">Overall Progress</span>
                                <div className="w-full flex items-center gap-4">
                                    <div className="flex-1 h-2 bg-[#f4f7fa] rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full transition-all duration-500 ${
                                                student.status === 'Inactive' ? 'bg-[#ff4d4f]' : 
                                                student.status === 'Pending' ? 'bg-[#e2e8f0]' : 
                                                student.progress < 70 ? 'bg-[#f2a71b]' : 'bg-[#1aa06d]'
                                            }`}
                                            style={{ width: `${student.progress}%` }}
                                        />
                                    </div>
                                    <span className="font-semibold text-[#163f5f] text-sm min-w-[2.5rem]">{student.progress}%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-gray-100 shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-lg transition-colors cursor-pointer shadow-sm"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}