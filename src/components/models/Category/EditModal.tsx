import { useState, useEffect } from 'react';
import { X, Globe, Edit, Folder, BookOpen, Users, AlignLeft, Palette } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type CategoryForm, CategoriesSchema } from "../../../lib/schema/CateogriesSchema";
import type { Categories } from "../../../types/categories";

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
    category: Categories | null
}
function EditModal({ isOpen, onClose, category }: EditModalProps) {
    const [currentBgColor, setCurrentBgColor] = useState('');
    const [currentIconColor, setCurrentIconColor] = useState('');

    useEffect(() => {
        if (category) {
            // If the category had color info we could set it here
            setCurrentBgColor('bg-indigo-100');
            setCurrentIconColor('text-indigo-600');
        }
    }, [category]);

    const {
        register,
        handleSubmit,
        
        formState: { errors }
    } = useForm<CategoryForm>({
        resolver: zodResolver(CategoriesSchema),
        values: {
            name: category?.slug || '',
            coursesCount: category?.coursesCount || 0,
            studentsCount: category?.studentsCount || 0,
            description: category?.description || '',
            locale: 'en'
        }
    })

    const onSubmit = (data: CategoryForm) => {
        console.log('Data is valid:', data);

    }


    if (!isOpen || !category)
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
                            <h2 className="text-[16px] font-bold text-slate-900">Edit Category</h2>
                            <p className="text-[13px] font-medium text-slate-500">Update category details below.</p>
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
                
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col flex-1 min-h-0 overflow-hidden w-full'>
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className='flex justify-center items-center'>
                            <div className={`w-30 h-30 rounded-full border border-gray-200 ${currentBgColor || 'bg-gray-100'} flex items-center justify-center transition-colors duration-300`}>
                                <Globe className={`${currentIconColor || 'text-gray-400'} w-15 h-15 transition-colors duration-300`} />
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Folder className="w-3.5 h-3.5" /> Category Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.name ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter category name"
                                    {...register("name")}
                                />
                                {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><BookOpen className="w-3.5 h-3.5" /> Courses Number <span className="text-red-500">*</span></label>
                                <input type="number" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.coursesCount ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter courses number"
                                    {...register("coursesCount", { valueAsNumber: true })}
                                />
                                {errors.coursesCount && <span className="text-xs text-red-500 mt-1 block">{errors.coursesCount.message}</span>}
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full sm:w-1/2 pr-0 sm:pr-2.5'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Users className="w-3.5 h-3.5" /> Students Number <span className="text-red-500">*</span></label>
                                <input type="number" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.studentsCount ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter students number"
                                    {...register("studentsCount", { valueAsNumber: true })}
                                />
                                {errors.studentsCount && <span className="text-xs text-red-500 mt-1 block">{errors.studentsCount.message}</span>}
                            </div>
                        </div>
                        
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><AlignLeft className="w-3.5 h-3.5" /> Description</label>
                            <textarea className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white min-h-[100px] resize-none ${errors.description ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter category description"
                                {...register("description")}
                            />
                            {errors.description && <span className="text-xs text-red-500 mt-1 block">{errors.description.message}</span>}
                        </div>

                        <div className="w-full mt-2 pb-2 ">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3"><Palette className="w-3.5 h-3.5" /> Select Theme Color</label>
                            <div className="flex flex-row flex-wrap gap-4 px-2 py-1">
                                {THEMES.map((theme) => (
                                    <button
                                        key={theme.id}
                                        type="button"
                                        onClick={() => {
                                            setCurrentBgColor(theme.bgColor);
                                            setCurrentIconColor(theme.iconColor);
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
                            Update Category
                        </button>
                    </div>
                </form>
            </div >
        </div >)
}

export default EditModal