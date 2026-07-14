import { ComputerIcon, ChartColumnBig, Palette, Globe, Microscope, type LucideIcon, Edit, Trash } from "lucide-react";
import EditModal from "../../../../components/models/Category/EditModal";
import ViewModal from "../../../../components/models/Category/ViewModal";
import DeleteModal from "../../../../components/models/DeleteModal";
import { useState } from "react";


export interface CategoryCard {
    id: string;
    title: string;
    coursesNum: number;
    studentsNum: number;
    description: string;
    icon: LucideIcon;
    bgColor: string;
    iconColor: string;
}
const data: CategoryCard[] = [
    {
        id: "cat-1",
        title: "Technology",
        coursesNum: 6,
        studentsNum: 1500,
        description: "Technology is a rapidly evolving field that is constantly changing the way we live and work. It is a field that is constantly evolving and is always in demand.",
        icon: ComputerIcon,
        bgColor: "bg-indigo-100",
        iconColor: "text-indigo-600",

    },
    {
        id: "cat-2",
        title: "Business",
        coursesNum: 12,
        studentsNum: 800,
        description: "Business is a rapidly evolving field that is constantly changing the way we live and work. It is a field that is constantly evolving and is always in demand.",
        icon: ChartColumnBig,
        bgColor: "bg-blue-100",
        iconColor: "text-blue-600",
    },
    {
        id: "cat-3",
        title: "Design",
        coursesNum: 8,
        studentsNum: 600,
        description: "Business is a rapidly evolving field that is constantly changing the way we live and work. It is a field that is constantly evolving and is always in demand.",
        icon: Palette,
        bgColor: "bg-pink-100",
        iconColor: "text-pink-600",
    },
    {
        id: "cat-4",
        title: "Marketing",
        coursesNum: 9,
        studentsNum: 1200,
        description: "Business is a rapidly evolving field that is constantly changing the way we live and work. It is a field that is constantly evolving and is always in demand.",
        icon: Globe,
        bgColor: "bg-orange-100",
        iconColor: "text-orange-600",
    },
    {
        id: "cat-5",
        title: "Science",
        coursesNum: 5,
        studentsNum: 400,
        description: "Business is a rapidly evolving field that is constantly changing the way we live and work. It is a field that is constantly evolving and is always in demand.",
        icon: Microscope,
        bgColor: "bg-emerald-100",
        iconColor: "text-emerald-600",
    },
]


function CatCard() {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<CategoryCard | null>(null);

    return (
        <div className="p-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-row items-center gap-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                        onClick={() => {
                            setSelectedCategory(item);
                            setIsViewOpen(true);
                        }}
                    >
                        <div className={`p-4 rounded-2xl flex items-center justify-center ${item.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                            <item.icon className={`${item.iconColor} w-8 h-8`} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex flex-row justify-between items-center">
                                <h1 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{item.title}</h1>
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
                                <p className="text-xs text-gray-600 font-semibold bg-gray-50 px-2.5 py-1 rounded-md">{item.coursesNum} courses</p>
                                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                                <p className="text-xs text-gray-600 font-semibold bg-gray-50 px-2.5 py-1 rounded-md">{item.studentsNum} students</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <EditModal isOpen={isEditOpen} onClose={()=>setIsEditOpen(false)} category={selectedCategory} />
            <ViewModal isOpen={isViewOpen} onClose={()=>setIsViewOpen(false)} category={selectedCategory} />
            <DeleteModal isOpen={isDeleteOpen} onClose={()=>setIsDeleteOpen(false)} name={selectedCategory?.title || ''} />
        </div>

    )
}

export default CatCard;