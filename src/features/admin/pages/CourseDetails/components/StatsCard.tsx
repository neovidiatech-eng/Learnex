import { Users, Layers, DollarSign, Percent, Star } from "lucide-react";
import { useParams } from "react-router-dom";
import { useGetCourseById } from "../../../hooks/useCourses";

export default function StatsCard() {
    const { id } = useParams();
    const { data } = useGetCourseById(id);
    const course = data?.data?.course;

    const totalStudents = course?.totalStudentsCount ?? course?._count?.enrollments ?? 0;
    const totalLessons = course?.totalLessonsCount ?? course?._count?.sections ?? 0;
    const totalRevenue = course?.totalRevenue ? `$${Number(course.totalRevenue).toLocaleString()}` : "$0";
    const completionRate = course?.completionRate ? `${course.completionRate}%` : "0%";
    const avgRating = course?.avgRating ? `${Number(course.avgRating).toFixed(1)} / 5.0` : "0.0 / 5.0";

    return (
        <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
            <h3 className="text-[16px] font-bold text-[#163f5f] mb-5">Course Stats</h3>
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                        <Users className="w-4 h-4" />
                        <span className="text-[13px] font-medium">Total Students</span>
                    </div>
                    <span className="text-[14px] font-bold text-[#1a1a2e]">{totalStudents.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                        <Layers className="w-4 h-4" />
                        <span className="text-[13px] font-medium">Total Lessons</span>
                    </div>
                    <span className="text-[14px] font-bold text-[#1a1a2e]">{totalLessons}</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-[13px] font-medium">Total Revenue</span>
                    </div>
                    <span className="text-[14px] font-bold text-[#1a1a2e]">{totalRevenue}</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                        <Percent className="w-4 h-4" />
                        <span className="text-[13px] font-medium">Completion Rate</span>
                    </div>
                    <span className="text-[14px] font-bold text-[#1a1a2e]">{completionRate}</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                        <Star className="w-4 h-4" />
                        <span className="text-[13px] font-medium">Avg. Rating</span>
                    </div>
                    <span className="text-[14px] font-bold text-[#1a1a2e]">{avgRating}</span>
                </div>
            </div>
        </div>
    );
}
