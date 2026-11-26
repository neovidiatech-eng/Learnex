import { BookOpen, Clock, Eye, Star, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { TeacherCourse } from "../../../types/course";

interface TeacherCourseCardProps {
  course: TeacherCourse;
  onViewDetails?: (course: TeacherCourse) => void;
}

export default function TeacherCourseCard({ course, onViewDetails }: TeacherCourseCardProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const title = course.name || t('courses.untitledCourse', 'Untitled Course');
  const teacherName = course.teacher?.user?.fullName || t('courses.instructorDefault', 'Instructor');
  const subject = course.teacher?.subject || t('courses.teacherCourseDefault', 'Teacher Course');

  const getImageUrl = (wallpaper?: string | null) => {
    if (!wallpaper || typeof wallpaper !== "string" || !wallpaper.trim()) {
      return "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600";
    }

    let clean = wallpaper.replace(/^https?:\/\/learnx\.agro-plus\.net/, "").trim();

    if (clean.startsWith("http://") || clean.startsWith("https://")) {
      return clean;
    }

    // Strip leading slashes and any container/docker "app/" prefix
    clean = clean.replace(/^\/+/, "").replace(/^app\/+/, "");

    if (clean.startsWith("uploads/")) {
      return `/${clean}`;
    }

    if (clean.startsWith("teacherCourse/")) {
      return `/uploads/${clean}`;
    }

    return `/uploads/teacherCourse/${clean}`;
  };

  const image = getImageUrl(course.wallPaper);

  const price = course.price || "0";
  const status = (course.status || "").toUpperCase();

  const getStatusBadge = () => {
    switch (status) {
      case "APPROVED":
        return {
          label: t('courses.approved', 'Approved'),
          className: "bg-[#e2f5ed] text-[#1aa06d]",
        };
      case "PENDING":
        return {
          label: t('courses.pending', 'Pending'),
          className: "bg-[#fef9c3] text-[#a16207]",
        };
      case "REJECTED":
        return {
          label: t('courses.rejected', 'Rejected'),
          className: "bg-[#fee2e2] text-[#dc2626]",
        };
      default:
        return {
          label: course.status || t('courses.unknownStatus', 'Unknown'),
          className: "bg-[#f4f7fa] text-[#8b9ab0]",
        };
    }
  };

  const statusBadge = getStatusBadge();

  // Calculate total lessons across all sections
  const totalLessons = course.sections?.reduce(
    (acc, section) => acc + (section.items?.length || 0),
    0
  ) ?? 0;

  return (
    <div className="flex flex-col bg-white rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] transition-all hover:shadow-[0_8px_30px_rgba(22,63,95,0.08)] group overflow-hidden">
      {/* Image Container */}
      <div className="relative h-40 w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={title}
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600";
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Subject Badge */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-md text-white text-[11px] font-semibold tracking-wide">
          {subject}
        </div>

        {/* Status Badge */}
        <div
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide ${statusBadge.className}`}
        >
          {statusBadge.label}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-sm text-[#163f5f] leading-tight mb-1 line-clamp-2" title={title}>
          {title}
        </h3>

        <div className="flex items-center justify-between text-[#8b9ab0] mb-4">
          <div className="flex items-center gap-2 truncate">
            <User className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[12px] font-medium truncate">{teacherName}</span>
          </div>
          {course.teacher?.avgRating && (
            <div className="flex items-center gap-1 text-amber-500 shrink-0">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-[11px] font-bold text-gray-700">
                {course.teacher.avgRating}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-4 text-[#8b9ab0]">
            <div className="flex items-center gap-1.5" title={t('courses.durationHours', 'Total hours')}>
              <Clock className="w-3.5 h-3.5" />
              <span className="text-[10px] font-medium">{course.totalHours} {t('courses.hours', 'hrs')}</span>
            </div>
            <div className="flex items-center gap-1.5" title={t('courses.totalLessons', 'Total lessons')}>
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[10px] font-medium">{totalLessons} {t('courses.lessons', 'lessons')}</span>
            </div>
          </div>
          <span className="text-[13px] font-bold text-[#1a73e8]">${price}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-3.5 border-t border-[#163f5f]/5 flex items-center justify-between bg-[#f4f7fa]/30">
        <button
          type="button"
          onClick={() => {
            if (onViewDetails) {
              onViewDetails(course);
            }
            navigate(`/courses/${course.id}`);
          }}
          className="flex items-center m-auto gap-2 bg-gray-100 px-18 py-1 rounded-full text-[#4a6680] hover:text-[#163f5f] text-[13px] font-semibold transition-colors cursor-pointer hover:bg-gray-200"
        >
          <Eye className="w-4 h-4" />
          {t('courses.details', 'Details')}
        </button>
      </div>
    </div>
  );
}
