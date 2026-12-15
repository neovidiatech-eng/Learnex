import { useState } from "react";
import { ArrowLeftIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import CourseHeader from "./components/CourseHeader";
import StatsCard from "./components/StatsCard";
import CourseTabs from "./components/CourseTabs";
import { useGetCourseById, useTeacherCourses, useChangeTeacherCourseStatus } from "../../hooks/useCourses";
import LoadingSpinner from "../../../../components/ui/LoadingSpinner";
import type { Course, TeacherCourse } from "../../../../types/course";
import { useTranslation } from "react-i18next";
import CourseActions from "./components/ApproveCourse";
import { useApproveRequest, useRejectRequest } from "../../hooks/useRequests";
import RejectModal from "../../../../components/models/Requests/RejectModal";

export default function CourseDetails() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    // 1. Hook for admin/platform course by ID
    const { data: adminData, isLoading: isLoadingAdmin } = useGetCourseById(id);

    // 2. Hook for teacher courses
    const { data: teacherData, isLoading: isLoadingTeacher } = useTeacherCourses(1, 100);

    //3. Hook for approve or reject course
    const approveMutation = useApproveRequest();
    const rejectMutation = useRejectRequest();
    const changeStatusMutation = useChangeTeacherCourseStatus();


    const adminCourse: Course | undefined = adminData?.data?.course;
    const courseRequest = adminData?.data?.request;
    const teacherCourse: TeacherCourse | undefined = teacherData?.data?.courses?.find(
        (c) => c.id === id
    );

    const isTeacher = !!teacherCourse || (adminCourse as any)?.type === "TEACHER_COURSE";
    const course = teacherCourse || adminCourse;
    const isLoading = (!adminCourse && !teacherCourse) && (isLoadingAdmin || isLoadingTeacher);



    const [isRejectOpen, setIsRejectOpen] = useState(false);

    const requestId = courseRequest?.id;

    const isPending =
        (courseRequest?.status || course?.status || "").toUpperCase() === "PENDING";

    const handleApprove = () => {
        if (requestId) {
            approveMutation.mutate(requestId);
            return;
        }
        if (id && isTeacher) {
            changeStatusMutation.mutate({ courseId: id, status: "APPROVED" });
        }
    };

    const handleReject = () => {
        if (!requestId && !(id && isTeacher)) return;
        setIsRejectOpen(true);
    };

    const handleConfirmReject = (reason: string) => {
        if (requestId) {
            rejectMutation.mutate(
                { requestId, rejectionReason: reason },
                {
                    onSuccess: () => {
                        setIsRejectOpen(false);
                    },
                }
            );
            return;
        }
        if (id && isTeacher) {
            changeStatusMutation.mutate(
                { courseId: id, status: "REJECTED", rejectionReason: reason },
                {
                    onSuccess: () => {
                        setIsRejectOpen(false);
                    },
                }
            );
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-100 w-full">
                <LoadingSpinner />
            </div>
        );
    }

    if (!course) {
        return (
            <div className="bg-white rounded-2xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-12 flex flex-col items-center justify-center text-center max-w-xl mx-auto my-12">
                <p className="text-base font-bold text-primary mb-2">{t("courseDetails.courseNotFound")}</p>
                <p className="text-xs text-[#8b9ab0] mb-5">
                    {t("courseDetails.courseNotFoundDesc")}
                </p>
                <button
                    type="button"
                    onClick={() => navigate('/courses')}
                    className="flex items-center gap-2 text-white bg-primary hover:bg-[#1a4d74] text-[13px] font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                >
                    <ArrowLeftIcon className="w-4 h-4 rtl:rotate-180" />
                    {t("courseDetails.backToCourses")}
                </button>
            </div>
        );
    }

    const price = isTeacher
        ? (course as TeacherCourse).price
        : ((course as Course).salePrice || (course as Course).originalPrice || "0");

    const getLocalizedStatus = (statusStr?: string) => {
        const s = (statusStr || "").toUpperCase();
        switch (s) {
            case "APPROVED":
                return t("courses.approved", "Approved");
            case "PUBLISHED":
                return t("courseDetails.published");
            case "PENDING":
                return t("courseDetails.pending");
            case "REJECTED":
                return t("courseDetails.rejected");
            case "DRAFT":
                return t("courseDetails.draft");
            default:
                return statusStr || "";
        }
    };

    return (
        <div className="flex flex-col gap-2 max-w-350 w-full animate-in fade-in duration-500">
            <div>
                <button
                    type="button"
                    className="flex items-center gap-2 text-[#4a6680] hover:text-primary text-[13px] font-medium transition-colors cursor-pointer"
                    onClick={() => navigate('/courses')}
                >
                    <ArrowLeftIcon className="w-4 h-4 rtl:rotate-180" />
                    {t("courseDetails.backToCourses")}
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
                    <div className="bg-white rounded-2xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8b9ab0] block mb-2">
                            {t("courseDetails.tuitionPrice")}
                        </span>
                        <h2 className="text-[26px] font-bold text-[#1a1a2e] tracking-tight mb-4">
                            ${price}
                        </h2>
                        <div className="flex flex-col gap-2.5 pt-3 border-t border-gray-100 text-xs text-[#8b9ab0]">
                            <div className="flex items-center justify-between">
                                <span>{t("courseDetails.courseType")}</span>
                                <span className="font-semibold text-gray-800">
                                    {isTeacher ? t("courseDetails.teacherCourse") : t("courseDetails.platformCourse")}
                                </span>
                            </div>
                            {isTeacher && (
                                <>
                                    <div className="flex items-center justify-between">
                                        <span>{t("courseDetails.totalDuration")}</span>
                                        <span className="font-semibold text-gray-800">
                                            {t("courseDetails.hours", { count: (course as TeacherCourse).totalHours ?? 0 })}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span>{t("courseDetails.sections")}</span>
                                        <span className="font-semibold text-gray-800">
                                            {t("courseDetails.sectionsCount", { count: (course as TeacherCourse).stats?.totalSections ?? (course as TeacherCourse).sections?.length ?? 0 })}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span>{t("courseDetails.lessons")}</span>
                                        <span className="font-semibold text-gray-800">
                                            {t("courseDetails.lessonsCount", { count: (course as TeacherCourse).stats?.totalLessons ?? 0 })}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span>{t("courseDetails.status")}</span>
                                        <span className="font-semibold text-[#1aa06d] capitalize">
                                            {getLocalizedStatus((course as TeacherCourse).status)}
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Stats Card */}
                    <StatsCard course={course} isTeacher={isTeacher} />
                    {isTeacher && isPending && (
                        <CourseActions
                            onApprove={handleApprove}
                            onReject={handleReject}
                            isLoading={
                                approveMutation.isPending ||
                                rejectMutation.isPending ||
                                changeStatusMutation.isPending
                            }
                        />
                    )}

                    <RejectModal
                        isOpen={isRejectOpen}
                        isLoading={rejectMutation.isPending || changeStatusMutation.isPending}
                        requestCode={courseRequest?.code}
                        onClose={() => setIsRejectOpen(false)}
                        onConfirm={handleConfirmReject}
                    />
                </div>
            </div>
        </div>
    );
}
