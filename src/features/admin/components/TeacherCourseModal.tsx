import { useState } from "react";
import {
  X,
  BookOpen,
  Clock,
  User,
  Star,
  FileText,
  Video,
  HelpCircle,
  AlertCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import type { TeacherCourse } from "../../../types/course";
import { useTranslation } from "react-i18next";

interface TeacherCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: TeacherCourse | null;
}

export default function TeacherCourseModal({
  isOpen,
  onClose,
  course,
}: TeacherCourseModalProps) {
  const { t } = useTranslation();
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  if (!isOpen || !course) return null;

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: prev[sectionId] !== undefined ? !prev[sectionId] : false, // defaults open
    }));
  };

  const isSectionExpanded = (sectionId: string) => {
    return expandedSections[sectionId] !== false; // default expanded
  };

  const rawImage = course.wallPaper?.replace(/^https?:\/\/learnx\.agro-plus\.net/, "").replace(/^\/+/, "");
  const image = rawImage
    ? rawImage.startsWith("http")
      ? rawImage
      : `/${rawImage.startsWith("uploads/") ? rawImage : `uploads/teacherCourse/${rawImage}`}`
    : "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600";

  const status = (course.status || "").toUpperCase();
  const getStatusBadge = () => {
    switch (status) {
      case "APPROVED":
        return { label: t("common.approved", "Approved"), className: "bg-[#e2f5ed] text-[#1aa06d]" };
      case "PENDING":
        return { label: t("common.pending", "Pending"), className: "bg-[#fef9c3] text-[#a16207]" };
      case "REJECTED":
        return { label: t("common.rejected", "Rejected"), className: "bg-[#fee2e2] text-[#dc2626]" };
      default:
        return { label: course.status || t("common.unknown", "Unknown"), className: "bg-[#f4f7fa] text-[#8b9ab0]" };
    }
  };
  const statusBadge = getStatusBadge();

  const totalLessons = course.sections?.reduce(
    (acc, section) => acc + (section.items?.length || 0),
    0
  ) ?? 0;

  const totalQuizzes = course.sections?.filter((s) => s.quiz !== null).length ?? 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="relative h-44 w-full bg-slate-900 overflow-hidden shrink-0">
          <img
            src={image}
            alt={course.name}
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600";
            }}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />

          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full transition-colors cursor-pointer"
            aria-label={t("common.close", "Close")}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 bg-white/20 backdrop-blur-md rounded-md text-white text-[11px] font-semibold">
                {course.teacher?.subject || t("courses.teacherCourse", "Teacher Course")}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${statusBadge.className}`}
              >
                {statusBadge.label}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white leading-snug line-clamp-2">
              {course.name}
            </h2>
          </div>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="overflow-y-auto p-6 flex flex-col gap-6">
          {/* Rejection Alert if rejected */}
          {status === "REJECTED" && course.rejectionReason && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-red-800">{t("courseDetails.rejectionReason", "Rejection Reason")}</h4>
                <p className="text-xs text-red-600 mt-1">{course.rejectionReason}</p>
              </div>
            </div>
          )}

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#f4f7fa] rounded-xl p-3 flex flex-col">
              <span className="text-[11px] text-[#8b9ab0] font-medium">{t("common.price", "Price")}</span>
              <span className="text-base font-bold text-[#163f5f] mt-1">${course.price}</span>
            </div>
            <div className="bg-[#f4f7fa] rounded-xl p-3 flex flex-col">
              <span className="text-[11px] text-[#8b9ab0] font-medium flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#8b9ab0]" />
                {t("courseDetails.totalDuration", "Total Duration")}
              </span>
              <span className="text-base font-bold text-[#163f5f] mt-1">
                {course.totalHours} {t("courseDetails.hours", "Hours")}
              </span>
            </div>
            <div className="bg-[#f4f7fa] rounded-xl p-3 flex flex-col">
              <span className="text-[11px] text-[#8b9ab0] font-medium">{t("courseDetails.sections", "Sections")}</span>
              <span className="text-base font-bold text-[#163f5f] mt-1">
                {course.sections?.length || 0} {t("courseDetails.sections", "Sections")}
              </span>
            </div>
            <div className="bg-[#f4f7fa] rounded-xl p-3 flex flex-col">
              <span className="text-[11px] text-[#8b9ab0] font-medium">{t("courseDetails.lessonsAndQuizzes", "Lessons & Quizzes")}</span>
              <span className="text-base font-bold text-[#163f5f] mt-1">
                {totalLessons} {t("courseDetails.lessons", "lessons")} / {totalQuizzes} {t("courseDetails.quizzes", "quizzes")}
              </span>
            </div>
          </div>

          {/* Description */}
          {course.description && (
            <div>
              <h3 className="text-sm font-bold text-[#163f5f] mb-2">{t("courseDetails.description", "Description")}</h3>
              <p className="text-[13px] text-gray-600 leading-relaxed whitespace-pre-line bg-gray-50/70 p-4 rounded-xl border border-gray-100">
                {course.description}
              </p>
            </div>
          )}

          {/* Teacher Info Card */}
          <div className="bg-[#f8fafc] border border-gray-200/70 rounded-xl p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8b9ab0] mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-primary" />
              {t("courseDetails.instructorDetails", "Instructor Details")}
            </h3>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-base shrink-0">
                  {course.teacher?.user?.fullName ? (
                    course.teacher.user.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#163f5f]">
                    {course.teacher?.user?.fullName || t("courses.instructor", "Instructor")}
                  </h4>
                  <p className="text-xs text-[#8b9ab0]">
                    {course.teacher?.headline || course.teacher?.subject || t("teachers.teacher", "Teacher")}
                  </p>
                </div>
              </div>

              {course.teacher?.avgRating && (
                <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-gray-100 self-start sm:self-auto">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-bold text-gray-800">
                    {course.teacher.avgRating}
                  </span>
                  <span className="text-[11px] text-[#8b9ab0]">
                    ({course.teacher.reviewsCount || 0} {t("reviews.title", "reviews")})
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 pt-3 border-t border-gray-200/50 text-xs text-gray-600">
              {course.teacher?.user?.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#8b9ab0]" />
                  <span>{course.teacher.user.email}</span>
                </div>
              )}
              {course.teacher?.user?.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#8b9ab0]" />
                  <span>{course.teacher.user.phone}</span>
                </div>
              )}
              {course.teacher?.experienceYears !== undefined && (
                <div className="flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-[#8b9ab0]" />
                  <span>{course.teacher.experienceYears} {t("teachers.yearsOfExperience", "Years of experience")}</span>
                </div>
              )}
            </div>

            {course.teacher?.bio && (
              <p className="text-xs text-gray-500 mt-2 italic bg-white/60 p-2.5 rounded-lg">
                &ldquo;{course.teacher.bio}&rdquo;
              </p>
            )}
          </div>

          {/* Curriculum / Sections */}
          <div>
            <h3 className="text-sm font-bold text-[#163f5f] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              {t("courseDetails.curriculum", "Curriculum")} ({course.sections?.length || 0} {t("courseDetails.sections", "Sections")})
            </h3>

            {(!course.sections || course.sections.length === 0) ? (
              <div className="text-center py-8 text-[#8b9ab0] text-xs bg-gray-50 rounded-xl">
                {t("courseDetails.noSections", "No sections or lessons available for this course yet.")}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {course.sections.map((section, idx) => {
                  const expanded = isSectionExpanded(section.id);
                  const itemCount = section.items?.length || 0;

                  return (
                    <div
                      key={section.id || idx}
                      className="border border-gray-200/80 rounded-xl overflow-hidden bg-white shadow-xs"
                    >
                      {/* Section Header */}
                      <button
                        type="button"
                        onClick={() => toggleSection(section.id)}
                        className="w-full p-3.5 bg-gray-50/80 hover:bg-gray-100/70 flex items-center justify-between transition-colors text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-md bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                            {section.order || idx + 1}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#163f5f]">
                            {section.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] text-[#8b9ab0] font-medium">
                            {itemCount} {t("courseDetails.lessons", "lessons")} {section.quiz ? `+ 1 ${t("courseDetails.quiz", "quiz")}` : ""}
                          </span>
                          {expanded ? (
                            <ChevronUp className="w-4 h-4 text-[#8b9ab0]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#8b9ab0]" />
                          )}
                        </div>
                      </button>

                      {/* Section Items */}
                      {expanded && (
                        <div className="p-3 divide-y divide-gray-100 flex flex-col gap-2">
                          {section.items && section.items.length > 0 ? (
                            section.items.map((item, itemIdx) => {
                              const isVideo =
                                (item.materialType || "").toUpperCase() === "VIDEO";
                              return (
                                <div
                                  key={item.id || itemIdx}
                                  className="pt-2 first:pt-0 flex items-start justify-between gap-3"
                                >
                                  <div className="flex items-start gap-2.5 flex-1 min-w-0">
                                    <div
                                      className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${isVideo
                                          ? "bg-blue-50 text-blue-600"
                                          : "bg-amber-50 text-amber-600"
                                        }`}
                                    >
                                      {isVideo ? (
                                        <Video className="w-4 h-4" />
                                      ) : (
                                        <FileText className="w-4 h-4" />
                                      )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="text-xs font-bold text-gray-800 truncate">
                                        {item.title}
                                      </p>
                                      {item.description && (
                                        <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                                          {item.description}
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  {item.materialLink && (
                                    <a
                                      href={item.materialLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline shrink-0 bg-primary/5 hover:bg-primary/10 px-2 py-1 rounded-md transition-colors"
                                    >
                                      <span>{t("common.view", "View")}</span>
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                </div>
                              );
                            })
                          ) : (
                            <p className="text-[11px] text-[#8b9ab0] py-1 italic">
                              {t("courseDetails.noMaterials", "No materials in this section.")}
                            </p>
                          )}

                          {/* Section Quiz */}
                          {section.quiz && (
                            <div className="pt-2.5 mt-1 bg-purple-50/60 p-3 rounded-lg border border-purple-100 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <HelpCircle className="w-4 h-4 text-purple-600" />
                                <div>
                                  <span className="text-xs font-bold text-purple-900 block">
                                    {section.quiz.title}
                                  </span>
                                  {section.quiz.description && (
                                    <span className="text-[11px] text-purple-700 block mt-0.5">
                                      {section.quiz.description}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-3 text-[11px] text-purple-800 font-medium shrink-0">
                                {section.quiz.duration && (
                                  <span>{section.quiz.duration} {t("courseDetails.mins", "mins")}</span>
                                )}
                                {section.quiz.passingScore && (
                                  <span>{t("courseDetails.pass", "Pass")}: {section.quiz.passingScore}%</span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 flex justify-end shrink-0 bg-gray-50/50">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            {t("common.close", "Close")}
          </button>
        </div>
      </div>
    </div>
  );
}
