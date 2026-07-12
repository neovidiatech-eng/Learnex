import { X, Globe } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type CategoryForm, CategoriesSchema } from "../../../lib/schema/CateogriesSchema";


import type { CategoryCard } from '../../../features/admin/pages/Categories/CatCard';

const THEMES = [
    { id: 'indigo', bgColor: 'bg-indigo-100', iconColor: 'text-indigo-600' },
    { id: 'blue', bgColor: 'bg-blue-100', iconColor: 'text-blue-600' },
    { id: 'pink', bgColor: 'bg-pink-100', iconColor: 'text-pink-600' },
    { id: 'orange', bgColor: 'bg-orange-100', iconColor: 'text-orange-600' },
    { id: 'emerald', bgColor: 'bg-emerald-100', iconColor: 'text-emerald-600' },
];

interface EditModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: CategoryCard | null
}
function EditModal({ isOpen, onClose, category }: EditModalProps) {

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors }
    } = useForm<CategoryForm>({
        resolver: zodResolver(CategoriesSchema),
        values: {
            title: category?.title || '',
            coursesNum: category?.coursesNum || 0,
            studentsNum: category?.studentsNum || 0,
            description: '',
            bgColor: category?.bgColor || '',
            iconColor: category?.iconColor || ''
        }
    })

    const currentBgColor = watch("bgColor");
    const currentIconColor = watch("iconColor");

    const onSubmit = (data: CategoryForm) => {
        console.log('Data is valid:', data);

    }


    if (!isOpen || !category)
        return null;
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



                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col min-h-0 w-full'>
                    <div className="flex flex-col gap-5 overflow-y-auto pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className='flex justify-center items-center'>
                            <div className={`w-30 h-30 rounded-full border border-gray-200 ${currentBgColor || 'bg-gray-100'} flex items-center justify-center transition-colors duration-300`}>
                                <Globe className={`${currentIconColor || 'text-gray-400'} w-15 h-15 transition-colors duration-300`} />
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.title ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter category name"
                                    {...register("title")}
                                />
                                {errors.title && <span className="text-xs text-red-500 mt-1 block">{errors.title.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Courses Number <span className="text-red-500">*</span></label>
                                <input type="number" className={`w-full h-10 px-3 rounded-lg border ${errors.coursesNum ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter courses number"
                                    {...register("coursesNum", { valueAsNumber: true })}
                                />
                                {errors.coursesNum && <span className="text-xs text-red-500 mt-1 block">{errors.coursesNum.message}</span>}
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full sm:w-1/2 pr-0 sm:pr-2.5'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Students Number <span className="text-red-500">*</span></label>
                                <input type="number" className={`w-full h-10 px-3 rounded-lg border ${errors.studentsNum ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter students number"
                                    {...register("studentsNum", { valueAsNumber: true })}
                                />
                                {errors.studentsNum && <span className="text-xs text-red-500 mt-1 block">{errors.studentsNum.message}</span>}
                            </div>
                        </div>
                        
                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea className={`w-full max-h-32 min-h-20 px-3 py-2 rounded-lg border ${errors.description ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter category description"
                                {...register("description")}
                            />
                            {errors.description && <span className="text-xs text-red-500 mt-1 block">{errors.description.message}</span>}
                        </div>

                        <div className="w-full mt-2 pb-6 ">
                            <label className="block text-sm font-medium text-gray-700 mb-3">Select Theme Color</label>
                            <div className="flex flex-row flex-wrap gap-4 px-2 py-1">
                                {THEMES.map((theme) => (
                                    <button
                                        key={theme.id}
                                        type="button"
                                        onClick={() => {
                                            setValue('bgColor', theme.bgColor);
                                            setValue('iconColor', theme.iconColor);
                                        }}
                                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${theme.bgColor} ${currentBgColor === theme.bgColor ? 'ring-2 ring-offset-1 ring-gray-400 scale-110' : 'hover:scale-105 hover:cursor-pointer'}`}
                                    >
                                        <Globe className={`${theme.iconColor} w-6 h-6`} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Fixed Footer Buttons */}
                    < div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-gray-100 shrink-0">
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
                            Save Category
                        </button>
                    </div>
                </form >
            </div >
        </div >)
}

export default EditModal