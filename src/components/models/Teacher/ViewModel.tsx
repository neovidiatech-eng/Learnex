import { useState } from 'react';
import { X, MapPin, BookOpen, Star, Phone, Globe, Mail, User, FileText, Maximize2, ExternalLink } from 'lucide-react';
import type { Teacher } from '../../../types/teacher';
import { useTranslation } from 'react-i18next';
import { baseURL } from '../../../const';

interface ViewModelProps {
    isOpen: boolean;
    onClose: () => void;
    teacher: Teacher | null;
    isLoading: boolean;
}

export default function ViewModel({ isOpen, onClose, teacher, isLoading }: ViewModelProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language?.startsWith("ar");
    const [isCvZoomed, setIsCvZoomed] = useState(false);

    if (!isOpen || !teacher)
        return null;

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

    const cleanBase = baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
    const rawCv = teacher?.cvUrl?.trim() || "";
    const cvUrl = rawCv
        ? (rawCv.startsWith("http://") || rawCv.startsWith("https://")
            ? rawCv
            : `${cleanBase}/${rawCv.startsWith("uploads/") ? rawCv : `uploads/teachers/cv/${rawCv.replace(/^\/+/, "")}`}`)
        : null;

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
                            <h2 className="text-[16px] font-bold text-slate-900">{t("modals.teachers.viewTitle", "Teacher Details")}</h2>
                            <p className="text-[13px] font-medium text-slate-500">{t("modals.teachers.viewDetailsDesc", "View teacher information below.")}</p>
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
                            <div className="flex flex-col items-center sm:items-start flex-1 text-center sm:text-left rtl:sm:text-right">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">{teacher.user.fullName}</h3>
                                <p className="text-sm text-gray-500 mb-3">{teacher.user.email}</p>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${teacher.user.status === 'Active' ? 'bg-[#e2f5ed] text-[#1aa06d]' :
                                            teacher.user.status === 'Inactive' ? 'bg-[#f4f7fa] text-[#8b9ab0]' :
                                                'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {t(`status.${teacher.user.status?.toLowerCase()}`, teacher.user.status)}
                                    </span>
                                    {teacher.profileReviewStatus && (
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                            teacher.profileReviewStatus === 'APPROVED'
                                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                                : teacher.profileReviewStatus === 'REJECTED'
                                                ? 'bg-red-50 text-red-700 border border-red-200'
                                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                                        }`}>
                                            {teacher.profileReviewStatus}
                                        </span>
                                    )}
                                    <span className="text-sm text-gray-500 font-medium">
                                        {t("common.joined", "Joined")} {formatDate(teacher.createdAt)}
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
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.teachers.country", "Country")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{teacher.user.country}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                    <BookOpen className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.teachers.courses", "Courses")}</p>
                                    <p className="text-[14px] font-bold text-[#1a1a2e]">{teacher.courses?.length ?? 0}</p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#f2a71b] shrink-0">
                                    <Star className="w-5 h-5 fill-[#f2a71b]" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.teachers.experienceYears", "Experience Years")}</p>
                                    <div className="flex items-center gap-1 text-[14px] font-bold text-[#1a1a2e]">
                                        {teacher.experienceYears} {t("common.years", "Years")}
                                    </div>
                                </div>
                            </div>

                            {/* CV Card (next to Experience Years in stats grid) */}
                            <div
                                onClick={() => cvUrl && setIsCvZoomed(true)}
                                className={`bg-white border border-gray-100 rounded-2xl p-4 flex items-center justify-between gap-3 shadow-sm transition-all ${
                                    cvUrl ? "hover:border-primary/40 hover:shadow-md cursor-pointer group" : ""
                                }`}
                            >
                                <div className="flex items-center gap-3.5 min-w-0">
                                    {cvUrl ? (
                                        <div className="relative w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center shadow-xs">
                                            <img
                                                src={cvUrl}
                                                alt={`${teacher.user.fullName} CV`}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                                            />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Maximize2 className="w-4 h-4 text-white" />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#8b9ab0] shrink-0">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                    )}

                                    <div className="min-w-0">
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.teachers.CV", "CV")}</p>
                                        {cvUrl ? (
                                            <div className="flex items-center gap-1.5 text-[13px] font-bold text-primary group-hover:underline">
                                                <span>{t("modals.teachers.viewCV", "View CV")}</span>
                                                <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                                            </div>
                                        ) : (
                                            <p className="text-[13px] font-medium text-slate-400">{t("modals.teachers.noCv", "None")}</p>
                                        )}
                                    </div>
                                </div>

                                {cvUrl && (
                                    <a
                                        href={cvUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="p-2 text-[#8b9ab0] hover:text-primary hover:bg-[#F4F7FA] rounded-xl transition-colors shrink-0"
                                        title={t("common.openInNewTab", "Open in new tab")}
                                    >
                                        <ExternalLink className="w-4 h-4 rtl:rotate-180" />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="flex flex-col mt-6">
                            <h4 className="text-[13px] font-bold text-primary mb-3">{t("modals.teachers.contactInfo", "Contact Information")}</h4>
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
                                    <span className="text-[14px] font-medium text-[#1a1a2e]">{teacher.linkedinUrl}</span>
                                </div>
                            </div>
                        </div>

                        {/* Profile Review / Pending Changes */}
                        {(() => {
                            const pendingPairs = [
                                { key: 'fullName', label: isRtl ? 'الاسم الكامل' : 'Full Name', current: teacher.user.fullName, pending: teacher.pendingFullName },
                                { key: 'subject', label: isRtl ? 'التخصص' : 'Subject', current: teacher.subject, pending: teacher.pendingSubject },
                                { key: 'headline', label: isRtl ? 'العنوان التعريفي' : 'Headline', current: teacher.headline, pending: teacher.pendingHeadline },
                                { key: 'experienceYears', label: isRtl ? 'سنوات الخبرة' : 'Experience Years', current: teacher.experienceYears, pending: teacher.pendingExperienceYears },
                                { key: 'sessionPrice50Min', label: isRtl ? 'سعر الجلسة (50 دقيقة)' : 'Session Price (50m)', current: teacher.sessionPrice50Min != null ? `${teacher.sessionPrice50Min} ${teacher.currency || 'EGP'}` : null, pending: teacher.pendingSessionPrice50Min != null ? `${teacher.pendingSessionPrice50Min} ${teacher.currency || 'EGP'}` : null },
                                { key: 'bio', label: isRtl ? 'النبذة التعريفية' : 'Bio', current: teacher.bio, pending: teacher.pendingBio },
                                { key: 'profilePhoto', label: isRtl ? 'صورة البروفايل' : 'Profile Photo', current: teacher.user.profilePhoto, pending: teacher.pendingProfilePhoto, type: 'image' },
                                { key: 'coverPhoto', label: isRtl ? 'صورة الغلاف' : 'Cover Photo', current: teacher.coverPhoto, pending: teacher.pendingCoverPhoto, type: 'image' },
                                { key: 'cvUrl', label: isRtl ? 'السيرة الذاتية' : 'CV', current: teacher.cvUrl, pending: teacher.pendingCvUrl, type: 'cv' },
                                { key: 'introVideoUrl', label: isRtl ? 'الفيديو التعريفي' : 'Intro Video', current: teacher.introVideoUrl, pending: teacher.pendingIntroVideoUrl, type: 'video' },
                            ].filter(p => p.pending !== null && p.pending !== undefined && p.pending !== '');

                            const resolveMedia = (val: any) => {
                                if (!val) return null;
                                const s = String(val).trim();
                                if (s.startsWith('http://') || s.startsWith('https://')) return s;
                                return `${cleanBase}/${s.replace(/^\/+/, '')}`;
                            };

                            return (
                                <div className="flex flex-col mt-6 bg-slate-50 border border-slate-200/80 rounded-2xl p-4 gap-3">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-[13px] font-bold text-primary">
                                            {isRtl ? "مراجعة تعديلات الملف الشخصي" : "Profile Review Changes"}
                                        </h4>
                                        {teacher.profileReviewStatus && (
                                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                                                {teacher.profileReviewStatus}
                                            </span>
                                        )}
                                    </div>
                                    {teacher.profileRejectionReason && (
                                        <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700">
                                            <span className="font-bold">{isRtl ? "سبب الرفض: " : "Rejection Reason: "}</span>
                                            {teacher.profileRejectionReason}
                                        </div>
                                    )}
                                    {pendingPairs.length === 0 ? (
                                        <p className="text-xs text-slate-500 font-medium">
                                            {isRtl ? "مفيش تعديل مستني" : "No pending changes"}
                                        </p>
                                    ) : (
                                        <div className="flex flex-col gap-2.5">
                                            {pendingPairs.map((item) => (
                                                <div key={item.key} className="bg-white border border-slate-200/80 rounded-xl p-3 text-xs flex flex-col gap-1.5">
                                                    <span className="font-bold text-slate-600">{item.label}</span>
                                                    <div className="text-slate-500">
                                                        <span className="text-[11px] text-slate-400">{isRtl ? "الحالي: " : "Current: "}</span>
                                                        {item.type === 'image' && resolveMedia(item.current) ? (
                                                            <img src={resolveMedia(item.current)!} alt={item.label} className="w-16 h-16 rounded-lg object-cover mt-1 border" />
                                                        ) : item.type === 'cv' && resolveMedia(item.current) ? (
                                                            <a href={resolveMedia(item.current)!} target="_blank" rel="noopener noreferrer" className="text-primary underline">{isRtl ? "عرض" : "View"}</a>
                                                        ) : item.type === 'video' && resolveMedia(item.current) ? (
                                                            <video src={resolveMedia(item.current)!} controls className="w-full max-h-40 rounded-lg mt-1 bg-black" />
                                                        ) : (
                                                            <span>{item.current ?? '—'}</span>
                                                        )}
                                                    </div>
                                                    <div className="text-[#1a1a2e] pt-1 border-t border-slate-100">
                                                        <span className="text-[11px] text-amber-600 font-semibold">{isRtl ? "المعلّق: " : "Pending: "}</span>
                                                        {item.type === 'image' && resolveMedia(item.pending) ? (
                                                            <img src={resolveMedia(item.pending)!} alt={item.label} className="w-16 h-16 rounded-lg object-cover mt-1 border" />
                                                        ) : item.type === 'cv' && resolveMedia(item.pending) ? (
                                                            <a href={resolveMedia(item.pending)!} target="_blank" rel="noopener noreferrer" className="text-primary underline">{isRtl ? "عرض" : "View"}</a>
                                                        ) : item.type === 'video' && resolveMedia(item.pending) ? (
                                                            <video src={resolveMedia(item.pending)!} controls className="w-full max-h-40 rounded-lg mt-1 bg-black" />
                                                        ) : (
                                                            <span className="font-semibold">{String(item.pending)}</span>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })()}

                        {/* Taught Courses */}
                        <div className="flex flex-col mt-6">
                            <h4 className="text-[13px] font-bold text-primary mb-3">{t("modals.teachers.taughtCourses", "Taught Courses")}</h4>
                            {teacher.courses?.length !== 0 ? (
                                <div className="flex flex-col gap-3.5">
                                    {teacher.courses?.map((course, idx) => (
                                        <div key={idx} className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-3 min-w-0">
                                                <BookOpen className="w-4.5 h-4.5 text-[#8b9ab0] shrink-0" />
                                                <span className="text-[14px] font-medium text-[#1a1a2e] truncate">{course.name || 'Untitled Course'}</span>
                                            </div>
                                            {course.status && (
                                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 shrink-0">
                                                    {course.status}
                                                </span>
                                            )}
                                        </div>
                                    ))}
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

            {/* CV Lightbox Zoom Modal */}
            {isCvZoomed && cvUrl && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-in fade-in duration-200"
                    onClick={() => setIsCvZoomed(false)}
                >
                    <div
                        className="relative max-w-4xl max-h-[92vh] w-full flex flex-col items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Top bar */}
                        <div className="w-full flex items-center justify-between pb-3 text-white">
                            <div className="flex items-center gap-2 truncate">
                                <FileText className="w-4 h-4 text-primary" />
                                <span className="text-sm font-semibold truncate">
                                    {teacher.user.fullName} — {t("modals.teachers.CV", "CV")}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <a
                                    href={cvUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 text-xs font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors flex items-center gap-1.5"
                                >
                                    <ExternalLink className="w-3.5 h-3.5 rtl:rotate-180" />
                                    <span>{t("common.openOriginal", "Open Original")}</span>
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setIsCvZoomed(false)}
                                    className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                    aria-label="Close enlarged view"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Image Preview Container */}
                        <div className="relative bg-slate-900/60 rounded-2xl p-2 border border-white/10 shadow-2xl flex items-center justify-center max-h-[82vh] w-full overflow-hidden">
                            <img
                                src={cvUrl}
                                alt={`${teacher.user.fullName} CV`}
                                className="max-h-[80vh] w-auto max-w-full object-contain rounded-xl select-none"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
