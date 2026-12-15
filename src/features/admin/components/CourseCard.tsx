import { BookOpen, Edit2, Eye, Trash, User, Users } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DeleteModal from "../../../components/models/DeleteModal";
import type { Course, TeacherCourse } from "../../../types/course";
import { useDeleteCourse } from "../hooks/useCourses";

export default function CourseCard({ course, teacherCourse }: { course: Course, teacherCourse?: TeacherCourse }) {
  const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const deleteMutation = useDeleteCourse();

  const handleDeleteCourse = () => {
    setIsDeleteModelOpen(true);
  };

  const handleConfirmDelete = () => {
    deleteMutation.mutate(course.id, {
      onSuccess: () => {
        setIsDeleteModelOpen(false);
      },
    });
  };

  const currentLang = i18n.language?.startsWith("ar") ? "ar" : (i18n.language?.startsWith("fr") ? "fr" : "en");
  const matchingTrans =
    course.translations?.find((t) => t.locale === currentLang) ||
    course.translations?.find((t) => t.title) ||
    course.translations?.[0];
  const title = matchingTrans?.title || (course as any).title || t('courses.untitledCourse', 'Untitled Course');

  const matchingCatTrans =
    course.category?.translations?.find((t) => t.locale === currentLang) ||
    course.category?.translations?.[0];
  const categoryName = matchingCatTrans?.name || course.category?.slug || t('courses.generalCategory', 'General');
  const instructorName = course.instructor?.fullName || t('courses.instructorDefault', 'Instructor');
  const isTeacherCourse =
    course.type?.toLowerCase() === "teacher" ||
    course.type?.toLowerCase() === "teacher_course" ||
    Boolean((course as any).teacherId && !(course as any).instructorId);
  const rawImage = course.thumbnail?.replace(/^https?:\/\/learnx\.agro-plus\.net/, "").replace(/^\/+/, "");
  const image = rawImage
    ? (rawImage.startsWith("http") ? rawImage : `https://learnx.agro-plus.net/${rawImage.startsWith("uploads/") ? rawImage : `uploads/courses/${rawImage}`}`)
    : 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600';
  const price = course.salePrice || course.originalPrice || '0';
  const isPublished = course.status === 'PUBLISHED' || course.status === 'Published';
  const isArchived = course.status === "ARCHIVED" || course.status === "Archived"
  const statusLabel = isPublished
    ? t('courses.published', 'Published')
    : isArchived
      ? t('courses.archived', 'Archived')
      : t('courses.draft', 'Draft');
  const studentsCount = course.totalStudentsCount ?? course._count?.enrollments ?? 0;
  const lessonsCount = course.totalLessonsCount ?? course._count?.sections ?? 0;
  const rawTeacherImage = (teacherCourse?.wallPaper || (course as any).wallPaper)?.replace(/^https?:\/\/learnx\.agro-plus\.net/, "").replace(/^\/+/, "");
  const teacherCourseImage = rawTeacherImage
    ? (rawTeacherImage.startsWith("http")
      ? rawTeacherImage
      : `https://learnx.agro-plus.net/${rawTeacherImage.startsWith("uploads/") ? rawTeacherImage : `uploads/teacherCourse/${rawTeacherImage}`}`)
    : image;

  return (
    <div className="flex flex-col bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] transition-all hover:shadow-[0_8px_30px_rgba(22,63,95,0.08)] group overflow-hidden">
      {/* Image Container */}
      <div className="relative h-40 w-full overflow-hidden bg-slate-100">
        <img
          src={isTeacherCourse ? teacherCourseImage : image}
          alt={title}
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category Badge */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-md text-white text-[11px] font-semibold tracking-wide">
          {categoryName}
        </div>

        {/* Status Badge */}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide ${isPublished
          ? 'bg-[#e2f5ed] text-[#1aa06d]'
          : isArchived ? 'bg-red-400 text-[white]'
            : 'bg-[#f4f7fa] text-[black]'
          }`}>
          {statusLabel}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-sm text-primary leading-tight mb-1 line-clamp-2" title={title}>
          {title}
        </h3>

        {isTeacherCourse && (
          <div className="flex items-center gap-2 text-[#8b9ab0] mb-4">
            <User className="w-3.5 h-3.5" />
            <span className="text-[12px] font-medium truncate">{instructorName}</span>
          </div>
        )}

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-4 text-[#8b9ab0]">
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span className="text-[10px] font-medium">{studentsCount.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[10px] font-medium">{lessonsCount} {t('courses.lessons', 'lessons')}</span>
            </div>
          </div>
          <span className="text-[13px] font-bold text-[#1a73e8]">${price}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-3.5 border-t border-primary/5 flex items-center justify-between bg-[#f4f7fa]/30">
        <button
          onClick={() => navigate(`/courses/${course.id}`)}
          className="flex items-center m-auto gap-2 bg-gray-100 px-18 py-1 rounded-full text-[#4a6680] bg-gray hover:text-primary text-[13px] font-semibold transition-colors hover:cursor-pointer">
          <Eye className="w-4 h-4" />
          {t('courses.details', 'Details')}
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/courses/edit/${course.id}`)}
            className="p-1.5 text-[#8b9ab0] hover:text-primary hover:bg-[#f4f7fa] rounded-md transition-colors cursor-pointer"
            aria-label={t('courses.editCourse', 'Edit course')}
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDeleteCourse}
            className="p-1.5 text-[#8b9ab0] hover:text-[#FF0000] hover:bg-[#FF0000]/10 rounded-md transition-colors cursor-pointer"
            aria-label={t('courses.deleteCourse', 'Delete course')}
          >
            <Trash className="w-4 h-4" />
          </button>
        </div>
      </div>
      <DeleteModal
        isOpen={isDeleteModelOpen}
        onClose={() => setIsDeleteModelOpen(false)}
        name={title}
        onDelete={handleConfirmDelete}
      />
    </div>
  )
}
