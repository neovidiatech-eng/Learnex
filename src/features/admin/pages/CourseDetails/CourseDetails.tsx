import { ArrowLeftIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetCourseById } from "../../hooks/useCourses";
import CourseHeader from "./components/CourseHeader";
import StatsCard from "./components/StatsCard";
import CourseTabs from "./components/CourseTabs";

export default function CourseDetails() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { data } = useGetCourseById(id);
    const course = data?.data?.course;

    return (
        <div className="flex flex-col gap-2 max-w-350 w-full animate-in fade-in duration-500">
            <div>
                <button
                    className="flex items-center gap-2 text-[#4a6680] hover:text-[#163f5f] text-[13px] font-medium transition-colors cursor-pointer"
                    onClick={() => navigate('/courses')}
                >
                    <ArrowLeftIcon className="w-4 h-4" />
                    Back to Courses
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
                    {/* Course Header Card */}
                    <CourseHeader />

                    {/* Tabs */}
                    <CourseTabs />
                </div>

                {/* Right Column */}
                <div className="grid gap-3 auto-rows-max">
                    {/* Action Card */}
                    {/* <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
                        <h2 className="text-[25px] font-bold text-[#1a1a2e] tracking-tight mb-6">
                            ${course?.originalPrice ?? 0}
                        </h2>
                        <button className="w-full bg-[#163f5f] hover:bg-[#1a4a70] text-white text-[14px] font-semibold py-1.5 rounded-lg transition-colors mb-3 shadow-md shadow-[#163f5f]/20">
                            Enroll Student
                        </button>
                        <button className="w-full bg-white hover:bg-[#f4f7fa] text-[#163f5f] border border-[#163f5f]/20 text-[14px] font-semibold py-1.5 rounded-lg transition-colors">
                            Preview Course
                        </button>
                    </div> */}

                    {/* Stats Card */}
                    <StatsCard />
                </div>
            </div>
        </div>
    )
}
