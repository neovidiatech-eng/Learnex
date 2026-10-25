import { useState, useEffect } from "react";
import { BookOpen, Globe, X, Loader2, Image as ImageIcon } from "lucide-react";
import type { Categories } from "../../../types/categories";
import { useGetCategoryById } from "../../../features/admin/hooks/useCategories";
import { useTranslation } from "react-i18next";

interface ViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: Categories | null;
}

export default function ViewModal({ isOpen, onClose, category }: ViewModalProps) {
    const { t } = useTranslation();
    const { data: categoryDetails, isLoading } = useGetCategoryById(category?.id, isOpen);
    const [imageError, setImageError] = useState(false);

    const currentCategory = categoryDetails || category;

    const categoryName = currentCategory?.translations?.[0]?.name || currentCategory?.slug || "";
    const categoryDescription = currentCategory?.translations?.[0]?.description || currentCategory?.description || t("modals.categories.noDescription", "No description provided.");
    const categoryImage = currentCategory?.image;
    const imageUrl = typeof categoryImage === "string" && categoryImage.trim()
        ? (categoryImage.startsWith("http")
            ? (categoryImage.includes("learnx.agro-plus.net")
                ? categoryImage.replace(/^https?:\/\/learnx\.agro-plus\.net/, "")
                : categoryImage)
            : `/uploads/categories/${categoryImage.replace(/^(\/?uploads\/categories\/|\/)/, "")}`)
        : categoryImage instanceof File
            ? URL.createObjectURL(categoryImage)
            : null;

    useEffect(() => {
        setImageError(false);
    }, [imageUrl]);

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
                            <Globe className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">{t("modals.categories.viewTitle", "Category Details")}</h2>
                            <p className="text-[13px] font-medium text-slate-500">{t("modals.categories.viewDesc", "View category information below.")}</p>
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

                <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {isLoading ? (
                        <div className="flex items-center justify-center p-12">
                            <Loader2 className="w-8 h-8 animate-spin text-[#163f5f]" />
                        </div>
                    ) : (
                        /* Scrollable Fields Area */
                        <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

                            {/* Top Details Card */}
                            <div className="bg-[#EEF4F9] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-5">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-200/70 border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                                    {imageUrl && !imageError ? (
                                        <img
                                            src={imageUrl}
                                            alt={categoryName}
                                            className="w-full h-full object-cover"
                                            referrerPolicy="no-referrer"
                                            onError={() => setImageError(true)}
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-slate-200/80 flex flex-col items-center justify-center text-slate-400">
                                            <ImageIcon className="w-7 h-7 text-slate-400" />
                                        </div>
                                    )}
                                </div>
                                <div className="text-center sm:text-left rtl:sm:text-right">
                                    <h3 className="text-lg font-bold text-[#1a1a2e]">{categoryName}</h3>
                                    <p className="text-xs text-slate-500 font-medium">Slug: {currentCategory?.slug}</p>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="col-span-1 sm:col-span-2 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-1">{t("modals.categories.description", "Description")}</p>
                                    <p className="text-[14px] text-slate-700 leading-relaxed">{categoryDescription}</p>
                                </div>
                                <div className="col-span-1 sm:col-span-2 w-full bg-white border border-gray-100 rounded-2xl p-4 shadow-sm overflow-y-auto max-h-48">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#F4F7FA] flex items-center justify-center text-[#163f5f] shrink-0">
                                            <BookOpen className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t("modals.teachers.courses", "Courses")}</p>
                                            <p className="text-[14px] font-bold text-[#1a1a2e]">{currentCategory?.coursesCount ?? 0}</p>
                                        </div>
                                    </div>
                                    {Array.isArray((currentCategory as any)?.courses) && (currentCategory as any).courses.length > 0 && (
                                        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2">
                                            {(currentCategory as any).courses.map((course: any, idx: number) => (
                                                <div key={course.id || idx} className="flex items-center gap-2.5 text-sm text-slate-700">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#163f5f] shrink-0" />
                                                    <span className="font-medium text-[13px] text-slate-800 truncate">
                                                        {course?.translations?.[0]?.title || course?.title || course?.name || 'Untitled Course'}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            {t("common.close", "Close")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}