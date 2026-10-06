import { X, MapPin, BookOpen, Star , Phone, Globe, Mail, User } from 'lucide-react';
import type { Teacher } from '../../../types/teacher';

interface ViewModelProps {
    isOpen: boolean;
    onClose: () => void;
    teacher: Teacher | null;
    isLoading:boolean;
}

export default function ViewModel({ isOpen, onClose, teacher,isLoading }: ViewModelProps) {

    if (!isOpen || !teacher)
        return null;
      if (isLoading) {
    return (
      <div>
        Loading student...
      </div>
    );
  }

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
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">Teacher Details</h2>
                            <p className="text-[13px] font-medium text-slate-500">View teacher information below.</p>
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

                        {/* Top Profile Card */}
                        <div className="bg-[#EEF4F9] rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                            <div className="w-16 h-16 rounded-full bg-[#163F5F] flex items-center justify-center text-white text-xl font-bold shrink-0">
                                {getInitials(teacher.user.fullName)}
                            </div>
                            <div className="flex flex-col items-center sm:items-start flex-1 text-center sm:text-left">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">{teacher.user.fullName}</h3>
                                <p className="text-sm text-gray-500 mb-3">{teacher.user.email}</p>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${teacher.user.status === 'Active' ? 'bg-[#e2f5ed] text-[#1aa06d]' :
                                            teacher.user.status === 'Inactive' ? 'bg-[#f4f7fa] text-[#8b9ab0]' :
                                                'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {teacher.user.status}
                                    </span>
                                    <span className="text-sm text-gray-500 font-medium">Joined {teacher.createdAt}</span>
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
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{teacher.user.country}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <BookOpen className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Courses</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{teacher.user.courses.length}</p>
                                </div>
                            </div>

                            {/* <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <Users className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Students</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{teacher}</p>
                                </div>
                            </div> */}

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#f2a71b] shrink-0">
                                    <Star className="w-5 h-5 fill-[#f2a71b]" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">Experience Years</p>
                                    <div className="flex items-center gap-1 text-[14px] font-bold text-[#1a1a2e]">
                                        {teacher.experienceYears}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="flex flex-col mt-6">
                            <h4 className="text-[13px] font-bold text-primary mb-3">Contact Information</h4>
                            <div className="flex flex-col gap-3.5">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#F4F7FA] flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4 text-[#8b9ab0]" />
                                    </div>
                                    <span className="text-[14px] font-medium text-[#1a1a2e]">{teacher.user.phone}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#F4F7FA] flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4 text-[#8b9ab0]" />
                                    </div>
                                    <span className="text-[14px] font-medium text-[#1a1a2e]">{teacher.user.email}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#F4F7FA] flex items-center justify-center shrink-0">
                                        <Globe className="w-4 h-4 text-[#8b9ab0]" />
                                    </div>
                                    <span className="text-[14px] font-medium text-[#1a1a2e]">{teacher.user.country}</span>
                                </div>
                            </div>
                        </div>

                        {/* Taught Courses */}
                        <div className="flex flex-col mt-6">
                            <h4 className="text-[13px] font-bold text-primary mb-3">Taught Courses</h4>
                            {teacher.user?.courses?.length !== 0 ? (
                                <div className="flex flex-col gap-3.5">
                                    {teacher.user?.courses?.map((course, idx) => (
                                        <div key={idx} className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <BookOpen className="w-4.5 h-4.5 text-[#8b9ab0]" />
                                                <span className="text-[14px] font-medium text-[#1a1a2e]">{course.translations[0]?.title || 'Untitled Course'}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                              ) : (
                                                                <div className="flex flex-col gap-3.5">

                                <h1> No Courses Enrolled </h1>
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
