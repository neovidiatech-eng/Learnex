
import { X, User } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { StudentSchema, type StudentFormValue } from '../../../lib/schema/StudentSchema';

interface StudentModelProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function StudentModel({ isOpen, onClose }: StudentModelProps) {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<StudentFormValue>({
        resolver: zodResolver(StudentSchema),
        defaultValues: {
            Fname: '',
            Lname: '',
            email: '',
            phone: '',
            country: '',
            status: 'Active',
            joined: '',
            courses: 0,
            notes: ''
        }
    });

    const onSubmit = (data: StudentFormValue) => {
        console.log("Data is valid!", data);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center ">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 p-6 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between mb-6 shrink-0">
                    <h2 className="text-xl font-bold text-[#163f5f]">Add New Student</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col min-h-0">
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
                            <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="student@example.com"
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
                                <label className="block text-sm font-medium text-gray-700 mb-1">Country <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.country ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter country"
                                    {...register("country")}
                                />
                                {errors.country && <span className="text-xs text-red-500 mt-1 block">{errors.country.message}</span>}
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col gap-1 w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date Of Birth <span className="text-red-500">*</span></label>
                                <input type="date" className={`w-full h-10 px-3 rounded-lg border ${errors.joined ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="dd/mm/yyyy"
                                    {...register("joined")}
                                />
                                {errors.joined && <span className="text-xs text-red-500 mt-1 block">{errors.joined.message}</span>}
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
                            <label className='block text-sm font-medium text-gray-700 mb-1'>Assign Courses <span className="text-red-500">*</span></label>
                            <input type="number" className={`w-full px-3 py-2 rounded-lg border ${errors.courses ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm resize-none text-black`} placeholder='Enter assigned courses'
                                {...register("courses", { valueAsNumber: true })} />
                            {errors.courses && <span className="text-xs text-red-500 mt-1 block">{errors.courses.message}</span>}
                        </div>
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>Notes</label>
                            <textarea className={`w-full h-24 px-3 py-2 rounded-lg border ${errors.notes ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm resize-none text-black`} placeholder='Any notes about this student'
                                {...register("notes")}></textarea>
                            {errors.notes && <span className="text-xs text-red-500 mt-1 block">{errors.notes.message}</span>}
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
                            Save Student
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}