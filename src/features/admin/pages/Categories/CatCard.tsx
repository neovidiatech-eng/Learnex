import { Edit, Trash, Image as ImageIcon } from "lucide-react";
import EditModal from "../../../../components/models/Category/EditModal";
import ViewModal from "../../../../components/models/Category/ViewModal";
import DeleteModal from "../../../../components/models/DeleteModal";
import { useState } from "react";
import type { Categories } from "../../../../types/categories";
import { useDeleteCategories } from "../../../../features/admin/hooks/useCategories";
import { useTranslation } from "react-i18next";

interface CatCardProps {
    categories: Categories[];
}

interface CategoryCardItemProps {
    item: Categories;
    onView: (category: Categories) => void;
    onEdit: (category: Categories) => void;
    onDelete: (category: Categories) => void;
}

function CategoryCardItem({ item, onView, onEdit, onDelete }: CategoryCardItemProps) {
    const [imageError, setImageError] = useState(false);
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language?.split('-')[0] || 'ar';

    const categoryName = item?.translations?.find((tr) => tr.locale === currentLang)?.name ||
        item?.translations?.[0]?.name ||
        item?.slug;

    const categoryCoursesCount = item?.coursesCount || 0;
    const categoryImage = item?.image;
    const imageUrl = typeof categoryImage === "string" && categoryImage.trim()
        ? (categoryImage.startsWith("http")
            ? (categoryImage.includes("learnx.agro-plus.net")
                ? categoryImage.replace(/^https?:\/\/learnx\.agro-plus\.net/, "")
                : categoryImage)
            : `/uploads/categories/${categoryImage.replace(/^(\/?uploads\/categories\/|\/)/, "")}`)
        : categoryImage instanceof File
            ? URL.createObjectURL(categoryImage)
            : null;

    return (
        <div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-row items-center gap-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
            onClick={() => onView(item)}
        >
            <div className="flex flex-col gap-3 w-full">
                <div className="flex flex-row justify-between items-center gap-5">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-200/70 border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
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
                    <h1 className="text-md font-bold text-gray-900 group-hover:text-blue-600 transition-colors flex-1 truncate">
                        {categoryName}
                    </h1>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            title={t('common.edit')}
                            className="text-gray-500 hover:text-blue-600 transition-colors cursor-pointer p-1"
                            onClick={(e) => {
                                e.stopPropagation();
                                onEdit(item);
                            }}
                        >
                            <Edit className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            title={t('common.delete')}
                            className="text-gray-500 hover:text-red-600 transition-colors cursor-pointer p-1"
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete(item);
                            }}
                        >
                            <Trash className="w-4 h-4" />
                        </button>
                    </div>
                </div>
                <div className="flex flex-row items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                    <p className="text-xs text-gray-600 font-semibold bg-gray-50 px-2.5 py-1 rounded-md">
                        {t('categories.coursesCount', { count: categoryCoursesCount })}
                    </p>
                </div>
            </div>
        </div>
    );
}

function CatCard({ categories }: CatCardProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Categories | null>(null);
    const { i18n } = useTranslation();
    const currentLang = i18n.language?.split('-')[0] || 'ar';

    const { mutate: deleteCategory } = useDeleteCategories();

    const handleDelete = () => {
        if (selectedCategory?.id) {
            deleteCategory(selectedCategory.id, {
                onSuccess: () => {
                    setIsDeleteOpen(false);
                    setSelectedCategory(null);
                },
            });
        }
    };

    return (
        <div className="p-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {categories.map((item, index) => (
                    <CategoryCardItem
                        key={item.id || index}
                        item={item}
                        onView={(cat) => {
                            setSelectedCategory(cat);
                            setIsViewOpen(true);
                        }}
                        onEdit={(cat) => {
                            setSelectedCategory(cat);
                            setIsEditOpen(true);
                        }}
                        onDelete={(cat) => {
                            setSelectedCategory(cat);
                            setIsDeleteOpen(true);
                        }}
                    />
                ))}
            </div>
            {isEditOpen && (
                <EditModal
                    isOpen={isEditOpen}
                    onClose={() => {
                        setIsEditOpen(false);
                        setSelectedCategory(null);
                    }}
                    category={selectedCategory as any}
                />
            )}
            {isViewOpen && (
                <ViewModal
                    isOpen={isViewOpen}
                    onClose={() => {
                        setIsViewOpen(false);
                        setSelectedCategory(null);
                    }}
                    category={selectedCategory}
                />
            )}
            {isDeleteOpen && (
                <DeleteModal
                    isOpen={isDeleteOpen}
                    onClose={() => {
                        setIsDeleteOpen(false);
                        setSelectedCategory(null);
                    }}
                    name={
                        selectedCategory?.translations?.find((tr) => tr.locale === currentLang)?.name ||
                        selectedCategory?.translations?.[0]?.name ||
                        selectedCategory?.slug ||
                        ''
                    }
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
}

export default CatCard;