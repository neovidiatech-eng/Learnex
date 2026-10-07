import React, { useState } from "react";
import { X, Globe, Folder, BookOpen, Users, AlignLeft, UploadCloud, Image as ImageIcon, Trash2, Loader2 } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CategoriesSchema, type CategoryForm } from "../../../lib/schema/CateogriesSchema";
import type { CreateCategoriesPayload } from "../../../types/categories";
import { useCreateCategories } from "../../../features/admin/hooks/useCategories";

interface AddModalProps {
    isOpen: boolean;
    onClose: () => void;
    category?: CreateCategoriesPayload;
}

function AddModal({ isOpen, onClose }: AddModalProps) {
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const { mutate: createCategory, isPending } = useCreateCategories();

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors }
    } = useForm<CategoryForm>({
        resolver: zodResolver(CategoriesSchema),
        defaultValues: {
            name: '',
            description: '',
            coursesCount: 1,
            studentsCount: 1,
            locale: 'en',
            image: undefined,
        }
    });

    const handleClose = () => {
        reset();
        setImagePreview(null);
        onClose();
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setValue("image", file, { shouldValidate: true });
            const url = URL.createObjectURL(file);
            setImagePreview(url);
        }
    };

    const removeImage = () => {
        setValue("image", undefined, { shouldValidate: true });
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }
        setImagePreview(null);
    };

    const onSubmit = (data: CategoryForm) => {
        createCategory({
            name: data.name,
            description: data.description,
            slug: data.name.toLowerCase().replace(/\s+/g, '_'),
            // coursesCount: data.coursesCount,
            // studentsCount: data.studentsCount,
            locale: data.locale || "en",
            image: data.image as File,
        }, {
            onSuccess: () => {
                handleClose();
            }
        })
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={handleClose}
            />

            {/* Modal Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-100 max-h-[90vh]">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#163f5f]/10 flex items-center justify-center text-[#163f5f]">
                            <Globe className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">Add New Category</h2>
                            <p className="text-[12px] font-medium text-slate-500">Enter category details and upload an image.</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleClose}
                        className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

                        {/* Image Upload Box with Preview */}
                        <div>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                <ImageIcon className="w-3.5 h-3.5" /> Category Image
                            </label>

                            {imagePreview ? (
                                <div className="relative w-full h-36 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center group">
                                    <img
                                        src={imagePreview}
                                        alt="Category preview"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                        <label className="px-3 py-1.5 bg-white text-[#163f5f] text-xs font-semibold rounded-lg shadow-sm hover:bg-slate-50 cursor-pointer transition-colors">
                                            Change
                                            <input
                                                type="file"
                                                accept="image/png, image/jpeg, image/webp"
                                                onChange={handleImageChange}
                                                className="hidden"
                                            />
                                        </label>
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
                                            title="Remove image"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <label className={`relative border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center text-center transition-all cursor-pointer group bg-slate-50/60 hover:bg-slate-50 hover:border-[#163f5f]/40 ${errors.image ? 'border-red-400 bg-red-50/20' : 'border-slate-200'}`}>
                                    <input
                                        type="file"
                                        accept="image/png, image/jpeg, image/webp"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                    <div className="w-10 h-10 rounded-xl bg-[#163f5f]/10 group-hover:bg-[#163f5f]/15 text-[#163f5f] flex items-center justify-center mb-2 transition-colors">
                                        <UploadCloud className="w-5 h-5" />
                                    </div>
                                    <p className="text-xs font-semibold text-slate-700">
                                        <span className="text-[#163f5f] group-hover:underline">Click to upload</span> or drag & drop
                                    </p>
                                    <p className="text-[11px] text-slate-400 mt-0.5">PNG, JPG, WEBP (Max 5MB)</p>
                                </label>
                            )}
                            {errors.image && (
                                <span className="text-xs text-red-500 mt-1 block">{errors.image.message as string}</span>
                            )}
                        </div>

                        {/* Name and Courses */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Folder className="w-3.5 h-3.5" /> Category Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.name ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder="e.g. Web Development"
                                    {...register("name")}
                                />
                                {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
                            </div>

                            <div>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <BookOpen className="w-3.5 h-3.5" /> Courses Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.coursesCount ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder="0"
                                    {...register("coursesCount", { valueAsNumber: true })}
                                />
                                {errors.coursesCount && <span className="text-xs text-red-500 mt-1 block">{errors.coursesCount.message}</span>}
                            </div>
                        </div>

                        {/* Students Number */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Users className="w-3.5 h-3.5" /> Students Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.studentsCount ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder="0"
                                    {...register("studentsCount", { valueAsNumber: true })}
                                />
                                {errors.studentsCount && <span className="text-xs text-red-500 mt-1 block">{errors.studentsCount.message}</span>}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                <AlignLeft className="w-3.5 h-3.5" /> Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white min-h-[90px] resize-none ${errors.description ? 'border-red-500' : 'border-slate-200'}`}
                                placeholder="Enter category description..."
                                {...register("description")}
                            />
                            {errors.description && <span className="text-xs text-red-500 mt-1 block">{errors.description.message}</span>}
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-5 py-2 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                            disabled={isPending}
                        >
                            Cancel
                        </button>
                        {isPending ? (
                            <div className="px-6 py-2 text-[13px] font-semibold text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-xl transition-all shadow-sm hover:shadow cursor-pointer flex items-center gap-2" >
                            <Loader2 className="animate-spin" />
                            <span>Saving...</span>
                            </div>
                    ):(
                    <button
                        type="submit"
                        className="px-6 py-2 text-[13px] font-semibold text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-xl transition-all shadow-sm hover:shadow cursor-pointer"
                    >
                        Save Category
                    </button>
                        )}

            </div>
        </form>
            </div >
        </div >
    );
}

export default AddModal;