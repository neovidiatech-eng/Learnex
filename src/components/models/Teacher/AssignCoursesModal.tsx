import { Select, message } from "antd";
import { FileUp, X, BookOpen } from "lucide-react";
import type { Teacher } from "../../../types/teacher";
import { useCourses } from "../../../features/admin/hooks/useCourses";
import { useState, useEffect } from "react";
import { useAssignCourses } from "../../../features/admin/hooks/useTeachers";
import { useTranslation } from "react-i18next";

interface AssignCoursesModalProps {
    isOpen: boolean;
    onClose: () => void;
    teacher: Teacher | null;
}

export default function AssignCoursesModal({ isOpen, onClose, teacher }: AssignCoursesModalProps) {
    const { t } = useTranslation();
    const [page] = useState(1);
    const [limit] = useState(100);
    const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
    
    const { data: coursesData, isLoading: isLoadingCourses } = useCourses(page, limit);
    const courses = coursesData?.data.courses;
    const enrolledCourses = courses?.map((course) => ({
        value: course.id,
        label: course.translations[0]?.title || 'Course'
    }));
    
    const { mutate: assignCourses, isPending } = useAssignCourses(teacher?.id || "");

    useEffect(() => {
        if (isOpen && teacher) {
            const initialCourses = teacher.user.courses?.map((c: any) => c.id) || [];
            setSelectedCourses(initialCourses);
        }
    }, [isOpen, teacher]);

    const handleSubmit = () => {
        if (!teacher) return;
        assignCourses(selectedCourses, {
            onSuccess: () => {
                message.success(t("modals.teachers.assignedSuccess", "Courses assigned successfully!"));
                onClose();
            },
            onError: (error: any) => {
                const errorMsg = error?.response?.data?.message || error?.response?.data?.error || t("modals.teachers.assignFailed", "Failed to assign courses");
                message.error(errorMsg);
            }
        });
    };

    if (!isOpen || !teacher) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 max-h-[90vh] flex flex-col overflow-hidden">
                {/* Header */}
                <div className="flex items-start justify-between p-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                            <FileUp className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">{t("modals.teachers.assignCourses", "Assign Teacher Courses")}</h2>
                            <p className="text-xs font-medium text-slate-500">
                                {t("modals.teachers.assignCoursesDesc", { name: teacher.user.fullName, defaultValue: `Select courses to assign to ${teacher.user.fullName}` })}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                       <div className='flex flex-col w-full'>
                            <label className='flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5'>
                                <BookOpen className="w-3.5 h-3.5" /> {t("modals.teachers.assignCourses", "Assign Courses")} <span className="text-red-500">*</span>
                            </label>
                            <Select
                                mode="multiple"
                                placeholder={t("modals.teachers.assignCoursesSelect", "Select courses")}
                                className="w-full custom-select"
                                options={enrolledCourses}
                                value={selectedCourses}
                                onChange={setSelectedCourses}
                                loading={isLoadingCourses}
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-5 border-t border-slate-100">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg font-medium transition-colors cursor-pointer"
                    >
                        {t("common.cancel", "Cancel")}
                    </button>
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={isPending}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        {isPending ? t("modals.teachers.assigning", "Assigning...") : t("modals.teachers.assign", "Assign")}
                    </button>
                </div>
            </div>
        </div>
    );
}
