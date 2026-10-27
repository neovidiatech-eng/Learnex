import type { NotificationItem } from "../../../features/admin/pages/Offers/components/Notifications";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import type { NotificationFormValues } from "../../../lib/schema/NotificationSchema";
import { NotificationSchema } from "../../../lib/schema/NotificationSchema";
import { ChartNoAxesGantt, Edit, ListSortDescending, Users, X } from "lucide-react";

interface EditModalProps {
    isOpen: boolean;
    onClose: () => void;
    notification: NotificationItem | null;
}

export default function EditModal({ isOpen, onClose, notification }: EditModalProps) {
    const { t } = useTranslation();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<NotificationFormValues>(
        {
            resolver: zodResolver(NotificationSchema),
            values: {
                title: notification?.title || "",
                target: notification?.target || "",
                desc: notification?.desc || "",
                status: notification?.status || "",
            }
        }
    );

    const onSubmit = (data: NotificationFormValues) => {
        console.log(data);
        onClose();
    };

    if (!isOpen || !notification) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#163f5f]/10 flex items-center justify-center text-[#163f5f]">
                            <Edit className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">{t('notifications.editTitle', 'Edit Notification')}</h2>
                            <p className="text-[13px] font-medium text-slate-500">{t('notifications.editSubtitle', 'Update notification details below.')}</p>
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

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {/* Scrollable Fields Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <ChartNoAxesGantt className="w-3.5 h-3.5" />
                                    {t('notifications.title', 'Title')}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.title ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder={t('notifications.titlePlaceholder', 'Enter title')}
                                    {...register("title")}
                                />
                                {errors.title && <span className="text-xs text-red-500 mt-1 block">{errors.title.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Users className="w-3.5 h-3.5" /> {t('notifications.target', 'Target')} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.target ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder={t('notifications.targetPlaceholder', 'e.g. All Users')}
                                    {...register("target")}
                                />
                                {errors.target && <span className="text-xs text-red-500 mt-1 block">{errors.target.message}</span>}
                            </div>
                        </div>

                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <ListSortDescending className="w-3.5 h-3.5" /> {t('notifications.description', 'Description')} <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    className={`w-full max-h-40 min-h-12 rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${errors.desc ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder={t('notifications.descPlaceholder', 'e.g. 10% off on all courses')}
                                    {...register("desc")}
                                ></textarea>
                                {errors.desc && <span className="text-xs text-red-500 mt-1 block">{errors.desc.message}</span>}
                            </div>
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            {t('common.cancel', 'Cancel')}
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer"
                        >
                            {t('notifications.updateNotification', 'Update Notification')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}