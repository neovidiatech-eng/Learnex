import CatCard from "./CatCard";
import AddButton from "../../../../components/ui/AddButton";
import { useState } from "react";
import type { CategoryCard } from "./CatCard";
import AddModal from "../../../../components/models/Category/AddModal";


function Categories() {
    const [isAddModalOpen, setIsAddModelOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<CategoryCard | null>(null);
    return (
        <div className="flex flex-col gap-6 w-full p-1 ">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 w-full pb-2 ">
                <div className="flex flex-col items-start gap-2">
                    <h1 className="text-2xl font-bold text-[#163f5f]">Categories</h1>
                    <p className="text-sm text-[#8b9ab0]">Organize courses by subject area</p>
                </div>
                <AddButton onClick={()=>{
                    setIsAddModelOpen(true)
                }}>Add Category</AddButton>
            </div>

            {/* Cards Grid */}
            <CatCard />
            <AddModal isOpen={isAddModalOpen} onClose={()=>{setIsAddModelOpen(false)}} category={selectedCategory} />
        </div>
    )
}

export default Categories