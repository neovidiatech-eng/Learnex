import { X } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";

export default function BasicInfoStep() {
  const { register, formState: { errors }, watch, setValue } = useFormContext<CourseFormData>();
  const tags = watch("tags") || [];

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
              className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full appearance-none bg-white text-sm text-gray-700 ${errors.category ? 'border-red-500' : 'border-gray-200'}`}
            >
              <option value="">Select a category</option>
              <option value="technology">Technology</option>
              <option value="business">Business</option>
              <option value="design">Design</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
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
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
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
            <option value="">Select instructor</option>
            <option value="dr-emily">Dr. Emily Carter</option>
            <option value="john-doe">John Doe</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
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
              {tag} <X size={14} className="cursor-pointer hover:text-red-500" onClick={() => removeTag(tag)}/>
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
