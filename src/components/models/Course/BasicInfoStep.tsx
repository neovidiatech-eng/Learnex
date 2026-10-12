import { useState, useEffect } from "react";
import { X, Loader2, ChevronDown } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";
import { useParams } from "react-router-dom";
import { useGetCategories } from "../../../features/admin/hooks/useCategories";
import { useTeachers } from "../../../features/admin/hooks/useTeachers";
import { useGetCourseById } from "../../../features/admin/hooks/useCourses";

export default function BasicInfoStep() {
  const { register, formState: { errors }, watch, setValue } = useFormContext<CourseFormData>();
  const tags = watch("tags") || [];
  const whatYouWillLearn = watch("whatYouWillLearn") || [];
  const [learnInput, setLearnInput] = useState("");

  const { id } = useParams();
  const { data: courseData } = useGetCourseById(id);
  const currentInstructor = courseData?.data?.course?.instructor;
  const currentInstructorId = courseData?.data?.course?.instructorId || currentInstructor?.id;

  const { data: categories, isLoading: categoryLoading } = useGetCategories();
  const { data: teachersData, isLoading: teachersLoading } = useTeachers("1", "50");
  const teachers = teachersData?.data?.teachers || [];

  useEffect(() => {
    if (!currentInstructorId || teachers.length === 0) return;
    const match = teachers.find(
      (t) => t.id === currentInstructorId || t.user?.id === currentInstructorId
    );
    if (match) {
      setValue("instructor", match.id);
    }
  }, [currentInstructorId, teachers, setValue]);

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.currentTarget.value) {
      e.preventDefault();
      const newTag = e.currentTarget.value.trim();
      if (newTag && !tags.includes(newTag)) {
        setValue("tags", [...tags, newTag], { shouldValidate: true });
      }
      e.currentTarget.value = "";
    }
  };

  const removeTag = (tagToRemove: string) => {
    setValue("tags", tags.filter(t => t !== tagToRemove), { shouldValidate: true });
  };

  const handleAddLearnItem = () => {
    const val = learnInput.trim();
    if (val && !whatYouWillLearn.includes(val)) {
      setValue("whatYouWillLearn", [...whatYouWillLearn, val], { shouldValidate: true });
      setLearnInput("");
    }
  };

  const handleLearnKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddLearnItem();
    }
  };

  const removeLearnItem = (indexToRemove: number) => {
    setValue(
      "whatYouWillLearn",
      whatYouWillLearn.filter((_, idx) => idx !== indexToRemove),
      { shouldValidate: true }
    );
  };

  return (
    <div className="space-y-5">
      {/* Course Title */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">
          Course Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register("title")}
          placeholder="e.g. Complete Web Development 2024"
          className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full text-sm placeholder:text-gray-400 ${errors.title ? 'border-red-500' : 'border-gray-200'}`}
        />
        {errors.title && <span className="text-xs text-red-500">{errors.title.message}</span>}
      </div>

      {/* Category and Level */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">
            Category <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              {...register("category")}
              disabled={categoryLoading}
              className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full appearance-none bg-white text-sm text-gray-700 disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.category ? 'border-red-500' : 'border-gray-200'}`}
            >
              {categoryLoading ? (
                <option value="" disabled>Loading categories...</option>
              ) : (
                <>
                  <option value="">Select a category</option>
                  {categories?.data?.categories?.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat?.translations?.[0]?.name || cat.slug}</option>
                  ))}
                </>
              )}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
              {categoryLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </div>
          </div>
          {errors.category && <span className="text-xs text-red-500">{errors.category.message}</span>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Level</label>
          <div className="relative">
            <select
              {...register("level")}
              className="border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full appearance-none bg-white text-sm text-gray-700"
            >
              <option value="">Select level</option>
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
              <option value="ALL_LEVELS">All Levels</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={4}
          {...register("description")}
          placeholder="What will students learn in this course?"
          className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full resize-none text-sm placeholder:text-gray-400 ${errors.description ? 'border-red-500' : 'border-gray-200'}`}
        ></textarea>
        {errors.description && <span className="text-xs text-red-500">{errors.description.message}</span>}
      </div>

      {/* Instructor */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">
          Instructor <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            {...register("instructor")}
            className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full appearance-none bg-white text-sm text-gray-700 ${errors.instructor ? 'border-red-500' : 'border-gray-200'}`}
          >
            <option value="">{teachersLoading ? "Loading instructors..." : "Select instructor"}</option>
            {currentInstructor && currentInstructorId && !teachers.some((t) => t.id === currentInstructorId) && (
              <option key={currentInstructorId} value={currentInstructorId}>
                {currentInstructor.fullName}
              </option>
            )}
            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.user?.fullName || teacher.subject || teacher.id}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
            {teachersLoading ? (
              <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </div>
        </div>
        {errors.instructor && <span className="text-xs text-red-500">{errors.instructor.message}</span>}
      </div>

      {/* Tags */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Tags</label>
        <div className="border border-gray-200 rounded-lg px-3 py-2.5 focus-within:ring-2 focus-within:ring-[#163f5f]/20 focus-within:border-[#163f5f] flex flex-wrap gap-2 items-center bg-white min-h-11.5">
          {tags.map((tag, index) => (
            <span key={index} className="flex items-center gap-1.5 bg-[#f0f4f8] text-[#163f5f] px-2.5 py-1 rounded-md text-xs font-medium">
              {tag} <X size={14} className="cursor-pointer hover:text-red-500" onClick={() => removeTag(tag)} />
            </span>
          ))}
          <input
            type="text"
            placeholder="Add tag..."
            className="flex-1 min-w-30 outline-none text-sm placeholder:text-gray-400 bg-transparent"
            onKeyDown={handleAddTag}
          />
        </div>
        <span className="text-xs text-gray-400 mt-1 font-medium">Press Enter to add tags</span>
      </div>

      {/* What You'll Learn */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">What You'll Learn</label>
        <div className="border border-gray-200 rounded-lg p-3 bg-white space-y-2.5">
          {whatYouWillLearn.length > 0 && (
            <div className="flex flex-col gap-2">
              {whatYouWillLearn.map((item, index) => (
                <div key={index} className="flex items-center justify-between bg-[#f0f4f8] text-[#163f5f] px-3 py-2 rounded-lg text-sm">
                  <span className="flex-1 font-medium">{item}</span>
                  <X size={15} className="cursor-pointer text-gray-400 hover:text-red-500 shrink-0 ml-2" onClick={() => removeLearnItem(index)} />
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input
              type="text"
              value={learnInput}
              onChange={(e) => setLearnInput(e.target.value)}
              onKeyDown={handleLearnKeyDown}
              onBlur={handleAddLearnItem}
              placeholder="e.g. Master modern React with TypeScript"
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#163f5f]"
            />
            <button
              type="button"
              onClick={handleAddLearnItem}
              className="bg-[#163f5f] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#163f5f]/90 transition-colors shrink-0 cursor-pointer"
            >
              Add
            </button>
          </div>
        </div>
        <span className="text-xs text-gray-400 font-medium">Add key skills or knowledge points students will gain.</span>
      </div>

      {/* Certificate Checkbox */}
      <div className="pt-2">
        <label className="flex items-center gap-3 p-3.5 bg-[#f8fafc] border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
          <input
            type="checkbox"
            {...register("hasCertificate")}
            className="w-4 h-4 text-[#163f5f] rounded border-gray-300 focus:ring-[#163f5f] cursor-pointer"
          />
          <div>
            <span className="text-sm font-semibold text-[#163f5f]">Include Certificate of Completion</span>
            <p className="text-xs text-gray-500 mt-0.5">Students will be granted a certificate upon finishing all lessons.</p>
          </div>
        </label>
      </div>
    </div>
  );
}
