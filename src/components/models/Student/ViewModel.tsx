import { X, MapPin, BookOpen, Activity, Clock } from 'lucide-react';
import type { Student } from '../../../features/admin/pages/Students';

interface ViewModelProps {
    isOpen: boolean;
    onClose: () => void;
    student: Student | null;
}

export default function ViewModel({ isOpen, onClose, student }: ViewModelProps) {
    if (!isOpen || !student) return null;

 const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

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
                    <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        
                        {/* Top Profile Card */}
                        <div className="bg-[#EEF4F9] rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                            <div className="w-16 h-16 rounded-full bg-[#163F5F] flex items-center justify-center text-white text-xl font-bold shrink-0">
                                {getInitials(student.name)}
                            </div>
                            <div className="flex flex-col items-center sm:items-start flex-1 text-center sm:text-left">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">{student.name}</h3>
                                <p className="text-sm text-gray-500 mb-3">{student.email}</p>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${student.status === 'Active' ? 'bg-[#e2f5ed] text-[#1aa06d]' : 
                                          student.status === 'Inactive' ? 'bg-[#f4f7fa] text-[#8b9ab0]' : 
                                          'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {student.status}
                                    </span>
                                    <span className="text-sm text-gray-500 font-medium">Joined {student.joined}</span>
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Country</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{student.country}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <BookOpen className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Courses Enrolled</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{student.courses}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <Activity className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Avg. Progress</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{student.progress}%</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Member Since</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{student.joined}</p>
                                </div>
                            </div>
                        </div>

                        {/* Overall Progress */}
                        <div className="flex flex-col mt-2 mb-2">
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-[13px] font-bold text-[#163f5f]">Overall Progress</span>
                                <span className="text-[13px] font-medium text-gray-500">{student.progress}%</span>
                            </div>
                            <div className="w-full h-2 bg-[#f4f7fa] rounded-full overflow-hidden">
                                <div 
                                    className={`h-full rounded-full transition-all duration-500 ${
                                        student.status === 'Inactive' ? 'bg-[#ff4d4f]' : 
                                        student.status === 'Pending' ? 'bg-[#e2e8f0]' : 
                                        student.progress < 70 ? 'bg-[#1aa06d]' : 'bg-[#1aa06d]'
                                    }`}
                                    style={{ width: `${student.progress}%` }}
                                />
                            </div>
                        </div>

                        {/* Enrolled Courses */}
                        <div className="flex flex-col mt-4">
                            <h4 className="text-[13px] font-bold text-[#163f5f] mb-3">Enrolled Courses</h4>
                            <div className="flex flex-col gap-3.5">
                                {[
                                    { name: 'Complete Web Development 2024', progress: 44 },
                                    { name: 'Python for Data Science', progress: 75 },
                                    { name: 'Business Strategy Fundamentals', progress: 85 }
                                ].map((course, idx) => (
                                    <div key={idx} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <BookOpen className="w-4.5 h-4.5 text-[#8b9ab0]" />
                                            <span className="text-[14px] font-medium text-[#1a1a2e]">{course.name}</span>
                                        </div>
                                        <span className="text-[13px] font-medium text-gray-500">{course.progress}%</span>
                                    </div>
                                ))}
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