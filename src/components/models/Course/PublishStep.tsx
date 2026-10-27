import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";
import { useParams } from "react-router-dom";
import { useGetCategories } from "../../../features/admin/hooks/useCategories";
import { useTeachers } from "../../../features/admin/hooks/useTeachers";
import { useGetCourseById } from "../../../features/admin/hooks/useCourses";

import { toPreviewUrl } from "../../../utils/courseUtils";

export default function PublishStep() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { watch } = useFormContext<CourseFormData>();
  const title = watch("title");
  const categoryId = watch("category");
  const instructorId = watch("instructor");
  const sections = watch("sections");
  const originalPrice = watch("originalPrice");
  const publishSettings = watch("publishSettings");

  const thumbnail = watch("thumbnail");
  const previewVideo = watch("previewVideo");

  const { id } = useParams();
  const { data: courseData } = useGetCourseById(id);
  const course = courseData?.data?.course;

  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (thumbnail === null) {
      setThumbnailUrl(null);
      return;
    }

    let target: any = thumbnail;
    if (thumbnail instanceof FileList) {
      target = thumbnail.length > 0 ? thumbnail[0] : course?.thumbnail;
    } else if (!thumbnail) {
      target = course?.thumbnail;
    }

    const url = toPreviewUrl(target);
    setThumbnailUrl(url);

    return () => {
      if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
    };
  }, [thumbnail, course?.thumbnail]);

  useEffect(() => {
    if (previewVideo === null) {
      setVideoUrl(null);
      return;
    }

    let target: any = previewVideo;
    if (previewVideo instanceof FileList) {
      target = previewVideo.length > 0 ? previewVideo[0] : course?.previewVideoUrl;
    } else if (!previewVideo) {
      target = course?.previewVideoUrl;
    }

    const url = toPreviewUrl(target);
    setVideoUrl(url);

    return () => {
      if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
    };
  }, [previewVideo, course?.previewVideoUrl]);

  const { data: categoriesData } = useGetCategories();
  const { data: teachersData } = useTeachers("1", "50");

  const selectedCategory = categoriesData?.data?.categories?.find((c) => c.id === categoryId);
  const categoryName =
    selectedCategory?.translations?.find((tr) => tr.locale === (isRtl ? 'ar' : 'en'))?.name ||
    selectedCategory?.translations?.[0]?.name ||
    selectedCategory?.slug ||
    (courseData?.data?.course?.categoryId === categoryId
      ? courseData?.data?.course?.category?.translations?.[0]?.name || courseData?.data?.course?.category?.slug
      : null) ||
    (categoryId ? categoryId : "—");

  const selectedTeacher = teachersData?.data?.teachers?.find(
    (tr) => tr.id === instructorId || tr.user?.id === instructorId
  );
  const instructorName =
    selectedTeacher?.user?.fullName ||
    (courseData?.data?.course?.instructorId === instructorId
      ? courseData?.data?.course?.instructor?.fullName
      : null) ||
    (instructorId ? instructorId : "—");

  return (
    <div className="space-y-5">
      <div className="bg-[#e6f7f2] border border-[#a7f3d0] rounded-lg p-4 mb-6 flex items-start gap-3">
        <div className="mt-0.5">
          <CheckCircle2 size={18} className="text-[#065f46]" />
        </div>
        <div>
          <p className="text-sm font-medium text-[#065f46]">{t('courses.stepPublish', '5. Publish')}</p>
          <p className="text-xs text-[#065f46] mt-1">{t('courses.submitReview', 'Submit for Review')}</p>
        </div>
      </div>

      {/* Media Previews */}
      {(thumbnailUrl || videoUrl) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
          {thumbnailUrl && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-gray-500">{t('courses.thumbnail', 'Course Thumbnail')}</span>
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 h-44 shadow-sm">
                <img src={thumbnailUrl} alt="Thumbnail preview" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
          {videoUrl && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-gray-500">{t('courses.previewVideo', 'Preview Video')}</span>
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-black h-44 shadow-sm flex items-center justify-center">
                <video src={videoUrl} controls className="w-full h-full object-contain" />
              </div>
            </div>
          )}
        </div>
      )}

      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">{t('courses.title', 'Title')}</span>
          <span className="font-medium text-gray-900">{title || "—"}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">{t('courses.category', 'Category')}</span>
          <span className="font-medium text-gray-900">{categoryName}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">{t('courses.instructor', 'Instructor')}</span>
          <span className="font-medium text-gray-900">{instructorName}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">{t('courseDetails.tabCurriculum', 'Curriculum')}</span>
          <span className="font-medium text-gray-900">
            {t('courseDetails.sectionsCount', { count: sections?.length || 0, defaultValue: `${sections?.length || 0} Sections` })}, {t('courseDetails.lessonsCount', { count: sections?.reduce((acc, section) => acc + (section.lessons?.length || 0), 0) || 0, defaultValue: `${sections?.reduce((acc, section) => acc + (section.lessons?.length || 0), 0) || 0} Lessons` })}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">{t('courses.originalPrice', 'Price')}</span>
          <span className="font-medium text-gray-900">${originalPrice || 0}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">{t('common.status', 'Status')}</span>
          <span className="font-medium text-gray-900 capitalize">{publishSettings || t('courseDetails.draft', 'Draft')}</span>
        </div>
      </div>
    </div>
  );
}
