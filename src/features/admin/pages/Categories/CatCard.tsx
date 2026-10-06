import { Edit, Trash } from "lucide-react";
import EditModal from "../../../../components/models/Category/EditModal";
import ViewModal from "../../../../components/models/Category/ViewModal";
import DeleteModal from "../../../../components/models/DeleteModal";
import { useState } from "react";
import type { Categories } from "../../../../types/categories";



interface CatCardProps {
    categories: Categories[];
}

function CatCard({ categories }: CatCardProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Categories | null>(null);

    return (
        <div className="p-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {categories.map((item, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-row items-center gap-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                        onClick={() => {
                            setSelectedCategory(item);
                            setIsViewOpen(true);
                        }}
                    >
                        <div className={`p-4 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            {/* <item.icon className={`${item.iconColor} w-8 h-8`} /> */}
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex flex-row justify-between items-center">
                                <h1 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{item.slug}</h1>
                                <div className="flex gap-2 pb-6">
                                    <button
                                        className="text-gray-500 hover:text-blue-600 transition-colors cursor-pointer p-1"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedCategory(item);
                                            setIsEditOpen(true);
                                        }}
                                    >
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button 
                                        className="text-gray-500 hover:text-red-600 transition-colors cursor-pointer p-1"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedCategory(item);
                                            setIsDeleteOpen(true);
                                        }}
                                    >
                                        <Trash className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-row gap-3 items-center">
                                <p className="text-xs text-gray-600 font-semibold bg-gray-50 px-2.5 py-1 rounded-md">{item.coursesCount} courses</p>
                                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                                <p className="text-xs text-gray-600 font-semibold bg-gray-50 px-2.5 py-1 rounded-md">{item.studentsCount} students</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <EditModal isOpen={isEditOpen} onClose={()=>setIsEditOpen(false)} category={selectedCategory} />
            <ViewModal isOpen={isViewOpen} onClose={()=>setIsViewOpen(false)} category={selectedCategory} />
            <DeleteModal isOpen={isDeleteOpen} onClose={()=>setIsDeleteOpen(false)} name={selectedCategory?.slug || ''} />
        </div>

    )
}

export default CatCard;