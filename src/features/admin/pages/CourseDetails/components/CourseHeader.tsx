import { BookOpen, Clock, Edit2, Users } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetCourseById } from "../../../hooks/useCourses";


export default function CourseHeader() {
    const { id } = useParams();
    const { data, isLoading } = useGetCourseById(id);
    const navigate = useNavigate();

    const course = data?.data?.course;
    const title = course?.translations?.[0]?.title || "Course Details";
    const description = course?.translations?.[0]?.description || "No description available.";
    const categoryName = course?.category?.translations?.[0]?.name || course?.category?.slug || "General";
    const isPublished = course?.status === "PUBLISHED" || course?.status === "Published";
    const instructorName = course?.instructor?.fullName || "Instructor";
    const studentsCount = course?.totalStudentsCount ?? course?._count?.enrollments ?? 0;
    const lessonsCount = course?.totalLessonsCount ?? course?._count?.sections ?? 0;
    const durationHours = course?.durationHours ?? 0;
    const thumbnail = course?.thumbnail || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";

    if (isLoading) {
        return <div className="p-6 bg-white rounded-2xl animate-pulse h-96" />;
    }

    return (
        <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ">
            <div className="w-full h-60 bg-[#1a1a2e] rounded-xl mb-6 relative overflow-hidden">
                <img src={thumbnail} alt={title} className="w-full h-full object-cover opacity-80" />
            </div>

            <div className="flex items-center justify-between mb-4 mx-5">
                <span className="px-3 py-1 bg-[#f4f7fa] text-[#4a6680] text-[12px] font-semibold rounded-full border border-[#163f5f]/5">
                    {categoryName}
                </span>
                <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 text-[12px] font-semibold rounded-full border ${
                        isPublished
                            ? "bg-[#e2f5ed] text-[#1aa06d] border-[#1aa06d]/20"
                            : "bg-[#f4f7fa] text-[#8b9ab0] border-[#163f5f]/5"
                    }`}>
                        {isPublished ? "Published" : "Draft"}
                    </span>
                    <button
                        onClick={() => navigate(`/courses/edit/${id}`)}
                        className="p-1.5 text-[#8b9ab0] hover:text-[#163f5f] transition-colors rounded-md hover:bg-[#f4f7fa] cursor-pointer"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <h1 className="text-[24px] font-bold text-[#163f5f] mb-3 mx-5">{title}</h1>
            <p className="text-[#4a6680] text-[14px] leading-relaxed mb-6 px-5">
                {description}
            </p>

            <div className="flex items-center gap-6 flex-wrap border-t border-[#163f5f]/5 py-5 mx-5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-bold">
                        {instructorName.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="text-[14px] font-semibold text-[#1a1a2e]">{instructorName}</span>
                </div>
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <Users className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{studentsCount.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{lessonsCount} lessons</span>
                </div>
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <Clock className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{durationHours} hours</span>
                </div>
            </div>
        </div>
    );
}
