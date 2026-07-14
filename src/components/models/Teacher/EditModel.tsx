import { X, Edit, User, Mail, Phone, MapPin, Calendar, Activity, BookOpen, AlignLeft } from 'lucide-react';
import type { Teacher } from '../../../features/admin/pages/Teachers'
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { TeacherSchema, type TeacherFormValue } from "../../../lib/schema/TeacherSchema";

interface EditModelProps {
    isOpen: boolean;
    onClose: () => void;
    teacher: Teacher | null
}


export default function EditModel({ isOpen, onClose, teacher }: EditModelProps) {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<TeacherFormValue>({
        resolver: zodResolver(TeacherSchema),
        values: {
            Fname: teacher?.name?.split(' ')[0] || '',
            Lname: teacher?.name?.split(' ').slice(1).join(' ') || '',
            email: teacher?.email || '',
            phone: teacher?.phone || '',
            country: teacher?.country || '',
            subject: teacher?.subject || '',
            status: (teacher?.status as any) || 'Active',
            joined: teacher?.joined || '',
            coursesCount: teacher?.courses?.toString() || '0',
            experience: 0,
            bio: teacher?.bio || '',
            linkedin: '',
        }
    });

    const onSubmit = (data: TeacherFormValue) => {
        console.log("Data is valid!", data);
        // onClose();
    }

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };


    if (!isOpen || !teacher)
        return null;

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
                        <div className="w-10 h-10 rounded-xl bg-[#163f5f]/10 flex items-center justify-center text-[#163f5f]">
                            <Edit className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">Edit Teacher</h2>
                            <p className="text-[13px] font-medium text-slate-500">Update teacher details below.</p>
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
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className='flex justify-start items-start pb-5 bg-[#163F5F]/0 p-3 rounded-xl w-full'>
                            <div className="w-16 h-16 rounded-full bg-[#163F5F] flex items-center justify-center text-white text-xl font-bold shrink-0">
                                {getInitials(teacher.name)}
                            </div>
                            <div className="flex flex-col items-center sm:items-start flex-1 text-center sm:text-left pl-3">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">{teacher.name}</h3>
                                <p className="text-sm text-gray-500 mb-3">{teacher.email}</p>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${teacher.status === 'Active' ? 'bg-[#e2f5ed] text-[#1aa06d]' :
                                            teacher.status === 'Inactive' ? 'bg-[#f4f7fa] text-[#8b9ab0]' :
                                                'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {teacher.status}
                                    </span>
                                    <span className="text-sm text-gray-500 font-medium">Joined {teacher.joined}</span>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><User className="w-3.5 h-3.5" /> First Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.Fname ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter first name"
                                    {...register("Fname")}
                                />
                                {errors.Fname && <span className="text-xs text-red-500 mt-1 block">{errors.Fname.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><User className="w-3.5 h-3.5" /> Last Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.Lname ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter last name"
                                    {...register("Lname")}
                                />
                                {errors.Lname && <span className="text-xs text-red-500 mt-1 block">{errors.Lname.message}</span>}
                            </div>
                        </div>
                        <div>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Mail className="w-3.5 h-3.5" /> Email Address <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.email ? 'border-red-500' : 'border-slate-200'}`} placeholder="teacher@example.com"
                                {...register("email")}
                            />
                            {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Phone className="w-3.5 h-3.5" /> Phone Number <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.phone ? 'border-red-500' : 'border-slate-200'}`} placeholder="+1 (555) 000-0000"
                                    {...register("phone")}
                                />
                                {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><MapPin className="w-3.5 h-3.5" /> Country <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.country ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter country"
                                    {...register("country")}
                                />
                                {errors.country && <span className="text-xs text-red-500 mt-1 block">{errors.country.message}</span>}
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Calendar className="w-3.5 h-3.5" /> Date Of Birth <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.joined ? 'border-red-500' : 'border-slate-200'}`} placeholder="dd/mm/yyyy"
                                    {...register("joined")}
                                />
                                {errors.joined && <span className="text-xs text-red-500 mt-1 block">{errors.joined.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Activity className="w-3.5 h-3.5" /> Status <span className="text-red-500">*</span></label>
                                <select className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white border-slate-200"
                                    {...register("status")}>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </div>
                        </div>
                        <div className='flex flex-col w-full'>
                            <label className='flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5'><BookOpen className="w-3.5 h-3.5" /> Subject <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.subject ? 'border-red-500' : 'border-slate-200'}`} placeholder='Subject'
                                {...register("subject")} />
                            {errors.subject && <span className="text-xs text-red-500 mt-1 block">{errors.subject.message}</span>}
                        </div>
                        <div className='flex flex-col w-full'>
                            <label className='flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5'><BookOpen className="w-3.5 h-3.5" /> Assign Courses <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white resize-none ${errors.coursesCount ? 'border-red-500' : 'border-slate-200'}`} placeholder='Enter assigned courses'
                                {...register("coursesCount")} />
                            {errors.coursesCount && <span className="text-xs text-red-500 mt-1 block">{errors.coursesCount.message}</span>}
                        </div>
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><AlignLeft className="w-3.5 h-3.5" /> Bio</label>
                            <textarea className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white min-h-[100px] resize-none ${errors.bio ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter bio"
                                {...register("bio")}
                            />
                            {errors.bio && <span className="text-xs text-red-500 mt-1 block">{errors.bio.message}</span>}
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
                            className="px-6 py-2.5 text-[13px] font-bold text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer"
                        >
                            Update Teacher
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}