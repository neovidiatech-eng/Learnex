import CatCard from "./CatCard";
import AddButton from "../../../../components/ui/AddButton";
import { useState } from "react";
import type { Categories } from "../../../../types/categories"
import AddModal from "../../../../components/models/Category/AddModal";
import { useGetCategories } from "../../hooks/useCategories";
import LoadingSpinner from "../../../../components/ui/LoadingSpinner";
import Pagination from "../../../../components/ui/Pagination";


function Categories() {
    const [isAddModalOpen, setIsAddModelOpen] = useState(false);
    const [page, setPage] = useState<number>(1)
    const [limit] = useState<number>(10)
    const [search] = useState<string>("")
    const [locale] = useState<string>("en")

    const { data, isLoading, isError, error } = useGetCategories(page, limit, search, locale)

    const categories = data?.data?.categories || []
    const pagination = data?.data?.pagination;
    return (
        <div className="flex flex-col gap-6 w-full p-1 ">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 w-full pb-2 ">
                <div className="flex flex-col items-start gap-2">
                    <h1 className="page-title">Categories</h1>
                    <p className="text-sm text-[#8b9ab0]">Organize courses by subject area</p>
                </div>
                <AddButton onClick={() => {
                    setIsAddModelOpen(true)
                }}>
                    Add Category
                </AddButton>
            </div>

            {/* Cards Grid */}
            {isLoading && <LoadingSpinner />}
            {isError && <>
                <h1>
                    Error while fetching data</h1>
                <p>{error.message}</p>
            </>
            }
            {!isLoading && !isError && (
                categories.length > 0 ? <CatCard categories={categories} /> : <p className="text-gray-500">No categories found</p>
            )}
            <Pagination
                page={page}
                setPage={setPage}
                pagination={pagination}
            />

            {isAddModalOpen && (
                <AddModal
                    isOpen={isAddModalOpen}
                    onClose={() => {
                        setIsAddModelOpen(false);
                    }}
                />
            )}
        </div>
    )
}

export default Categories