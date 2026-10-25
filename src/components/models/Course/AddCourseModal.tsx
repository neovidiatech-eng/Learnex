import { useState, useEffect } from "react";
import { ArrowLeft, ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import Stepper from "../../ui/Stepper";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { courseSchema, type CourseFormData } from "../../../lib/schema/CourseSchema";
import { useCreateCourse, useUpdateCourse, useGetCourseById } from "../../../features/admin/hooks/useCourses";

import BasicInfoStep from "./BasicInfoStep";
import ContentStep from "./ContentStep";
import CurriculumStep from "./CurriculumStep";
import PricingStep from "./PricingStep";
import PublishStep from "./PublishStep";
import type { CourseLevel, CourseTranslationPayload, CreateCoursePayload, EnrollmentType } from "../../../types/course";
import {
  useCreateSection,
  useUpdateSection,
  useCreateLesson,
  useUpdateLesson
} from "../../../features/admin/hooks/useSections";
import { useQueryClient } from "@tanstack/react-query";
import { parseWhatYouWillLearn } from "../../../utils/courseUtils";

export default function AddCourseModal() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { id } = useParams();
  const isEditing = !!id;
  const [currentStep, setCurrentStep] = useState(0);
  const [isSavingCurriculum, setIsSavingCurriculum] = useState(false);

  const { mutate: createCourse, isPending: isCreating } = useCreateCourse();
  const { mutate: updateCourse, isPending: isUpdating } = useUpdateCourse();
  const { data: courseData, isLoading: isLoadingCourse } = useGetCourseById(id);
  const { mutateAsync: createSectionAsync } = useCreateSection();
  const { mutateAsync: updateSectionAsync } = useUpdateSection();
  const { mutateAsync: createLessonAsync } = useCreateLesson();
  const { mutateAsync: updateLessonAsync } = useUpdateLesson();

  const isPending = isCreating || isUpdating || isSavingCurriculum;

  const methods = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    mode: "onTouched",
    defaultValues: {
      title: "",
      category: "",
      level: "",
      description: "",
      instructor: "",
      tags: [],
      whatYouWillLearn: [],
      hasCertificate: false,
      language: "english",
      enrollmentType: "PAID",
      publishSettings: "immediate",
      sections: [{ title: "", lessons: [{ title: "", duration: 0, type: "video" }] }]
    },
  });

  const { trigger, handleSubmit, reset } = methods;

  useEffect(() => {
    if (isEditing && courseData?.data?.course) {
      const course = courseData.data.course;
      const primaryTranslation = course.translations?.[0];

      const parsedLearn = parseWhatYouWillLearn(
        primaryTranslation?.whatYouWillLearn ?? (course as any)?.whatYouWillLearn
      );

      reset({
        title: primaryTranslation?.title || "",
        category: course.categoryId || "",
        level: course.level || "BEGINNER",
        description: primaryTranslation?.description || "",
        instructor: course.instructorId || course.instructor?.id || "",
        tags: course.tags || [],
        whatYouWillLearn: parsedLearn,
        hasCertificate: Boolean(course.hasCertificate),
        duration: Number(course.durationHours) || 0,
        lessons: Number(course.totalLessonsCount) || 0,
        language: course.language || "english",
        originalPrice: Number(course.originalPrice) || 0,
        salePrice: course.salePrice ? Number(course.salePrice) : undefined,
        enrollmentType: (course.enrollmentType as any) || "PAID",
        publishSettings: course.status === "PUBLISHED" ? "immediate" : "draft",
        thumbnail: course.thumbnail || undefined,
        previewVideo: course.previewVideoUrl || undefined,
        sections: course.sections?.length
          ? course.sections.map((s) => ({
              id: s.id,
              title: s.translations?.[0]?.title || (s as any).translation?.[0]?.title || (s as any).title || "",
              lessons: s.lessons?.length
                ? s.lessons.map((l) => ({
                    id: l.id,
                    title: l.translations?.[0]?.title || (l as any).translation?.[0]?.title || (l as any).title || "",
                    duration: l.durationMinutes || 0,
                    type: (l.type?.toLowerCase() as any) || "video",
                    videoUrl: l.contentUrl || "",
                  }))
                : [{ title: "", duration: 0, type: "video" as const }],
            }))
          : [{ title: "", lessons: [{ title: "", duration: 0, type: "video" }] }],
      });
    }
  }, [isEditing, courseData, reset]);

  const handleNext = async () => {
    let fieldsToValidate: string[] = [];
    if (currentStep === 0) fieldsToValidate = ["title", "category", "description", "instructor"];
    if (currentStep === 1) fieldsToValidate = ["duration", "lessons"];
    if (currentStep === 2) fieldsToValidate = ["sections"];
    if (currentStep === 3) fieldsToValidate = ["originalPrice"];

    const isStepValid = await trigger(fieldsToValidate as any);
    if (isStepValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const saveCurriculum = async (targetCourseId: string, sections: any[], lang?: string) => {
    if (!targetCourseId || !sections || sections.length === 0) return;

    setIsSavingCurriculum(true);
    try {
      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        if (!sec.title || !sec.title.trim()) continue;

        let sectionId = sec.id;

        if (!sectionId) {
          try {
            const sectionRes = await createSectionAsync({
              courseId: targetCourseId,
              data: {
                title: sec.title.trim(),
                order: i + 1,
              },
            });

            const secData = sectionRes?.data;
            sectionId =
              secData?.section?.id ||
              secData?.id ||
              secData?.sectionId ||
              sectionRes?.section?.id ||
              sectionRes?.id;
          } catch (secErr) {
            console.error(`Failed to create section "${sec.title}":`, secErr);
            continue;
          }
        } else {
          try {
            await updateSectionAsync({
              sectionId,
              courseId: targetCourseId,
              data: {
                title: sec.title.trim(),
                order: i + 1,
              },
            });
          } catch (updateSecErr) {
            console.error(`Failed to update section "${sec.title}":`, updateSecErr);
          }
        }

        if (sectionId && sec.lessons && sec.lessons.length > 0) {
          for (let j = 0; j < sec.lessons.length; j++) {
            const lesson = sec.lessons[j];
            if (!lesson.title || !lesson.title.trim()) continue;

            const duration = Math.max(1, Number(lesson.duration) || 1);
            let validUrl: string | undefined = undefined;
            if (lesson.videoUrl && lesson.videoUrl.trim()) {
              let url = lesson.videoUrl.trim();
              if (!/^https?:\/\//i.test(url)) {
                url = `https://${url}`;
              }
              try {
                new URL(url);
                validUrl = url;
              } catch {
                validUrl = undefined;
              }
            }

            let lessonType: "VIDEO" | "ARTICLE" | "DOCUMENT" = "VIDEO";
            if (lesson.type === "article") lessonType = "ARTICLE";
            else if (lesson.type === "quiz") lessonType = "DOCUMENT";

            if (!lesson.id) {
              try {
                const lessonLocale = lang === "arabic" ? "ar" : (lang === "french" ? "fr" : "en");

                await createLessonAsync({
                  sectionId,
                  courseId: targetCourseId,
                  data: {
                    order: j + 1,
                    durationMinutes: duration,
                    type: lessonType,
                    ...(validUrl ? { contentUrl: validUrl } : {}),
                    isFreePreview: false,
                    translations: [
                      {
                        locale: lessonLocale,
                        title: lesson.title.trim(),
                        description: lesson.title.trim(),
                      },
                    ],
                  },
                });
              } catch (lessonErr) {
                console.error(`Failed to create lesson "${lesson.title}":`, lessonErr);
              }
            } else {
              try {
                await updateLessonAsync({
                  lessonId: lesson.id,
                  courseId: targetCourseId,
                  data: {
                    title: lesson.title.trim(),
                    durationMinutes: duration,
                    type: lessonType,
                    ...(validUrl ? { contentUrl: validUrl } : {}),
                    order: j + 1,
                  },
                });
              } catch (updateLessonErr) {
                console.error(`Failed to update lesson "${lesson.title}":`, updateLessonErr);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error("Failed to save curriculum:", error);
    } finally {
      setIsSavingCurriculum(false);
    }
  };

  const onSubmit = (data: CourseFormData) => {
    if (currentStep < 4) return;

    const thumbnailFile = data.thumbnail instanceof FileList ? data.thumbnail[0] : (data.thumbnail instanceof File ? data.thumbnail : undefined);
    const videoFile = data.previewVideo instanceof FileList ? data.previewVideo[0] : (data.previewVideo instanceof File ? data.previewVideo : undefined);

    const primaryTranslation = courseData?.data?.course?.translations?.[0];
    const rawLocale = primaryTranslation?.locale || data.language;
    let targetLocale: "ar" | "en" | "fr" = "en";
    if (rawLocale === "ar" || rawLocale === "arabic") targetLocale = "ar";
    else if (rawLocale === "fr" || rawLocale === "french") targetLocale = "fr";

    const translationPayload: CourseTranslationPayload = {
      locale: targetLocale,
      title: data.title,
      description: data.description,
      whatYouWillLearn: Array.isArray(data.whatYouWillLearn) ? data.whatYouWillLearn : [],
      requirements: Array.isArray(primaryTranslation?.requirements) ? primaryTranslation.requirements : [],
    };

    const payload: CreateCoursePayload = {
      categoryId: data.category || "",
      instructorId: data.instructor || "",
      level: (data.level?.toUpperCase() || "BEGINNER") as CourseLevel,
      status: data.publishSettings === "immediate" ? "PUBLISHED" : "DRAFT",
      enrollmentType: (data.enrollmentType?.toUpperCase() || "PAID") as EnrollmentType,
      language: data.language || "english",
      originalPrice: Number(data.originalPrice) || 0,
      salePrice: data.salePrice ? Number(data.salePrice) : null,
      currency: "USD",
      durationHours: Number(data.duration || 0),
      totalLessonsCount: Number(data.lessons || 0),
      tags: data.tags || [],
      hasCertificate: Boolean(data.hasCertificate),
      scheduledAt: undefined,
      thumbnail: thumbnailFile,
      previewVideo: videoFile,
      translations: [translationPayload],
    };

    if (isEditing && id) {
      updateCourse(
        { id, data: payload },
        {
          onSuccess: async () => {
            const sections = data.sections || [];
            if (sections.length > 0) {
              await saveCurriculum(id, sections, data.language);
            }
            queryClient.invalidateQueries({ queryKey: ["course", id] });
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            navigate("/courses");
          },
        }
      );
    } else {
      createCourse(payload, {
        onSuccess: async (res) => {
          const newCourseId =
            res?.data?.course?.id || res?.data?.id || res?.course?.id || res?.id;
          const sections = data.sections || [];

          if (newCourseId && sections.length > 0) {
            await saveCurriculum(newCourseId, sections, data.language);
          }
          queryClient.invalidateQueries({ queryKey: ["courses"] });
          if (newCourseId) {
            queryClient.invalidateQueries({ queryKey: ["course", newCourseId] });
          }
          navigate("/courses");
        },
      });
    }
  };

  const onInvalid = (errors: any) => {
    console.log("Form Validation Errors:", errors);
  };

  if (isEditing && isLoadingCourse) {
    return (
      <div className="w-full mx-auto px-4 py-16 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#163f5f]"></div>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto px-4 py-8 relative">
      <button
        onClick={() => navigate("/courses")}
        className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#163f5f] transition-colors mb-6 cursor-pointer"
      >
        <ArrowLeft size={16} className="rtl:rotate-180" />
        {t('courses.backToCourses', 'Back to Courses')}
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-xl font-bold text-[#163f5f]">
            {isEditing ? t('courses.editTitle', 'Edit Course') : t('courses.addTitle', 'Add New Course')}
          </h1>
        </div>

        {/* Stepper component */}
        <div className="my-6">
          <Stepper activeStep={currentStep} />
        </div>

        <FormProvider {...methods}>
          <form
            onSubmit={(e) => {
              if (currentStep < 4) {
                e.preventDefault();
                return;
              }
              handleSubmit(onSubmit, onInvalid)(e);
            }}
          >
            {currentStep === 0 && <BasicInfoStep />}
            {currentStep === 1 && <ContentStep />}
            {currentStep === 2 && <CurriculumStep />}
            {currentStep === 3 && <PricingStep />}
            {currentStep === 4 && <PublishStep />}

            {/* Action Buttons */}
            <div className="flex justify-end items-center gap-3 mt-8 pt-6 border-t border-gray-100">
              {currentStep > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <ChevronLeft size={16} className="rtl:rotate-180" />
                  {t('courses.back', 'Back')}
                </button>
              )}

              {currentStep < 4 ? (
                <button
                  key="next-btn"
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#163f5f] rounded-lg hover:bg-[#163f5f]/90 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  {t('courses.nextStep', 'Next Step')}
                  <ChevronRight size={16} className="rtl:rotate-180" />
                </button>
              ) : (
                <button
                  key="submit-btn"
                  type="submit"
                  disabled={isPending}
                  className={`px-6 py-2.5 text-sm font-semibold text-white bg-[#10b981] rounded-lg hover:bg-[#059669] transition-colors flex items-center gap-2 shadow-sm shadow-[#10b981]/20 cursor-pointer ${
                    isPending ? "opacity-60 cursor-not-allowed" : ""
                  }`}
                >
                  <CheckCircle2 size={16} />
                  {isPending
                    ? (isSavingCurriculum
                        ? t('courses.savingCurriculum', 'Saving curriculum...')
                        : (isEditing ? t('courses.updating', 'Updating...') : t('courses.publishing', 'Publishing...')))
                    : (isEditing ? t('courses.updateCourse', 'Update Course') : t('courses.publishCourse', 'Publish Course'))}
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
