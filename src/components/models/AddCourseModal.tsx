import { useState } from "react";
import { ArrowLeft, ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import Stepper from "../ui/Stepper";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { courseSchema, type CourseFormData } from "../../lib/schema/CourseSchema";

import BasicInfoStep from "./course-steps/BasicInfoStep";
import ContentStep from "./course-steps/ContentStep";
import CurriculumStep from "./course-steps/CurriculumStep";
import PricingStep from "./course-steps/PricingStep";
import PublishStep from "./course-steps/PublishStep";

export default function AddCourseModal() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;
  const [currentStep, setCurrentStep] = useState(0);

  // Mock initial data if we are editing an existing course
  const initialData: CourseFormData | undefined = isEditing ? {
    title: "Complete Web Development 2024",
    category: "technology",
    level: "beginner",
    description: "Learn HTML, CSS, JavaScript, React, Node, and more!",
    instructor: "john-doe",
    originalPrice: 199,
    salePrice: 149,
    enrollmentType: "paid",
    publishSettings: "schedule",
    duration: 45,
    lessons: 120,
    language: "english",
    tags: ["React", "JavaScript", "Web"],
    sections: [
      {
        title: "Introduction",
        lessons: [
          { title: "Course Overview", duration: 5, type: "video" },
          { title: "Development Setup", duration: 15, type: "video" }
        ]
      }
    ]
  } : undefined;

  const methods = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    mode: "onTouched",
    defaultValues: initialData || {
      title: "",
      category: "",
      level: "",
      description: "",
      instructor: "",
      tags: [],
      enrollmentType: "paid",
      publishSettings: "immediate",
      sections: [{ title: "", lessons: [{ title: "", duration: 0, type: "video" }] }]
    },
  });

  const { trigger, handleSubmit } = methods;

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
    if (isEditing) {
      console.log("Updating course...", data);
    } else {
      console.log("Creating new course...", data);
    }
    navigate("/courses");
  };

  const onInvalid = (errors: any) => {
    console.log("Form Validation Errors:", errors);
    alert("Please make sure all required fields in previous steps are filled correctly.");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative">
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
          <form onSubmit={handleSubmit(onSubmit, onInvalid)}>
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
                  className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center gap-2"
                >
                  <ChevronLeft size={16} />
                  Back
                </button>
              )}
              
              {currentStep < 4 ? (
                <button 
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#163f5f] rounded-lg hover:bg-[#163f5f]/90 transition-colors flex items-center gap-2"
                >
                  Next Step
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button 
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#10b981] rounded-lg hover:bg-[#059669] transition-colors flex items-center gap-2 shadow-sm shadow-[#10b981]/20"
                >
                  <CheckCircle2 size={16} />
                  {isEditing ? "Update Course" : "Publish Course"}
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
