import { UploadCloud } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";

export default function ContentStep() {
  const { register, formState: { errors } } = useFormContext<CourseFormData>();

  return (
    <div className="space-y-5">
      {/* Course Thumbnail */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Course Thumbnail</label>
        <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
          <input type="file" {...register("thumbnail")} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/png, image/jpeg" />
          <UploadCloud className="text-[#163f5f] mb-2" size={28} />
          <p className="text-sm text-[#163f5f] font-medium">Upload thumbnail</p>
          <p className="text-xs text-gray-400 mt-1">Drag & drop or click to browse</p>
          <p className="text-xs text-gray-400">PNG, JPG - 1280x720 recommended</p>
          <button type="button" className="mt-4 text-xs font-semibold text-[#163f5f] bg-[#f0f4f8] px-3 py-1.5 rounded-md hover:bg-[#e2e8f0] transition-colors pointer-events-none cursor-pointer">Browse Files</button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Intro Video</label>
        <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
          <input type="file" {...register("introVideo")} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="video/mp4, video/quicktime" />
          <UploadCloud className="text-[#163f5f] mb-2" size={28} />
          <p className="text-sm text-[#163f5f] font-medium">Upload intro video</p>
          <p className="text-xs text-gray-400 mt-1">Drag & drop or click to browse</p>
          <p className="text-xs text-gray-400">MP4, MOV up to 500MB</p>
          <button type="button" className="mt-4 text-xs font-semibold text-[#163f5f] bg-[#f0f4f8] px-3 py-1.5 rounded-md hover:bg-[#e2e8f0] transition-colors pointer-events-none cursor-pointer">Browse Files</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
         <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Duration (hours)</label>
            <input 
              type="number" 
              {...register("duration", { valueAsNumber: true })}
              placeholder="40" 
              className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full text-sm placeholder:text-gray-400 ${errors.duration ? 'border-red-500' : 'border-gray-200'}`} 
            />
            {errors.duration && <span className="text-xs text-red-500">{errors.duration.message}</span>}
         </div>
         <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Number of Lessons</label>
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
        <label className="text-sm font-medium text-gray-700">Language</label>
        <div className="relative">
          <select 
            {...register("language")}
            className="border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full appearance-none bg-white text-sm text-gray-700"
          >
            <option value="english">English</option>
            <option value="arabic">Arabic</option>
            <option value="spanish">Spanish</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
