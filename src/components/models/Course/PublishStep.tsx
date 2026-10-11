import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";
import { useParams } from "react-router-dom";
import { useGetCategories } from "../../../features/admin/hooks/useCategories";
import { useTeachers } from "../../../features/admin/hooks/useTeachers";
import { useGetCourseById } from "../../../features/admin/hooks/useCourses";

export default function PublishStep() {
  const { watch } = useFormContext<CourseFormData>();
  const title = watch("title");
  const categoryId = watch("category");
  const instructorId = watch("instructor");
  const sections = watch("sections");
  const originalPrice = watch("originalPrice");
  const publishSettings = watch("publishSettings");

  const thumbnail = watch("thumbnail");
  const previewVideo = watch("previewVideo");

  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    if (thumbnail && (thumbnail instanceof FileList || Array.isArray(thumbnail)) && thumbnail[0]) {
      objectUrl = URL.createObjectURL(thumbnail[0]);
      setThumbnailUrl(objectUrl);
    } else if (thumbnail instanceof File) {
      objectUrl = URL.createObjectURL(thumbnail);
      setThumbnailUrl(objectUrl);
    } else if (typeof thumbnail === "string" && thumbnail) {
      setThumbnailUrl(thumbnail);
    } else {
      setThumbnailUrl(null);
    }

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [thumbnail]);

  useEffect(() => {
    let objectUrl: string | null = null;
    if (previewVideo && (previewVideo instanceof FileList || Array.isArray(previewVideo)) && previewVideo[0]) {
      objectUrl = URL.createObjectURL(previewVideo[0]);
      setVideoUrl(objectUrl);
    } else if (previewVideo instanceof File) {
      objectUrl = URL.createObjectURL(previewVideo);
      setVideoUrl(objectUrl);
    } else if (typeof previewVideo === "string" && previewVideo) {
      setVideoUrl(previewVideo);
    } else {
      setVideoUrl(null);
    }

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [previewVideo]);

  const { id } = useParams();
  const { data: courseData } = useGetCourseById(id);

  const { data: categoriesData } = useGetCategories();
  const { data: teachersData } = useTeachers("1", "50");

  const selectedCategory = categoriesData?.data?.categories?.find((c) => c.id === categoryId);
  const categoryName =
    selectedCategory?.translations?.[0]?.name ||
    selectedCategory?.slug ||
    (courseData?.data?.course?.categoryId === categoryId
      ? courseData?.data?.course?.category?.translations?.[0]?.name || courseData?.data?.course?.category?.slug
      : null) ||
    (categoryId ? categoryId : "Not set");

  const selectedTeacher = teachersData?.data?.teachers?.find(
    (t) => t.id === instructorId || t.user?.id === instructorId
  );
  const instructorName =
    selectedTeacher?.user?.fullName ||
    (courseData?.data?.course?.instructorId === instructorId
      ? courseData?.data?.course?.instructor?.fullName
      : null) ||
    (instructorId ? instructorId : "Not set");

  return (
    <div className="space-y-5">
      <div className="bg-[#e6f7f2] border border-[#a7f3d0] rounded-lg p-4 mb-6 flex items-start gap-3">
        <div className="mt-0.5">
          <CheckCircle2 size={18} className="text-[#065f46]" />
        </div>
        <div>
          <p className="text-sm font-medium text-[#065f46]">Ready to publish!</p>
          <p className="text-xs text-[#065f46] mt-1">Review your course settings before going live.</p>
        </div>
      </div>

      {/* Media Previews */}
      {(thumbnailUrl || videoUrl) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
          {thumbnailUrl && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-gray-500">Thumbnail Preview</span>
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 h-44 shadow-sm">
                <img src={thumbnailUrl} alt="Thumbnail preview" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
          {videoUrl && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-gray-500">Intro Video Preview</span>
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-black h-44 shadow-sm flex items-center justify-center">
                <video src={videoUrl} controls className="w-full h-full object-contain" />
              </div>
            </div>
          )}
        </div>
      )}

      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Title</span>
          <span className="font-medium text-gray-900">{title || "Not set"}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Category</span>
          <span className="font-medium text-gray-900">{categoryName}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Instructor</span>
          <span className="font-medium text-gray-900">{instructorName}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Curriculum</span>
          <span className="font-medium text-gray-900">
            {sections?.length || 0} Sections, {sections?.reduce((acc, section) => acc + (section.lessons?.length || 0), 0) || 0} Lessons
          </span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Price</span>
          <span className="font-medium text-gray-900">${originalPrice || 0}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Status</span>
          <span className="font-medium text-gray-900 capitalize">{publishSettings || "Draft"}</span>
        </div>
      </div>

      {/* <div className="flex flex-col gap-2 mt-6">
        <label className="text-sm font-medium text-gray-700">Publish Settings</label>
        
        <label className="flex items-center gap-2 cursor-pointer mt-1">
          <input type="radio" value="immediate" {...register("publishSettings")} className="accent-[#163f5f]" />
          <span className="text-sm text-gray-700">Publish Immediately</span>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer mt-1">
          <input type="radio" value="schedule" {...register("publishSettings")} className="accent-[#163f5f]" />
          <span className="text-sm text-gray-700">Schedule for later</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer mt-1">
          <input type="radio" value="draft" {...register("publishSettings")} className="accent-[#163f5f]" />
          <span className="text-sm text-gray-700">Save as draft</span>
        </label>
      </div> */}
    </div>
  );
}
