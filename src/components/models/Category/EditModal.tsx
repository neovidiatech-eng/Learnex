import { useState, useEffect } from 'react';
import { X, Edit, Folder, BookOpen, AlignLeft, Trash2, ImageIcon, UploadCloud, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type CategoryForm, CategoriesSchema } from "../../../lib/schema/CateogriesSchema";
import type { Categories } from "../../../types/categories";
import { useUpdateCategories } from '../../../features/admin/hooks/useCategories';
import { useTranslation } from 'react-i18next';

const getCategoryImageUrl = (cat: Categories | null) => {
    if (!cat) return null;
    const rawImg = cat.image || (cat as any).imageUrl || (cat as any).image_url;
    let img: any = rawImg;
    if (typeof rawImg === 'object' && rawImg !== null && !(rawImg instanceof File)) {
        img = rawImg.url || rawImg.secure_url || rawImg.path || '';
    }

    if (typeof img === 'string' && img.trim()) {
        return img.startsWith('http')
            ? (img.includes('learnx.agro-plus.net') ? img.replace(/^https?:\/\/learnx\.agro-plus\.net/, '') : img)
            : `/uploads/categories/${img.replace(/^(\/?uploads\/categories\/|\/)/, '')}`;
    } else if (img instanceof File) {
        return URL.createObjectURL(img);
    }
    return null;
};

interface EditModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: Categories | null;
}

function EditModal({ isOpen, onClose, category }: EditModalProps) {
    const { t } = useTranslation();
    const [imagePreview, setImagePreview] = useState<string | null>(() => getCategoryImageUrl(category));
    const { mutate: updateCategory, isPending } = useUpdateCategories();

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors }
    } = useForm<CategoryForm>({
        resolver: zodResolver(CategoriesSchema),
        values: {
            name: category?.translations?.[0]?.name || '',
            description: category?.translations?.[0]?.description || '',
            slug: category?.slug || '',
            coursesCount: category?.coursesCount ?? 0,
            locale: category?.translations?.[0]?.locale || 'en',
            image: undefined,
        }
    });

    useEffect(() => {
        if (isOpen && category) {
            setImagePreview(getCategoryImageUrl(category));
        } else if (!isOpen) {
            setImagePreview(null);
        }
    }, [category, isOpen]);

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
        updateCategory(
            {
                id: category!.id,
                data: {
                    name: data.name,
                    description: data.description,
                    slug: data.slug || data.name.toLowerCase().trim().replace(/\s+/g, '-'),
                    locale: data.locale || 'en',
                    image: data.image instanceof File ? data.image : undefined,
                },
            },
            {
                onSuccess: () => {
                    handleClose();
                },
            }
        );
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
                            <Edit className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">{t("modals.categories.editTitle", "Edit Category")}</h2>
                            <p className="text-[12px] font-medium text-slate-500">{t("modals.categories.updateDesc", "Update category details and image.")}</p>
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
                                <ImageIcon className="w-3.5 h-3.5" /> {t("modals.categories.image", "Category Image")}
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
                                            {t("modals.categories.change", "Change")}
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
                                        <span className="text-[#163f5f] group-hover:underline">{t("modals.categories.clickUploadOrDrag", "Click to upload")}</span> {t("modals.categories.orDragAndDrop", "or drag & drop")}
                                    </p>
                                    <p className="text-[11px] text-slate-400 mt-0.5">{t("modals.categories.imageFormats", "PNG, JPG, WEBP (Max 5MB)")}</p>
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
                                    <Folder className="w-3.5 h-3.5" /> {t("modals.categories.categoryName", "Category Name")} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.name ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder={t("modals.categories.categoryNamePlaceholder", "e.g. Web Development")}
                                    {...register("name")}
                                />
                                {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
                            </div>

                            <div>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <BookOpen className="w-3.5 h-3.5" /> {t("modals.categories.coursesNumber", "Courses Number")} <span className="text-red-500">*</span>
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

                        {/* Description */}
                        <div>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                <AlignLeft className="w-3.5 h-3.5" /> {t("modals.categories.description", "Description")} <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white min-h-[90px] resize-none ${errors.description ? 'border-red-500' : 'border-slate-200'}`}
                                placeholder={t("modals.categories.descriptionPlaceholder", "Enter category description...")}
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
                            {t("common.cancel", "Cancel")}
                        </button>
                        {isPending ? (
                            <div className="px-6 py-2 text-[13px] font-semibold text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-xl transition-all shadow-sm hover:shadow cursor-pointer flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>{t("common.saving", "Saving...")}</span>
                            </div>
                        ) : (
                            <button
                                type="submit"
                                className="px-6 py-2 text-[13px] font-semibold text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-xl transition-all shadow-sm hover:shadow cursor-pointer"
                            >
                                {t("modals.categories.updateCategory", "Update Category")}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditModal;