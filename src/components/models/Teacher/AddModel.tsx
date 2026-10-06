import { X, User, Mail, Phone, BookOpen, Briefcase, Activity, AlignLeft, Globe } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { type TeacherFormValue, TeacherSchema } from '../../../lib/schema/TeacherSchema';
import { useState } from 'react';
import { useCreateTeacher } from '../../../features/admin/hooks/useTeachers';
import { useCourses } from '../../../features/admin/hooks/useCourses';
import { message, Select } from 'antd';
import CountrySelect from '../../common/CounrtySelect';


interface TeacherModelProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function TeacherModel({ isOpen, onClose }: TeacherModelProps) {
      const [page] = useState("1")
        const [limit] = useState("10")
    const {mutate:createTeacher , isPending} = useCreateTeacher();


        const { data:courses } = useCourses(page, limit);

    const enrolledCourses = courses?.data?.courses?.map((course) => ({
        value: course.id,
        label: course.translations[0].title
    }));

    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<TeacherFormValue>({
        resolver: zodResolver(TeacherSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            phone: '',
            country: '',
            subject: 'Maths',
            experienceYears: 0,
            courseIds: [],
            status: 'ACTIVE',
            bio: '',
            linkedinUrl: ''
        }
    });

    const onSubmit = (data: TeacherFormValue) => {
        const payload = {...data}
        createTeacher(payload as any , {
           onSuccess: () => {
                message.success('Teacher added successfully!');
                onClose();
            },
            onError: (error: any) => {
                const errorMsg = error?.response?.data?.message || error?.response?.data?.error || 'Failed to add Teacher';
                message.error(errorMsg);
            }        })
    };

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/*Backdrop*/}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            >
            </div>
            {/*Model Content*/}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">Add Teacher</h2>
                            <p className="text-[13px] font-medium text-slate-500">Enter teacher details below.</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col flex-1 min-h-0 overflow-hidden'>
                    {/* Scrollable Fields Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><User className="w-3.5 h-3.5" /> First Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.firstName ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter first name"
                                    {...register("firstName")}
                                />
                                {errors.firstName && <span className="text-xs text-red-500 mt-1 block">{errors.firstName.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><User className="w-3.5 h-3.5" /> Last Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.lastName ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter last name"
                                    {...register("lastName")}
                                />
                                {errors.lastName && <span className="text-xs text-red-500 mt-1 block">{errors.lastName.message}</span>}
                            </div>
                        </div>
                        <div>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Mail className="w-3.5 h-3.5" /> Email Address <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.email ? 'border-red-500' : 'border-slate-200'}`} placeholder="teacher@example.com"
                                {...register("email")}
                            />
                            {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Mail className="w-3.5 h-3.5" /> Password <span className="text-red-500">*</span></label>
                                <input type="password" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.password ? 'border-red-500' : 'border-slate-200'}`} placeholder="Password"
                                    {...register("password")}
                                />
                                {errors.password && <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>}
                            </div>
                            <Controller
  name="country"
  control={control}
  render={({ field }) => (
    <CountrySelect
      value={field.value}
      onChange={field.onChange}
      error={errors.country?.message}
    />
  )}
/>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Phone className="w-3.5 h-3.5" /> Phone Number <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.phone ? 'border-red-500' : 'border-slate-200'}`} placeholder="+1 (555) 000-0000"
                                    {...register("phone")}
                                />
                                {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone.message}</span>}
                            </div>
                          <div className='flex flex-col w-full'>
                            <label className='flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5'><BookOpen className="w-3.5 h-3.5" /> Assign Courses <span className="text-red-500">*</span></label>
                            <Controller
                                name="courseIds"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        mode="multiple"
                                        placeholder="Select courses"
                                        className="w-full custom-select"
                                        options={enrolledCourses}
                                        status={errors.courseIds ? 'error' : ''}
                                    />
                                )}
                            />
                            {errors.courseIds && <span className="text-xs text-red-500 mt-1 block">{errors.courseIds.message}</span>}
                        </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Briefcase className="w-3.5 h-3.5" /> Experience (Years) <span className="text-red-500">*</span></label>
                                <input type="number" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.experienceYears ? 'border-red-500' : 'border-slate-200'}`} placeholder="5"
                                    {...register("experienceYears", { valueAsNumber: true })}
                                />
                                {errors.experienceYears && <span className="text-xs text-red-500 mt-1 block">{errors.experienceYears.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Activity className="w-3.5 h-3.5" /> Status <span className="text-red-500">*</span></label>
                                <select className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white border-slate-200"
                                    {...register("status")}>
                                    <option value="ACTIVE">Active</option>
                                    <option value="INACTIVE">Inactive</option>
                                    <option value="PENDING">Pending</option>
                                </select>
                            </div>
                        </div>
                        <div className='flex flex-col w-full'>
                            <label className='flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5'><AlignLeft className="w-3.5 h-3.5" /> Bio</label>
                            <textarea className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white min-h-25 resize-none ${errors.bio ? 'border-red-500' : 'border-slate-200'}`} placeholder='Brief biography and teaching philosphy'
                                {...register("bio")}></textarea>
                            {errors.bio && <span className="text-xs text-red-500 mt-1 block">{errors.bio.message}</span>}
                        </div>
                        <div className='flex flex-col w-full'>
                            <label className='flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5'><Globe className="w-3.5 h-3.5" /> LinkedIn URL</label>
                            <input type='text' className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.linkedinUrl ? 'border-red-500' : 'border-slate-200'}`} placeholder='https://www.linkedin.com/in/teacher'
                                {...register("linkedinUrl")}></input>
                            {errors.linkedinUrl && <span className="text-xs text-red-500 mt-1 block">{errors.linkedinUrl.message}</span>}
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-50"
                        >
                            {isPending ? 'Saving...' : 'Save Teacher'}
                        </button>
                    </div>                </form>

            </div>
        </div>

    )


}
