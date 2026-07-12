import { X, User } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { type TeacherFormValue, TeacherSchema } from '../../../lib/schema/TeacherSchema';


interface TeacherModelProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function TeacherModel({ isOpen, onClose }: TeacherModelProps) {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<TeacherFormValue>({
        resolver: zodResolver(TeacherSchema),
        defaultValues: {
            Fname: '',
            Lname: '',
            email: '',
            phone: '',
            country: '',
            subject: 'Maths',
            experience: 0,
            coursesCount: '0',
            joined: '',
            status: 'Active',
            bio: '',
            linkedin: ''
        }
    });

    const onSubmit = (data: TeacherFormValue) => {
        console.log("Data is valid!", data);
    };

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/*Backdrop*/}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            >
            </div>
            {/*Model Content*/}
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 p-6 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
                <div className='flex flex-row items-center justify-between'>
                    <h1 className='text-xl font-semibold text-[#163F5F]'>Add Teacher</h1>
                    <button >
                        <X onClick={onClose} className='hover:cursor-pointer hover:scale-110 transition-colors' />
                    </button>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col min-h-0'>
                    {/* Scrollable Fields Area */}
                    <div className="flex flex-col gap-5 overflow-y-auto pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className='flex justify-center items-center'>
                            <div className=' w-30 h-30 rounded-full border border-gray-200 bg-[#EEF4F9] flex items-center justify-center'>
                                <User className='w-15 h-15 text-[#163F5F]' />
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.Fname ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter first name"
                                    {...register("Fname")}
                                />
                                {errors.Fname && <span className="text-xs text-red-500 mt-1 block">{errors.Fname.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.Lname ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter last name"
                                    {...register("Lname")}
                                />
                                {errors.Lname && <span className="text-xs text-red-500 mt-1 block">{errors.Lname.message}</span>}
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address <span className="text-red-500">*</span></label>
                            <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="teacher@example.com"
                                {...register("email")}
                            />
                            {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.phone ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="+1 (555) 000-0000"
                                    {...register("phone")}
                                />
                                {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Subject/Expertise <span className="text-red-500">*</span></label>
                                <select className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm text-black"
                                    {...register("subject")}>
                                    <option value="Maths">Maths</option>
                                    <option value="Science">Science</option>
                                    <option value="History">History</option>
                                    <option value="Computer Science">Computer Science</option>
                                    <option value="English">English</option>
                                    <option value="Chemistry">Chemistry</option>
                                    <option value="Physics">Physics</option>
                                </select>
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col gap-1 w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Experience (Years) <span className="text-red-500">*</span></label>
                                <input type="number" className={`w-full h-10 px-3 rounded-lg border ${errors.experience ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="5"
                                    {...register("experience", { valueAsNumber: true })}
                                />
                                {errors.experience && <span className="text-xs text-red-500 mt-1 block">{errors.experience.message}</span>}
                            </div>
                            <div className='flex flex-col gap-1 w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status <span className="text-red-500">*</span></label>
                                <select className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm text-black"
                                    {...register("status")}>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </div>


                        </div>
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>Bio</label>
                            <textarea className={`w-full h-24 px-3 py-2 rounded-lg border ${errors.bio ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm resize-none text-black`} placeholder='Brief biography and teaching philosphy'
                                {...register("bio")}></textarea>
                            {errors.bio && <span className="text-xs text-red-500 mt-1 block">{errors.bio.message}</span>}
                        </div>
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>LinkedIn URL</label>
                            <input type='text' className={`w-full h-10 px-3 py-2 rounded-lg border ${errors.linkedin ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black`} placeholder='https://www.linkedin.com/in/teacher'
                                {...register("linkedin")}></input>
                            {errors.linkedin && <span className="text-xs text-red-500 mt-1 block">{errors.linkedin.message}</span>}
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-gray-100 shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-lg transition-colors cursor-pointer shadow-sm"
                        >
                            Save Teacher
                        </button>
                    </div>                </form>

            </div>
        </div>

    )


}
