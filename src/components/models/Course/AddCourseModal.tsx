import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ChevronRight, ChevronLeft, CheckCircle2, AlertCircle } from "lucide-react";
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
import type { CourseLevel, CourseStatus, CourseTranslationPayload, CreateCoursePayload, EnrollmentType } from "../../../types/course";
import {
  useCreateSection,
  useUpdateSection,
  useCreateLesson,
  useUpdateLesson
} from "../../../features/admin/hooks/useSections";
import { useQueryClient } from "@tanstack/react-query";
import { parseWhatYouWillLearn } from "../../../utils/courseUtils";

export default function AddCourseModal() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { id } = useParams();
  const isEditing = !!id;
  const [currentStep, setCurrentStep] = useState(0);
  const [isSavingCurriculum, setIsSavingCurriculum] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const initializedCourseIdRef = useRef<string | null>(null);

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
    shouldUnregister: false,
    defaultValues: {
      title: "",
      status: "DRAFT",
      category: "",
      level: "",
      description: "",
      tags: [],
      whatYouWillLearn: [],
      hasCertificate: false,
      language: "english",
      enrollmentType: "PAID",
      sections: [{ title: "", lessons: [{ title: "", duration: 0, type: "video" }] }]
    },
  });

  const { trigger, handleSubmit, reset } = methods;

  useEffect(() => {
    if (isEditing && courseData?.data?.course) {
      if (initializedCourseIdRef.current === id) {
        return;
      }
      initializedCourseIdRef.current = id || null;

      const course = courseData.data.course;
      const primaryTranslation = course.translations?.find((t) => t.locale === "en") || course.translations?.[0];

      const parsedLearn = parseWhatYouWillLearn(
        primaryTranslation?.whatYouWillLearn ?? (course as any)?.whatYouWillLearn
      );

      const initialStatus = ((course.status as any)?.toUpperCase() || "DRAFT") as CourseStatus;

      reset({
        title: primaryTranslation?.title || "",
        status: initialStatus,
        category: course.categoryId || "",
        level: course.level || "BEGINNER",
        description: primaryTranslation?.description || "",
        tags: course.tags || [],
        whatYouWillLearn: parsedLearn,
        hasCertificate: Boolean(course.hasCertificate),
        duration: Number(course.durationHours) || 0,
        lessons: Number(course.totalLessonsCount) || 0,
        language: "english",
        originalPrice: Number(course.originalPrice) || 0,
        salePrice: course.salePrice ? Number(course.salePrice) : undefined,
        enrollmentType: (course.enrollmentType as any) || "PAID",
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
  }, [isEditing, courseData, id, reset]);

  const handleNext = async () => {
    let fieldsToValidate: (keyof CourseFormData)[] = [];
    if (currentStep === 0) fieldsToValidate = ["title", "category", "description"];
    if (currentStep === 1) fieldsToValidate = ["duration", "lessons"];
    if (currentStep === 2) fieldsToValidate = ["sections"];
    if (currentStep === 3) fieldsToValidate = ["originalPrice"];

    const isStepValid = await trigger(fieldsToValidate as any);
    if (!isStepValid) {
      console.warn("Validation failed for step", currentStep, methods.formState.errors);
      const firstErrorKey = fieldsToValidate.find((field) => !!methods.formState.errors[field]);
      if (firstErrorKey) {
        const errorEl = document.querySelector(`[name="${firstErrorKey}"]`) as HTMLElement;
        if (errorEl) {
          errorEl.scrollIntoView({ behavior: "smooth", block: "center" });
          errorEl.focus();
        }
      }
      return;
    }

    setCurrentStep((prev) => Math.min(prev + 1, 4));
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
    setSubmitError(null);
    if (currentStep < 4) return;

    const values = methods.getValues();
    const finalTitle = values.title || data.title;
    const finalDescription = values.description || data.description;
    const finalWhatYouWillLearn = values.whatYouWillLearn || data.whatYouWillLearn || [];

    const thumbnailFile = values.thumbnail instanceof FileList ? values.thumbnail[0] : (values.thumbnail instanceof File ? values.thumbnail : (data.thumbnail instanceof FileList ? data.thumbnail[0] : (data.thumbnail instanceof File ? data.thumbnail : undefined)));
    const videoFile = values.previewVideo instanceof FileList ? values.previewVideo[0] : (values.previewVideo instanceof File ? values.previewVideo : (data.previewVideo instanceof FileList ? data.previewVideo[0] : (data.previewVideo instanceof File ? data.previewVideo : undefined)));

    const appLang = i18n.language?.startsWith("ar") ? "ar" : (i18n.language?.startsWith("fr") ? "fr" : "en");
    const formLang = (values.language || data.language) === "arabic" ? "ar" : ((values.language || data.language) === "french" ? "fr" : "en");
    const targetLocale: "ar" | "en" | "fr" = formLang || appLang || "en";

    const matchingTranslation =
      courseData?.data?.course?.translations?.find((t) => t.locale === targetLocale) ||
      courseData?.data?.course?.translations?.find((t) => t.locale === "en") ||
      courseData?.data?.course?.translations?.[0];


    const translationPayloadEn: CourseTranslationPayload = {
      locale: "en",
      title: finalTitle,
      description: finalDescription,
      whatYouWillLearn: Array.isArray(finalWhatYouWillLearn) ? finalWhatYouWillLearn : [],
      requirements: Array.isArray(matchingTranslation?.requirements) ? matchingTranslation.requirements : [],
    };

    const translationPayloadAr: CourseTranslationPayload = {
      locale: "ar",
      title: finalTitle,
      description: finalDescription,
      whatYouWillLearn: Array.isArray(finalWhatYouWillLearn) ? finalWhatYouWillLearn : [],
      requirements: Array.isArray(matchingTranslation?.requirements) ? matchingTranslation.requirements : [],
    };

    const translationsToSend: CourseTranslationPayload[] = [translationPayloadEn, translationPayloadAr];

    const rawStatus = (values.status || data.status)?.trim()?.toUpperCase();
    const finalStatus: CourseStatus = (
      rawStatus && ["DRAFT", "PUBLISHED", "ARCHIVED"].includes(rawStatus)
        ? rawStatus
        : "DRAFT"
    ) as CourseStatus;

    const payload: CreateCoursePayload = {
      categoryId: values.category || data.category || courseData?.data?.course?.categoryId || (courseData?.data?.course?.category as any)?.id || "",
      instructorId: (values as any).instructor || (data as any).instructor || courseData?.data?.course?.instructorId || undefined,
      level: ((values.level || data.level)?.toUpperCase() || "BEGINNER") as CourseLevel,
      status: finalStatus,
      enrollmentType: ((values.enrollmentType || data.enrollmentType)?.toUpperCase() || "PAID") as EnrollmentType,
      language: "english",
      originalPrice: Number(values.originalPrice || data.originalPrice) || 0,
      salePrice: values.salePrice ? Number(values.salePrice) : (data.salePrice ? Number(data.salePrice) : null),
      currency: "USD",
      durationHours: Number(values.duration || data.duration || 0),
      totalLessonsCount: Number(values.lessons || data.lessons || 0),
      tags: values.tags || data.tags || [],
      hasCertificate: Boolean(values.hasCertificate ?? data.hasCertificate),
      scheduledAt: undefined,
      thumbnail: thumbnailFile,
      previewVideo: videoFile,
      translations: translationsToSend,
    };

    if (isEditing && id) {
      updateCourse(
        { id, data: payload },
        {
          onSuccess: async () => {
            const sections = data.sections || [];
            if (sections.length > 0) {
              try {
                await saveCurriculum(id, sections, data.language);
              } catch (currErr) {
                console.error("Failed to save curriculum:", currErr);
              }
            }
            await queryClient.invalidateQueries({ queryKey: ["course", id] });
            await queryClient.invalidateQueries({ queryKey: ["courses"] });
            await queryClient.refetchQueries({ queryKey: ["courses"] });
            navigate("/courses");
          },
          onError: (err: any) => {
            console.error("Failed to update course:", err);
            const errData = err?.response?.data;
            const validationDetails = errData?.validationError?.[0]?.details?.[0]?.message;
            const errMsg =
              validationDetails ||
              errData?.error_message ||
              errData?.message ||
              err?.message ||
              t('courses.updateError', 'Failed to update course');
            setSubmitError(`${t('courses.updateError', 'Failed to update course:')}\n${errMsg}`);
            alert(`${t('courses.updateError', 'Failed to update course:')}\n${errMsg}`);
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
            try {
              await saveCurriculum(newCourseId, sections, data.language);
            } catch (currErr) {
              console.error("Failed to save curriculum:", currErr);
            }
          }
          queryClient.invalidateQueries({ queryKey: ["courses"] });
          if (newCourseId) {
            queryClient.invalidateQueries({ queryKey: ["course", newCourseId] });
          }
          navigate("/courses");
        },
        onError: (err: any) => {
          console.error("Failed to create course:", err);
          const errData = err?.response?.data;
          const validationDetails = errData?.validationError?.[0]?.details?.[0]?.message;
          const errMsg =
            validationDetails ||
            errData?.error_message ||
            errData?.message ||
            err?.message ||
            t('courses.createError', 'Failed to create course');
          setSubmitError(`${t('courses.createError', 'Failed to create course:')}\n${errMsg}`);
          alert(`${t('courses.createError', 'Failed to create course:')}\n${errMsg}`);
        },
      });
    }
  };

  const onInvalid = (errors: any) => {
    console.error("Form Validation Errors:", errors);
    const errorKeys = Object.keys(errors);
    if (errorKeys.length === 0) return;

    const step0Fields = ["title", "category", "level", "description", "tags", "whatYouWillLearn", "instructor"];
    const step1Fields = ["thumbnail", "previewVideo", "duration", "lessons", "language"];
    const step2Fields = ["sections"];
    const step3Fields = ["originalPrice", "salePrice", "enrollmentType"];

    let targetStep = 0;
    if (errorKeys.some((k) => step0Fields.includes(k))) {
      targetStep = 0;
    } else if (errorKeys.some((k) => step1Fields.includes(k))) {
      targetStep = 1;
    } else if (errorKeys.some((k) => step2Fields.includes(k))) {
      targetStep = 2;
    } else if (errorKeys.some((k) => step3Fields.includes(k))) {
      targetStep = 3;
    }

    setCurrentStep(targetStep);

    const messages = Object.entries(errors)
      .map(([field, err]: [string, any]) => {
        const msg = err?.message || (typeof err === "object" ? JSON.stringify(err) : "Invalid value");
        return `• ${field}: ${msg}`;
      })
      .join("\n");

    setSubmitError(`${t('courses.validationErrors', 'Please fix the following errors before saving:')}\n${messages}`);
    alert(`${t('courses.validationErrors', 'Please fix the following errors before saving:')}\n${messages}`);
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
            noValidate
            onSubmit={(e) => {
              if (currentStep < 4) {
                e.preventDefault();
                return;
              }
              handleSubmit(onSubmit, onInvalid)(e);
            }}
          >
            <div style={{ display: currentStep === 0 ? "block" : "none" }}>
              <BasicInfoStep />
            </div>
            <div style={{ display: currentStep === 1 ? "block" : "none" }}>
              <ContentStep />
            </div>
            <div style={{ display: currentStep === 2 ? "block" : "none" }}>
              <CurriculumStep />
            </div>
            <div style={{ display: currentStep === 3 ? "block" : "none" }}>
              <PricingStep />
            </div>
            <div style={{ display: currentStep === 4 ? "block" : "none" }}>
              <PublishStep />
            </div>

            {submitError && (
              <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 text-red-500 mt-0.5" />
                <div className="flex-1 whitespace-pre-line font-medium">{submitError}</div>
                <button type="button" onClick={() => setSubmitError(null)} className="text-red-400 hover:text-red-600 font-bold px-1">
                  ✕
                </button>
              </div>
            )}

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
                  type="button"
                  onClick={() => {
                    console.log(">>> [Learnix] Update/Publish button clicked!");
                    handleSubmit(onSubmit, onInvalid)();
                  }}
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
