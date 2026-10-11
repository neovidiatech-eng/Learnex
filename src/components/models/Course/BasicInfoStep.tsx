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
  const { id } = useParams();
  const { data: courseData } = useGetCourseById(id);
  const currentInstructor = courseData?.data?.course?.instructor;
  const currentInstructorId = courseData?.data?.course?.instructorId;

  const { data: categories, isLoading: categoryLoading } = useGetCategories();
  const { data: teachersData, isLoading: teachersLoading } = useTeachers("1", "50");
  const teachers = teachersData?.data?.teachers || [];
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
            disabled={teachersLoading}
            className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full appearance-none bg-white text-sm text-gray-700 disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.instructor ? 'border-red-500' : 'border-gray-200'}`}
          >
            {teachersLoading ? (
              <option value="" disabled>Loading instructors...</option>
            ) : (
              <>
                <option value="">Select instructor</option>
                {currentInstructor && currentInstructorId && !teachers.some((t) => t.id === currentInstructorId || t.user?.id === currentInstructorId) && (
                  <option key={currentInstructorId} value={currentInstructorId}>
                    {currentInstructor.fullName}
                  </option>
                )}
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.user?.fullName}
                  </option>
                ))}
              </>
            )}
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
    </div>
  );
}
