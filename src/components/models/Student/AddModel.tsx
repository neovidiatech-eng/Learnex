
import { X, User, Mail, Phone, MapPin, Calendar, Activity, BookOpen, AlignLeft } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { DatePicker, Select, message } from 'antd';
import dayjs from 'dayjs';
import { StudentSchema, type StudentFormValue } from '../../../lib/schema/StudentSchema';
import { useCourses } from '../../../features/admin/hooks/useCourses';
import { useCreateStudent } from '../../../features/admin/hooks/useStudents';
import { useState } from 'react';

interface StudentModelProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function StudentModel({ isOpen, onClose }: StudentModelProps) {
    const [page] = useState("1")
    const [limit] = useState("10")
    const { data:courses } = useCourses(page, limit);
    const { mutate: createStudent, isPending } = useCreateStudent();

    const enrolledCourses = courses?.data?.courses?.map((course) => ({
        value: course.id,
        label: course.translations[0].title
    }));

    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<StudentFormValue>({
        resolver: zodResolver(StudentSchema),
        defaultValues: {
            firstName: "",
  lastName: "",
  email: "",
  password: "",
  phone: "",
  country: "",
  dateOfBirth: "",
  status: "ACTIVE",
  notes: "",
  courseIds: [],
}
    });

    const onSubmit = (data: StudentFormValue) => {
        const payload = { ...data };
        if (!payload.notes || payload.notes.trim() === '') {
            delete payload.notes;
        }

        createStudent(payload as any, {
            onSuccess: () => {
                message.success('Student added successfully!');
                onClose();
            },
            onError: (error: any) => {
                const errorMsg = error?.response?.data?.message || error?.response?.data?.error || 'Failed to add student';
                message.error(errorMsg);
            }
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center ">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">Add New Student</h2>
                            <p className="text-[13px] font-medium text-slate-500">Enter student details below.</p>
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

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0 overflow-hidden">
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
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.email ? 'border-red-500' : 'border-slate-200'}`} placeholder="student@example.com"
                                {...register("email")}
                            />
                            {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
                        </div>
                        <div>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Password <span className="text-red-500">*</span></label>
                            <input type="password" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.password ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter password (min 8 characters)"
                                {...register("password")}
                            />
                            {errors.password && <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>}
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Phone className="w-3.5 h-3.5" /> Phone Number <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.phone ? 'border-red-500' : 'border-slate-200'}`} placeholder="+1 (555) 000-0000"
                                    {...register("phone")}
                                />
                                {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><MapPin className="w-3.5 h-3.5" /> Country <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.country ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter country"
                                    {...register("country")}
                                />
                                {errors.country && <span className="text-xs text-red-500 mt-1 block">{errors.country.message}</span>}
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Calendar className="w-3.5 h-3.5" /> Date Of Birth <span className="text-red-500">*</span></label>
                                <Controller
                                    name="dateOfBirth"
                                    control={control}
                                    render={({ field }) => (
                                        <DatePicker
                                            {...field}
                                            value={field.value ? dayjs(field.value) : null}
                                            onChange={(_, dateString) => field.onChange(dateString)}
                                            className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.dateOfBirth ? 'border-red-500' : 'border-slate-200'}`}
                                            format="YYYY-MM-DD"
                                        />
                                    )}
                                />
                                {errors.dateOfBirth && <span className="text-xs text-red-500 mt-1 block">{errors.dateOfBirth.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Activity className="w-3.5 h-3.5" /> Status <span className="text-red-500">*</span></label>
                                <select className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white border-slate-200"
                                    {...register("status")}>
                                    <option value="ACTIVE">Active</option>
                                    <option value="PENDING_VERIFICATION">Pending Verification</option>
                                    <option value="PENDING_REVIEW">Pending Review</option>
                                    <option value="SUSPENDED">Suspended</option>
                                    <option value="BLOCKED">Blocked</option>
                                </select>
                            </div>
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
                        <div className='flex flex-col w-full'>
                            <label className='flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5'><AlignLeft className="w-3.5 h-3.5" /> Notes</label>
                            <textarea className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white min-h-25 resize-none ${errors.notes ? 'border-red-500' : 'border-slate-200'}`} placeholder='Any notes about this student'
                                {...register("notes")}></textarea>
                            {errors.notes && <span className="text-xs text-red-500 mt-1 block">{errors.notes.message}</span>}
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
                            className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isPending ? 'Saving...' : 'Save Student'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}