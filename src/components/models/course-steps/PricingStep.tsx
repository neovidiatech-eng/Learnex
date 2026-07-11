import { useFormContext } from "react-hook-form";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";

export default function PricingStep() {
  const { register, formState: { errors } } = useFormContext<CourseFormData>();

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
         <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Original Price ($) <span className="text-red-500">*</span></label>
            <input 
              type="number" 
              {...register("originalPrice", { valueAsNumber: true })}
              placeholder="99" 
              className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full text-sm placeholder:text-gray-400 ${errors.originalPrice ? 'border-red-500' : 'border-gray-200'}`} 
            />
            {errors.originalPrice && <span className="text-xs text-red-500">{errors.originalPrice.message}</span>}
         </div>
         <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Sale Price ($)</label>
            <input 
              type="number" 
              {...register("salePrice", { valueAsNumber: true })}
              placeholder="79" 
              className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full text-sm placeholder:text-gray-400 ${errors.salePrice ? 'border-red-500' : 'border-gray-200'}`} 
            />
            <span className="text-xs text-gray-400 mt-1">Leave empty for no discount</span>
         </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Enrollment Type</label>
        
        <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
          <input type="radio" value="paid" {...register("enrollmentType")} className="mt-1 accent-[#163f5f]" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900">Paid</span>
            <span className="text-xs text-gray-500">Students pay the listed price</span>
          </div>
        </label>

        <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
          <input type="radio" value="free" {...register("enrollmentType")} className="mt-1 accent-[#163f5f]" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900">Free</span>
            <span className="text-xs text-gray-500">Open to all users</span>
          </div>
        </label>

        <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
          <input type="radio" value="subscription" {...register("enrollmentType")} className="mt-1 accent-[#163f5f]" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900">Subscription</span>
            <span className="text-xs text-gray-500">Available with platform subscription</span>
          </div>
        </label>
      </div>
    </div>
  );
}
