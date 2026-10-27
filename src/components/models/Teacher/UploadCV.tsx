import { FileUp, X } from "lucide-react";
import type { Teacher } from "../../../types/teacher";
import { useRef } from "react";
import { useUploadCV } from "../../../features/admin/hooks/useTeachers";
import { message } from "antd";
import { useTranslation } from "react-i18next";

interface UploadCVProps {
    isOpen: boolean;
    onClose: () => void;
    teacher: Teacher | null;
}

export default function UploadCV({ isOpen, onClose, teacher }: UploadCVProps) {
    const { t } = useTranslation();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { mutate: uploadCV } = useUploadCV(teacher?.id!);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            uploadCV(file, {
                onSuccess: () => {
                    message.success(t("modals.teachers.cvSuccess", "CV uploaded successfully!"));
                    onClose();
                },
                onError: (error: any) => {
                    const errorMsg = error?.response?.data?.message || error?.response?.data?.error || t("modals.teachers.cvFailed", "Failed to upload CV");
                    message.error(errorMsg);
                }
            })
        }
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

            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 max-h-[90vh] flex flex-col overflow-hidden">
                {/* Header */}
                <div className="flex items-start justify-between p-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                            <FileUp className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">{t("modals.teachers.uploadCV", "Upload Teacher CV")}</h2>
                            <p className="text-xs font-medium text-slate-500">
                                {t("modals.teachers.uploadCVDesc", { name: teacher.user.fullName, defaultValue: `Select a PDF file to upload for ${teacher.user.fullName}` })}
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
                    <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={(e) => handleFileChange(e)}
                    />
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-slate-300 rounded-xl p-10 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer"
                    >
                        <FileUp className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                        <p className="text-slate-600 font-medium text-sm">{t("modals.teachers.clickToUpload", "Click to upload CV")}</p>
                        <p className="text-slate-400 text-xs mt-1">{t("modals.teachers.cvFormats", "PDF or Word Document (Max 5MB)")}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}