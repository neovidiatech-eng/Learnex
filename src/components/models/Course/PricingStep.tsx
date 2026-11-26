import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";

export default function PricingStep() {
  const { t } = useTranslation();
  const { register, formState: { errors } } = useFormContext<CourseFormData>();

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
         <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">{t('courses.originalPrice', 'Original Price')} ($) <span className="text-red-500">*</span></label>
            <input 
              type="number" 
              {...register("originalPrice", { valueAsNumber: true })}
              placeholder="99" 
              className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full text-sm placeholder:text-gray-400 ${errors.originalPrice ? 'border-red-500' : 'border-gray-200'}`} 
            />
            {errors.originalPrice && <span className="text-xs text-red-500">{errors.originalPrice.message}</span>}
         </div>
         <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">{t('courses.salePrice', 'Sale Price')} ($)</label>
            <input 
              type="number" 
              {...register("salePrice", { valueAsNumber: true })}
              placeholder="79" 
              className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] w-full text-sm placeholder:text-gray-400 ${errors.salePrice ? 'border-red-500' : 'border-gray-200'}`} 
            />
            <span className="text-xs text-gray-400 mt-1">{t('coupons.optional', '(Optional)')}</span>
         </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">{t('courseDetails.courseType', 'Enrollment Type')}</label>
        
        <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
          <input type="radio" value="PAID" {...register("enrollmentType")} className="mt-1 accent-[#163f5f]" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900">{t('courses.paid', 'Paid')}</span>
            <span className="text-xs text-gray-500">{t('courses.studentsPayPrice', 'Students pay the listed price')}</span>
          </div>
        </label>

        <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
          <input type="radio" value="FREE" {...register("enrollmentType")} className="mt-1 accent-[#163f5f]" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900">{t('courseDetails.free', 'Free')}</span>
            <span className="text-xs text-gray-500">{t('courses.isFree', 'This is a free course')}</span>
          </div>
        </label>

        <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
          <input type="radio" value="SUBSCRIPTION" {...register("enrollmentType")} className="mt-1 accent-[#163f5f]" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900">{t('plans.package', 'Subscription')}</span>
            <span className="text-xs text-gray-500">{t('courses.availableWithSubscription', 'Available with platform subscription')}</span>
          </div>
        </label>
      </div>
    </div>
  );
}
