import { CheckCircle2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";

export default function PublishStep() {
  const { watch } = useFormContext<CourseFormData>();
  const title = watch("title");
  const category = watch("category");
  const instructor = watch("instructor");
  const sections = watch("sections");
  const originalPrice = watch("originalPrice");
  const publishSettings = watch("publishSettings");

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

      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Title</span>
          <span className="font-medium text-gray-900">{title || "Not set"}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Category</span>
          <span className="font-medium text-gray-900 capitalize">{category || "Not set"}</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
          <span className="text-gray-500">Instructor</span>
          <span className="font-medium text-gray-900 capitalize">{instructor?.replace('-', ' ') || "Not set"}</span>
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
