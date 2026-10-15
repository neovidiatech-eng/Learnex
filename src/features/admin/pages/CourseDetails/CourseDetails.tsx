import { ArrowLeftIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import CourseHeader from "./components/CourseHeader";
import StatsCard from "./components/StatsCard";
import CourseTabs from "./components/CourseTabs";
import { useGetCourseById, useTeacherCourses } from "../../hooks/useCourses";
import LoadingSpinner from "../../../../components/ui/LoadingSpinner";
import type { Course, TeacherCourse } from "../../../../types/course";

export default function CourseDetails() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    // 1. Hook for admin/platform course by ID
    const { data: adminData, isLoading: isLoadingAdmin } = useGetCourseById(id);

    // 2. Hook for teacher courses
    const { data: teacherData, isLoading: isLoadingTeacher } = useTeacherCourses(1, 100);

    const adminCourse: Course | undefined = adminData?.data?.course;
    const teacherCourse: TeacherCourse | undefined = teacherData?.data?.courses?.find(
        (c) => c.id === id
    );

    const isTeacher = !!teacherCourse;
    const course = teacherCourse || adminCourse;
    const isLoading = (!adminCourse && !teacherCourse) && (isLoadingAdmin || isLoadingTeacher);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px] w-full">
                <LoadingSpinner />
            </div>
        );
    }

    if (!course) {
        return (
            <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-12 flex flex-col items-center justify-center text-center max-w-xl mx-auto my-12">
                <p className="text-base font-bold text-[#163f5f] mb-2">Course not found</p>
                <p className="text-xs text-[#8b9ab0] mb-5">
                    The requested course ID could not be found among platform courses or teacher courses.
                </p>
                <button
                    onClick={() => navigate('/courses')}
                    className="flex items-center gap-2 text-white bg-[#163f5f] hover:bg-[#1a4d74] text-[13px] font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                >
                    <ArrowLeftIcon className="w-4 h-4" />
                    Back to Courses
                </button>
            </div>
        );
    }

    const price = isTeacher
        ? (course as TeacherCourse).price
        : ((course as Course).salePrice || (course as Course).originalPrice || "0");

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
                    <CourseHeader course={course} isTeacher={isTeacher} />

                    {/* Tabs */}
                    <CourseTabs course={course} isTeacher={isTeacher} />
                </div>

                {/* Right Column */}
                <div className="grid gap-3 auto-rows-max">
                    {/* Action Card */}
                    <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8b9ab0] block mb-2">
                            TUITION & PRICE
                        </span>
                        <h2 className="text-[26px] font-bold text-[#1a1a2e] tracking-tight mb-4">
                            ${price}
                        </h2>
                        <div className="flex flex-col gap-2.5 pt-3 border-t border-gray-100 text-xs text-[#8b9ab0]">
                            <div className="flex items-center justify-between">
                                <span>Course Type</span>
                                <span className="font-semibold text-gray-800">
                                    {isTeacher ? "Teacher Course" : "Platform Course"}
                                </span>
                            </div>
                            {isTeacher && (
                                <>
                                    <div className="flex items-center justify-between">
                                        <span>Total Duration</span>
                                        <span className="font-semibold text-gray-800">
                                            {(course as TeacherCourse).totalHours} Hours
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span>Sections</span>
                                        <span className="font-semibold text-gray-800">
                                            {(course as TeacherCourse).stats?.totalSections ?? (course as TeacherCourse).sections?.length ?? 0} Sections
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span>Lessons</span>
                                        <span className="font-semibold text-gray-800">
                                            {(course as TeacherCourse).stats?.totalLessons ?? 0} Lessons
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span>Status</span>
                                        <span className="font-semibold text-[#1aa06d] capitalize">
                                            {(course as TeacherCourse).status?.toLowerCase()}
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Stats Card */}
                    <StatsCard course={course} isTeacher={isTeacher} />
                </div>
            </div>
        </div>
    );
}
