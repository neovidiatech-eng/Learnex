import { X, MapPin, BookOpen, Star, Users, Phone, Globe, Mail } from 'lucide-react';
import type { Teacher } from '../../../features/admin/pages/Teachers';

interface ViewModelProps {
    isOpen: boolean;
    onClose: () => void;
    teacher: Teacher | null;
}

export default function ViewModel({ isOpen, onClose, teacher }: ViewModelProps) {

    if (!isOpen || !teacher)
        return null;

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
                    <h2 className="text-xl font-bold text-[#163f5f]">Teacher Details</h2>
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
                                {getInitials(teacher.name)}
                            </div>
                            <div className="flex flex-col items-center sm:items-start flex-1 text-center sm:text-left">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">{teacher.name}</h3>
                                <p className="text-sm text-gray-500 mb-3">{teacher.email}</p>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${teacher.status === 'Active' ? 'bg-[#e2f5ed] text-[#1aa06d]' :
                                            teacher.status === 'Inactive' ? 'bg-[#f4f7fa] text-[#8b9ab0]' :
                                                'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {teacher.status}
                                    </span>
                                    <span className="text-sm text-gray-500 font-medium">Joined {teacher.joined}</span>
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
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{teacher.country}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <BookOpen className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Courses</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{teacher.courses}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <Users className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Students</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{teacher.students}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#f2a71b] shrink-0">
                                    <Star className="w-5 h-5 fill-[#f2a71b]" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Rating</p>
                                    <div className="flex items-center gap-1 text-[14px] font-bold text-[#1a1a2e]">
                                        {teacher.rating}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="flex flex-col mt-6">
                            <h4 className="text-[13px] font-bold text-[#163f5f] mb-3">Contact Information</h4>
                            <div className="flex flex-col gap-3.5">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#F4F7FA] flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4 text-[#8b9ab0]" />
                                    </div>
                                    <span className="text-[14px] font-medium text-[#1a1a2e]">+1 (555) 123-4567</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#F4F7FA] flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4 text-[#8b9ab0]" />
                                    </div>
                                    <span className="text-[14px] font-medium text-[#1a1a2e]">teacher@lms.com</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#F4F7FA] flex items-center justify-center shrink-0">
                                        <Globe className="w-4 h-4 text-[#8b9ab0]" />
                                    </div>
                                    <span className="text-[14px] font-medium text-[#1a1a2e]">www.portfolio.com</span>
                                </div>
                            </div>
                        </div>

                        {/* Taught Courses */}
                        <div className="flex flex-col mt-6">
                            <h4 className="text-[13px] font-bold text-[#163f5f] mb-3">Taught Courses</h4>
                            <div className="flex flex-col gap-3.5">
                                {[
                                    { name: 'Advanced React Patterns', students: 120 },
                                    { name: 'Mastering TypeScript', students: 85 },
                                    { name: 'Frontend Architecture', students: 200 }
                                ].map((course, idx) => (
                                    <div key={idx} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <BookOpen className="w-4.5 h-4.5 text-[#8b9ab0]" />
                                            <span className="text-[14px] font-medium text-[#1a1a2e]">{course.name}</span>
                                        </div>
                                        <span className="text-[13px] font-medium text-gray-500">{course.students} Students</span>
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
    )

}
