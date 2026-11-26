import { useState, useEffect } from "react";
import { UploadCloud, Trash2, Image as ImageIcon, Video as VideoIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";
import { useGetCourseById } from "../../../features/admin/hooks/useCourses";

import { toPreviewUrl } from "../../../utils/courseUtils";

export default function ContentStep() {
  const { t } = useTranslation();
  const { register, formState: { errors }, watch, setValue } = useFormContext<CourseFormData>();
  const thumbnail = watch("thumbnail");
  const previewVideo = watch("previewVideo");

  const { id } = useParams();
  const { data: courseData } = useGetCourseById(id);
  const course = courseData?.data?.course;

  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  useEffect(() => {
    if (thumbnail === null) {
      setThumbnailPreview(null);
      return;
    }

    let target: any = thumbnail;
    if (thumbnail instanceof FileList) {
      target = thumbnail.length > 0 ? thumbnail[0] : course?.thumbnail;
    } else if (!thumbnail) {
      target = course?.thumbnail;
    }

    const url = toPreviewUrl(target);
    setThumbnailPreview(url);

    return () => {
      if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
    };
  }, [thumbnail, course?.thumbnail]);

  useEffect(() => {
    if (previewVideo === null) {
      setVideoPreview(null);
      return;
    }

    let target: any = previewVideo;
    if (previewVideo instanceof FileList) {
      target = previewVideo.length > 0 ? previewVideo[0] : course?.previewVideoUrl;
    } else if (!previewVideo) {
      target = course?.previewVideoUrl;
    }

    const url = toPreviewUrl(target);
    setVideoPreview(url);

    return () => {
      if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
    };
  }, [previewVideo, course?.previewVideoUrl]);

  const handleRemoveThumbnail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setValue("thumbnail", null, { shouldValidate: true });
    setThumbnailPreview(null);
  };

  const handleRemoveVideo = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setValue("previewVideo", null, { shouldValidate: true });
    setVideoPreview(null);
  };

  return (
    <div className="space-y-5">
      {/* Course Thumbnail */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">{t('courses.thumbnail', 'Course Thumbnail')}</label>
        {thumbnailPreview ? (
          <div className="relative border border-gray-200 rounded-xl overflow-hidden bg-gray-50 max-w-lg mx-auto w-full h-64 flex items-center justify-center p-2 shadow-sm">
            <img
              src={thumbnailPreview}
              alt="Course Thumbnail Preview"
              className="w-full h-full object-contain rounded-lg"
            />
            <div className="absolute top-3 end-3 flex items-center gap-2 bg-black/60 backdrop-blur-sm p-1.5 rounded-lg opacity-90 hover:opacity-100 transition-opacity">
              <label className="cursor-pointer bg-white text-gray-800 px-3 py-1.5 rounded-md text-xs font-semibold hover:bg-gray-100 transition-colors shadow flex items-center gap-1.5">
                <ImageIcon size={14} />
                {t('categories.change', 'Change')}
                <input
                  type="file"
                  {...register("thumbnail")}
                  className="hidden"
                  accept="image/png, image/jpeg, image/webp"
                />
              </label>
              <button
                type="button"
                onClick={handleRemoveThumbnail}
                className="bg-red-500 text-white p-1.5 rounded-md hover:bg-red-600 transition-colors shadow flex items-center gap-1 text-xs font-semibold cursor-pointer"
                title={t('common.delete', 'Delete')}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
            <input
              type="file"
              {...register("thumbnail")}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept="image/png, image/jpeg, image/webp"
            />
            <UploadCloud className="text-[#163f5f] mb-2" size={28} />
            <p className="text-sm text-[#163f5f] font-medium">{t('categories.clickUploadOrDrag', 'Click to upload')}</p>
            <p className="text-xs text-gray-400 mt-1">{t('categories.orDragAndDrop', 'or drag & drop')}</p>
            <p className="text-xs text-gray-400">{t('courses.fileUploadHintImage', 'PNG, JPG, WEBP - 1280x720')}</p>
            <button
              type="button"
              className="mt-4 text-xs font-semibold text-[#163f5f] bg-[#f0f4f8] px-3 py-1.5 rounded-md hover:bg-[#e2e8f0] transition-colors pointer-events-none"
            >
              {t('common.upload', 'Upload File')}
            </button>
          </div>
        )}
      </div>

      {/* Intro Video */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">{t('courses.previewVideo', 'Preview Video')}</label>
        {videoPreview ? (
          <div className="relative border border-gray-200 rounded-xl overflow-hidden bg-black max-w-lg mx-auto w-full aspect-video flex items-center justify-center shadow-sm">
            <video
              src={videoPreview}
              controls
              className="w-full h-full object-contain bg-black"
            />
            <div className="absolute top-3 end-3 flex items-center gap-2 bg-black/60 backdrop-blur-sm p-1.5 rounded-lg opacity-90 hover:opacity-100 transition-opacity z-10">
              <label className="cursor-pointer bg-white text-gray-800 px-3 py-1.5 rounded-md text-xs font-semibold hover:bg-gray-100 transition-colors shadow flex items-center gap-1.5">
                <VideoIcon size={14} />
                {t('categories.change', 'Change')}
                <input
                  type="file"
                  {...register("previewVideo")}
                  className="hidden"
                  accept="video/mp4, video/quicktime, video/webm"
                />
              </label>
              <button
                type="button"
                onClick={handleRemoveVideo}
                className="bg-red-500 text-white p-1.5 rounded-md hover:bg-red-600 transition-colors shadow flex items-center gap-1 text-xs font-semibold cursor-pointer"
                title={t('common.delete', 'Delete')}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
            <input
              type="file"
              {...register("previewVideo")}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept="video/mp4, video/quicktime, video/webm"
            />
            <UploadCloud className="text-[#163f5f] mb-2" size={28} />
            <p className="text-sm text-[#163f5f] font-medium">{t('categories.clickUploadOrDrag', 'Click to upload')}</p>
            <p className="text-xs text-gray-400 mt-1">{t('categories.orDragAndDrop', 'or drag & drop')}</p>
            <p className="text-xs text-gray-400">{t('courses.fileUploadHintVideo', 'MP4, MOV up to 500MB')}</p>
            <button
              type="button"
              className="mt-4 text-xs font-semibold text-[#163f5f] bg-[#f0f4f8] px-3 py-1.5 rounded-md hover:bg-[#e2e8f0] transition-colors pointer-events-none"
            >
              {t('common.upload', 'Upload File')}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">{t('courses.durationHours', 'Duration (hours)')}</label>
          <input
            type="number"
            {...register("duration", { valueAsNumber: true })}
            placeholder="40"
            className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full text-sm placeholder:text-gray-400 ${errors.duration ? 'border-red-500' : 'border-gray-200'}`}
          />
          {errors.duration && <span className="text-xs text-red-500">{errors.duration.message}</span>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">{t('courses.totalLessons', 'Number of Lessons')}</label>
          <input
            type="number"
            {...register("lessons", { valueAsNumber: true })}
            placeholder="42"
            className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full text-sm placeholder:text-gray-400 ${errors.lessons ? 'border-red-500' : 'border-gray-200'}`}
          />
          {errors.lessons && <span className="text-xs text-red-500">{errors.lessons.message}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">{t('courses.language', 'Language')}</label>
        <div className="relative">
          <select
            {...register("language")}
            className="border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full appearance-none bg-white text-sm text-gray-700"
          >
            <option value="english">{t('courses.langEnglish', 'English')}</option>
            <option value="arabic">{t('courses.langArabic', 'Arabic')}</option>
            <option value="spanish">{t('courses.langSpanish', 'Spanish')}</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center px-4 text-gray-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
