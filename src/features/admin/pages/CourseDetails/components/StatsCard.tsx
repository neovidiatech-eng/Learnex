import { Users, Layers, DollarSign, Percent, Star } from "lucide-react";
import type { Course, TeacherCourse } from "../../../../../types/course";
import { useTranslation } from "react-i18next";

interface StatsCardProps {
    course: Course | TeacherCourse;
    isTeacher?: boolean;
}

export default function StatsCard({ course, isTeacher = false }: StatsCardProps) {
    const { t } = useTranslation();
    const teacherCourse = isTeacher ? (course as TeacherCourse) : null;
    const adminCourse = !isTeacher ? (course as Course) : null;
    const stats = teacherCourse?.stats;

    const totalStudents = isTeacher
        ? (stats?.totalStudents ?? teacherCourse?.teacher?.totalStudentsCount ?? 0)
        : (adminCourse?.totalStudentsCount ?? adminCourse?._count?.enrollments ?? 0);

    const totalLessons = isTeacher
        ? (stats?.totalLessons ?? teacherCourse?.sections?.reduce((acc, s) => acc + (s.items?.length || 0), 0) ?? 0)
        : (adminCourse?.totalLessonsCount ?? adminCourse?._count?.sections ?? 0);

    const totalRevenue = isTeacher
        ? `$${Number(stats?.totalRevenue ?? 0).toLocaleString()}`
        : (adminCourse?.totalRevenue ? `$${Number(adminCourse.totalRevenue).toLocaleString()}` : "$0");

    const completionRate = isTeacher
        ? `${stats?.completionRate ?? 0}%`
        : (adminCourse?.completionRate ? `${adminCourse.completionRate}%` : "0%");

    const avgRating = isTeacher
        ? `${Number(stats?.avgRating ?? teacherCourse?.avgRating ?? teacherCourse?.teacher?.avgRating ?? 4.7).toFixed(1)} / 5.0`
        : `${Number(adminCourse?.avgRating ?? 0).toFixed(1)} / 5.0`;

    const statsList = [
        { icon: Users, label: t("courseDetails.totalStudents"), value: totalStudents.toLocaleString() },
        { icon: Layers, label: t("courseDetails.totalLessons"), value: totalLessons },
        { icon: DollarSign, label: t("courseDetails.totalRevenue"), value: totalRevenue },
        { icon: Percent, label: t("courseDetails.completionRate"), value: completionRate },
        { icon: Star, label: t("courseDetails.avgRating"), value: avgRating },
    ];

    return (
        <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
            <h3 className="text-[16px] font-bold text-[#163f5f] mb-5">{t("courseDetails.courseStats")}</h3>
            <div className="flex flex-col gap-4">
                {statsList.map((stat, i) => (
                    <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                            <stat.icon className="w-4 h-4" />
                            <span className="text-[13px] font-medium">{stat.label}</span>
                        </div>
                        <span className="text-[14px] font-bold text-[#1a1a2e]">{stat.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
