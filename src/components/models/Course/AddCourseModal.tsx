import { useState, useEffect } from "react";
import { ArrowLeft, ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import Stepper from "../../ui/Stepper";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { courseSchema, type CourseFormData } from "../../../lib/schema/CourseSchema";
import { useCreateCourse, useUpdateCourse, useGetCourseById } from "../../../features/admin/hooks/useCourses";

import BasicInfoStep from "./BasicInfoStep";
import ContentStep from "./ContentStep";
import CurriculumStep from "./CurriculumStep";
import PricingStep from "./PricingStep";
import PublishStep from "./PublishStep";
import type { CourseLevel, CreateCoursePayload, EnrollmentType } from "../../../types/course";


export default function AddCourseModal() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;
  const [currentStep, setCurrentStep] = useState(0);

  const { mutate: createCourse, isPending: isCreating } = useCreateCourse();
  const { mutate: updateCourse, isPending: isUpdating } = useUpdateCourse();
  const { data: courseData, isLoading: isLoadingCourse } = useGetCourseById(id);

  const isPending = isCreating || isUpdating;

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
      reset({
        title: primaryTranslation?.title || "",
        category: course.categoryId || "",
        level: course.level || "BEGINNER",
        description: primaryTranslation?.description || "",
        instructor: course.instructorId || "",
        tags: course.tags || [],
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
              title: s.translations?.[0]?.title || "",
              lessons: s.lessons?.length
                ? s.lessons.map((l) => ({
                    title: l.translations?.[0]?.title || "",
                    duration: l.durationMinutes || 0,
                    type: (l.type?.toLowerCase() as any) || "video",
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

  const onSubmit = (data: CourseFormData) => {
    if (currentStep < 4) return;

    const thumbnailFile = data.thumbnail instanceof FileList ? data.thumbnail[0] : (data.thumbnail instanceof File ? data.thumbnail : undefined);
    const videoFile = data.previewVideo instanceof FileList ? data.previewVideo[0] : (data.previewVideo instanceof File ? data.previewVideo : undefined);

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
      hasCertificate: false,
      scheduledAt: undefined,
      thumbnail: thumbnailFile,
      previewVideo: videoFile,
      translations: [
        {
          locale: data.language === "arabic" ? "ar" : (data.language === "spanish" ? "es" : "en"),
          title: data.title,
          description: data.description,
          whatYouWillLearn: [],
          requirements: [],
        },
      ],
    };

    if (isEditing && id) {
      updateCourse(
        { id, data: payload },
        {
          onSuccess: () => {
            navigate("/courses");
          },
        }
      );
    } else {
      createCourse(payload, {
        onSuccess: () => {
          navigate("/courses");
        },
      });
    }
  };

  const onInvalid = (errors: any) => {
    console.log("Form Validation Errors:", errors);
    alert("Please make sure all required fields in previous steps are filled correctly.");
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
        className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#163f5f] transition-colors mb-6"
      >
        <ArrowLeft size={16} />
        Back to Courses
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-xl font-bold text-[#163f5f]">
            {isEditing ? "Edit Course" : "Add New Course"}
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
                  <ChevronLeft size={16} />
                  Back
                </button>
              )}

              {currentStep < 4 ? (
                <button
                  key="next-btn"
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#163f5f] rounded-lg hover:bg-[#163f5f]/90 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  Next Step
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  key="submit-btn"
                  type="submit"
                  disabled={isPending}
                  className={`px-6 py-2.5 text-sm font-semibold text-white bg-[#10b981] rounded-lg hover:bg-[#059669] transition-colors flex items-center gap-2 shadow-sm shadow-[#10b981]/20 cursor-pointer ${isPending ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                >
                  <CheckCircle2 size={16} />
                  {isPending ? (isEditing ? "Updating..." : "Publishing...") : isEditing ? "Update Course" : "Publish Course"}
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
