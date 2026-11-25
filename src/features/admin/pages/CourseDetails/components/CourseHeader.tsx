import { useState } from "react";
import { BookOpen, Clock, Edit2, Users, Award, ChevronLeft, ChevronRight, Play, Image as ImageIcon, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Course, TeacherCourse } from "../../../../../types/course";
import { useTranslation } from "react-i18next";

interface CourseHeaderProps {
    course: Course | TeacherCourse;
    isTeacher?: boolean;
}

export default function CourseHeader({ course, isTeacher = false }: CourseHeaderProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === "rtl" || i18n.language?.startsWith("ar");
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);
    const teacherCourse = isTeacher ? (course as TeacherCourse) : null;
    const adminCourse = !isTeacher ? (course as Course) : null;
    const isTeacherCourse = isTeacher || (course as any).type?.toLowerCase() === "teacher" || (course as any).type?.toLowerCase() === "teacher_course";

    // Basic Info with Locale resolution
    const currentLang = i18n.language?.startsWith("ar") ? "ar" : (i18n.language?.startsWith("fr") ? "fr" : "en");
    const matchingTrans =
        adminCourse?.translations?.find((t) => t.locale === currentLang) ||
        adminCourse?.translations?.find((t) => t.title) ||
        adminCourse?.translations?.[0];

    const title = isTeacher
        ? (teacherCourse?.name || "Untitled Course")
        : (matchingTrans?.title || "Course Details");

    const description = isTeacher
        ? (teacherCourse?.description || "No description available.")
        : (matchingTrans?.description || "No description available.");

    const matchingCatTrans =
        adminCourse?.category?.translations?.find((t) => t.locale === currentLang) ||
        adminCourse?.category?.translations?.[0];

    const categoryName = isTeacher
        ? (teacherCourse?.teacher?.subject || t("courseDetails.teacherCourse"))
        : (matchingCatTrans?.name || adminCourse?.category?.slug || "General");

    // Status Badge
    const status = ((isTeacher ? teacherCourse?.status : adminCourse?.status) || "").toUpperCase();
    const getStatusBadge = () => {
        if (isTeacher) {
            switch (status) {
                case "APPROVED":
                    return { label: t("courseDetails.approved"), className: "bg-[#e2f5ed] text-[#1aa06d] border-[#1aa06d]/20" };
                case "PENDING":
                    return { label: t("courseDetails.pending"), className: "bg-[#fef9c3] text-[#a16207] border-amber-200/60" };
                case "REJECTED":
                    return { label: t("courseDetails.rejected"), className: "bg-[#fee2e2] text-[#dc2626] border-red-200/60" };
                default:
                    return { label: teacherCourse?.status || "", className: "bg-[#f4f7fa] text-[#8b9ab0] border-[#163f5f]/5" };
            }
        }
        const isPublished = status === "PUBLISHED";
        return {
            label: isPublished ? t("courseDetails.published") : t("courseDetails.draft"),
            className: isPublished
                ? "bg-[#e2f5ed] text-[#1aa06d] border-[#1aa06d]/20"
                : "bg-[#f4f7fa] text-[#8b9ab0] border-[#163f5f]/5",
        };
    };
    const statusBadge = getStatusBadge();

    // Instructor and Metrics
    const instructorName = isTeacher
        ? (teacherCourse?.teacher?.user?.fullName || t("courseDetails.instructor"))
        : (adminCourse?.instructor?.fullName || t("courseDetails.instructor"));

    const studentsCount = isTeacher
        ? (teacherCourse?.stats?.totalStudents ?? teacherCourse?.teacher?.totalStudentsCount ?? 0)
        : (adminCourse?.totalStudentsCount ?? adminCourse?._count?.enrollments ?? 0);

    const lessonsCount = isTeacher
        ? (teacherCourse?.stats?.totalLessons ?? teacherCourse?.sections?.reduce((acc, s) => acc + (s.items?.length || 0), 0) ?? 0)
        : (adminCourse?.totalLessonsCount ?? adminCourse?._count?.sections ?? 0);

    const durationHours = isTeacher
        ? (teacherCourse?.totalHours ?? 0)
        : (adminCourse?.durationHours ?? 0);

    const avgRating = isTeacher
        ? Number(teacherCourse?.stats?.avgRating ?? teacherCourse?.avgRating ?? teacherCourse?.teacher?.avgRating ?? 4.7).toFixed(1)
        : Number(adminCourse?.avgRating ?? 4.5).toFixed(1);

    const hasCertificate = isTeacher ? true : !!adminCourse?.hasCertificate;

    // Media Slides
    const rawThumbnail = isTeacher ? teacherCourse?.wallPaper : adminCourse?.thumbnail;
    const cleanPath = rawThumbnail?.replace(/^https?:\/\/learnx\.agro-plus\.net/, "").replace(/^\/+/, "");
    const imagePrefix = isTeacher ? "uploads/teacherCourse/" : "uploads/courses/";
    const thumbnail = cleanPath
        ? (cleanPath.startsWith("http")
            ? cleanPath
            : `/${cleanPath.startsWith("uploads/") ? cleanPath : `${imagePrefix}${cleanPath}`}`)
        : "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";

    const sampleVideoFromSection = isTeacher
        ? teacherCourse?.sections?.flatMap((s) => s.items || []).find((i) => i.materialType === "VIDEO" && i.materialLink)?.materialLink
        : null;
    const rawVideo = isTeacher
        ? (teacherCourse?.teacher?.introVideoUrl || sampleVideoFromSection)
        : adminCourse?.previewVideoUrl;

    const cleanVideoPath = rawVideo?.replace(/^https?:\/\/learnx\.agro-plus\.net/, "").replace(/^\/+/, "");
    const videoUrl = cleanVideoPath
        ? (cleanVideoPath.startsWith("http")
            ? cleanVideoPath
            : `/${cleanVideoPath.startsWith("uploads/") ? cleanVideoPath : `${imagePrefix}${cleanVideoPath}`}`)
        : null;

    const slides: Array<{ type: "image" | "video"; url: string; label: string }> = [
        { type: "image", url: thumbnail, label: isRtl ? "صورة الدورة" : "Course Image" },
        ...(videoUrl ? [{ type: "video" as const, url: videoUrl, label: isRtl ? "فيديو تعريفي" : "Video" }] : []),
    ];

    return (
        <div className="bg-white rounded-2xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] overflow-hidden">
            {/* Carousel */}
            <div className="w-full h-72 md:h-80 bg-[#0f172a] relative overflow-hidden group select-none">
                {slides[currentSlide]?.type === "image" ? (
                    <div className="w-full h-full relative">
                        <img
                            src={slides[currentSlide].url}
                            alt={title}
                            onError={(e) => {
                                e.currentTarget.src =
                                    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                            }}
                            className="w-full h-full object-cover"
                        />
                    </div>
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-black">
                        <video
                            src={slides[currentSlide].url}
                            controls
                            className="w-full h-full object-contain"
                        />
                    </div>
                )}

                {/* Navigation Arrows */}
                {slides.length > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                            className="absolute inset-s-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 cursor-pointer shadow-md z-10"
                            aria-label="Previous slide"
                        >
                            <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
                            className="absolute inset-e-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 cursor-pointer shadow-md z-10"
                            aria-label="Next slide"
                        >
                            <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                        </button>
                    </>
                )}

                {/* Indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full z-10">
                    {slides.map((s, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setCurrentSlide(idx)}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                currentSlide === idx
                                    ? "bg-white text-primary font-semibold shadow-sm"
                                    : "text-white/80 hover:text-white hover:bg-white/20"
                            }`}
                        >
                            {s.type === "image" ? (
                                <>
                                    <ImageIcon className="w-3.5 h-3.5" />
                                    <span>{s.label}</span>
                                </>
                            ) : (
                                <>
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                    <span>{s.label}</span>
                                </>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Header Badges & Actions */}
            <div className="flex items-center justify-between mb-4 mx-5 mt-5 flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#f4f7fa] text-[#4a6680] text-[12px] font-semibold rounded-full border border-primary/5">
                    {categoryName}
                </span>
                <div className="flex items-center gap-3">
                    {hasCertificate && (
                        <span className="px-3 py-1 text-[12px] font-semibold rounded-full border bg-amber-50 text-amber-700 border-amber-200/60 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-amber-600" />
                            {t("courseDetails.hasCertificate")}
                        </span>
                    )}
                    <span className={`px-3 py-1 text-[12px] font-semibold rounded-full border ${statusBadge.className}`}>
                        {statusBadge.label}
                    </span>
                    {!isTeacher && (
                        <button
                            type="button"
                            onClick={() => navigate(`/courses/edit/${course.id}`)}
                            className="p-1.5 text-[#8b9ab0] hover:text-primary transition-colors rounded-md hover:bg-[#f4f7fa] cursor-pointer"
                            title={t("courseDetails.editCourse")}
                        >
                            <Edit2 className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Title & Description */}
            <h1 className="text-[24px] font-bold text-primary mb-3 mx-5">{title}</h1>
            <p className="text-[#4a6680] text-[14px] leading-relaxed mb-6 px-5">
                {description}
            </p>

            {/* Bottom Meta Bar */}
            <div className="flex items-center gap-6 flex-wrap border-t border-primary/5 py-5 mx-5">
                {isTeacherCourse && (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                            {instructorName.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="text-[14px] font-semibold text-[#1a1a2e]">{instructorName}</span>
                    </div>
                )}
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <Users className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{studentsCount.toLocaleString()} {t("courseDetails.tabStudents")}</span>
                </div>
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{t("courseDetails.lessonsCount", { count: lessonsCount })}</span>
                </div>
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <Clock className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{t("courseDetails.hours", { count: durationHours })}</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-500 font-bold text-[13px]">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-[#1a1a2e] font-semibold">{avgRating}</span>
                </div>
            </div>
        </div>
    );
}
