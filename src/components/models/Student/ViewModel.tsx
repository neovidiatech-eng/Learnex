import { X, MapPin, BookOpen, Activity, Clock, User } from 'lucide-react';
import type { Student } from '../../../types/student';
import { useTranslation } from 'react-i18next';

interface ViewModelProps {
    isOpen: boolean;
    onClose: () => void;
    student: Student | null;
    isLoading: boolean;
}

export default function ViewModel({ isOpen, onClose, student, isLoading }: ViewModelProps) {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language?.startsWith('ar') ? 'ar' : 'en';

    if (!isOpen || !student) return null;

    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-5">
                {t("common.loading", "Loading...")}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-4">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">{t("modals.students.viewTitle", "Student Details")}</h2>
                            <p className="text-[13px] font-medium text-slate-500">{t("modals.students.viewDetailsDesc", "View student information below.")}</p>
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
                    <div className="flex-1 flex flex-col gap-6 overflow-y-auto pe-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">

                        {/* Top Profile Card */}
                        <div className="bg-[#EEF4F9] rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                            <div className="w-16 h-16 rounded-full bg-[#163F5F] flex items-center justify-center text-white text-xl font-bold shrink-0">
                                {getInitials(student.user?.fullName || 'N/A')}
                            </div>
                            <div className="flex flex-col items-center sm:items-start flex-1 text-center sm:text-left rtl:sm:text-right">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">{student.user?.fullName}</h3>
                                <p className="text-sm text-gray-500 mb-3">{student.user?.email}</p>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${student.user?.status?.toUpperCase() === 'ACTIVE' ? 'bg-[#e2f5ed] text-[#1aa06d]' :
                                            student.user?.status?.toUpperCase() === 'INACTIVE' ? 'bg-[#f4f7fa] text-[#8b9ab0]' :
                                                student.user?.status?.toUpperCase() === 'SUSPENDED' || student.user?.status?.toUpperCase() === 'BLOCKED' ? 'bg-[#ffebee] text-[#e53935]' :
                                                    'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {t(`status.${student.user?.status?.toLowerCase()}`, student.user?.status || 'Unknown')}
                                    </span>
                                    <span className="text-sm text-gray-500 font-medium">
                                        {t("common.joined", "Joined")} {student.createdAt ? new Date(student.createdAt).toLocaleDateString() : 'N/A'}
                                    </span>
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
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.users.country", "Country")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{student.user?.country || 'N/A'}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <BookOpen className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.students.coursesEnrolled", "Courses Enrolled")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{student.user?.courseEnrollments?.length || 0}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <Activity className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.students.avgProgress", "Avg. Progress")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">
                                        {student.user?.courseEnrollments?.length ? Math.round(student.user.courseEnrollments.reduce((acc, curr) => acc + (parseFloat(curr.progressPercent) || 0), 0) / student.user.courseEnrollments.length) : 0}%
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.students.memberSince", "Member Since")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{student.createdAt ? new Date(student.createdAt).toLocaleDateString() : 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Overall Progress */}
                        <div className="flex flex-col mt-2 mb-2">
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-[13px] font-bold text-primary">{t("modals.students.overallProgress", "Overall Progress")}</span>
                                <span className="text-[13px] font-medium text-gray-500">
                                    {student.user?.courseEnrollments?.length ? Math.round(student.user.courseEnrollments.reduce((acc, curr) => acc + (parseFloat(curr.progressPercent) || 0), 0) / student.user.courseEnrollments.length) : 0}%
                                </span>
                            </div>
                            <div className="w-full h-2 bg-[#f4f7fa] rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${student.user?.status === 'Inactive' ? 'bg-[#ff4d4f]' :
                                            student.user?.status === 'Pending' ? 'bg-[#e2e8f0]' : 'bg-[#1aa06d]'
                                        }`}
                                    style={{ width: `${student.user?.courseEnrollments?.length ? Math.round(student.user.courseEnrollments.reduce((acc, curr) => acc + (parseFloat(curr.progressPercent) || 0), 0) / student.user.courseEnrollments.length) : 0}%` }}
                                />
                            </div>
                        </div>

                        {/* Enrolled Courses */}
                        <div className="flex flex-col mt-4">
                            <h4 className="text-[13px] font-bold text-primary mb-3">{t("modals.students.enrolledCourses", "Enrolled Courses")}</h4>
                            {student.user?.courseEnrollments?.length !== 0 ? (
                                <div className="flex flex-col gap-3.5">
                                    {student.user?.courseEnrollments?.map((course: any, idx) => {
                                        const matchedTitle =
                                            course.course?.translations?.find((tr: any) => tr.locale === currentLang)?.title ||
                                            course.course?.translations?.[0]?.title ||
                                            'Untitled Course';
                                        const enrollStatus = course.status;
                                        const paidAmount = course.paidAmount;
                                        return (
                                            <div key={idx} className="flex items-center justify-between gap-3 bg-slate-50/70 rounded-xl p-2.5 border border-slate-100">
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <BookOpen className="w-4.5 h-4.5 text-[#8b9ab0] shrink-0" />
                                                    <div className="flex flex-col min-w-0">
                                                        <span className="text-[14px] font-medium text-[#1a1a2e] truncate">{matchedTitle}</span>
                                                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                                                            {enrollStatus && (
                                                                <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-700">
                                                                    {enrollStatus}
                                                                </span>
                                                            )}
                                                            {paidAmount !== undefined && paidAmount !== null && (
                                                                <span className="font-semibold text-emerald-700">
                                                                    {paidAmount}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <span className="text-[13px] font-medium text-gray-500 shrink-0">{course.progressPercent}%</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="flex flex-col gap-3.5">
                                    <p className="text-sm text-slate-500 font-medium">{t("modals.teachers.noCoursesEnrolled", "No Courses Enrolled")}</p>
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
                            {t("common.close", "Close")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}