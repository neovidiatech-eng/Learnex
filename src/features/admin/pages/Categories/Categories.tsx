import CatCard from "./CatCard";
import AddButton from "../../../../components/ui/AddButton";
import { useState } from "react";
import AddModal from "../../../../components/models/Category/AddModal";
import { useGetCategories } from "../../hooks/useCategories";
import LoadingSpinner from "../../../../components/ui/LoadingSpinner";
import Pagination from "../../../../components/ui/Pagination";
import { useTranslation } from "react-i18next";

function Categories() {
    const [isAddModalOpen, setIsAddModelOpen] = useState(false);
    const [page, setPage] = useState<number>(1);
    const [limit] = useState<number>(10);
    const [search] = useState<string>("");
    const { t, i18n } = useTranslation();
    const locale = i18n.language?.startsWith('ar') ? 'ar' : 'en';

    const { data, isLoading, isError, error } = useGetCategories(page, limit, search, locale);

    const categories = data?.data?.categories || [];
    const pagination = data?.data?.pagination;

    return (
        <div className="flex flex-col gap-6 w-full p-1 animate-in fade-in duration-500">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 w-full pb-2">
                <div className="flex flex-col items-start gap-1">
                    <h1 className="page-title">{t('categories.title')}</h1>
                    <p className="text-sm text-[#8b9ab0]">{t('categories.subtitle')}</p>
                </div>
                <AddButton onClick={() => setIsAddModelOpen(true)}>
                    {t('categories.addCategory')}
                </AddButton>
            </div>

            {/* Cards Grid */}
            {isLoading && <LoadingSpinner />}
            {isError && (
                <div className="p-8 text-center bg-white rounded-xl shadow-sm border border-red-100 my-4">
                    <h3 className="text-red-500 font-bold mb-1">{t('common.error')}</h3>
                    <p className="text-gray-500 text-sm">{error instanceof Error ? error.message : t('errors.unknown')}</p>
                </div>
            )}
            {!isLoading && !isError && (
                categories.length > 0 ? (
                    <CatCard categories={categories} />
                ) : (
                    <div className="p-12 text-center bg-white rounded-xl shadow-sm border border-slate-100">
                        <p className="text-gray-500">{t('categories.noCategories')}</p>
                    </div>
                )
            )}
            <Pagination
                page={page}
                setPage={setPage}
                pagination={pagination}
                itemName={t('categories.title')}
            />

            {isAddModalOpen && (
                <AddModal
                    isOpen={isAddModalOpen}
                    onClose={() => setIsAddModelOpen(false)}
                />
            )}
        </div>
    );
}

export default Categories;