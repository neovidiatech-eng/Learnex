import { ComputerIcon, ChartColumnBig, Palette, Globe, Microscope, type LucideIcon } from "lucide-react";

export interface CatCard {
    title: string;
    coursesNum: number;
    studentsNum: number;
    icon: LucideIcon;
    bgColor: string;
    iconColor: string;
}
const data: CatCard[] = [
    {
        title: "Technology",
        coursesNum: 6,
        studentsNum: 1500,
        icon: ComputerIcon,
        bgColor: "bg-indigo-100",
        iconColor: "text-indigo-600",
    },
    {
        title: "Business",
        coursesNum: 12,
        studentsNum: 800,
        icon: ChartColumnBig,
        bgColor: "bg-blue-100",
        iconColor: "text-blue-600",
    },
    {
        title: "Design",
        coursesNum: 8,
        studentsNum: 600,
        icon: Palette,
        bgColor: "bg-pink-100",
        iconColor: "text-pink-600",
    },
    {
        title: "Marketing",
        coursesNum: 9,
        studentsNum: 1200,
        icon: Globe,
        bgColor: "bg-orange-100",
        iconColor: "text-orange-600",
    },
    {
        title: "Science",
        coursesNum: 5,
        studentsNum: 400,
        icon: Microscope,
        bgColor: "bg-emerald-100",
        iconColor: "text-emerald-600",
    },
]

function CatCard() {
    return (
        <div className="p-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-row items-center gap-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                        <div className={`p-4 rounded-2xl flex items-center justify-center ${item.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                            <item.icon className={`${item.iconColor} w-8 h-8`} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <h1 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{item.title}</h1>
                            <div className="flex flex-row gap-3 items-center">
                                <p className="text-xs text-gray-600 font-semibold bg-gray-50 px-2.5 py-1 rounded-md">{item.coursesNum} courses</p>
                                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                                <p className="text-xs text-gray-600 font-semibold bg-gray-50 px-2.5 py-1 rounded-md">{item.studentsNum} students</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CatCard;