import { X, Clock, ChevronDown } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker, TimePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { useTranslation } from "react-i18next";

dayjs.extend(customParseFormat);
import { ScheduleNotificationSchema, type ScheduleNotificationFormValues } from "../../lib/schema/SendNotification";

interface SchedualeModalProps {
  isOpen: boolean;
  onClose: () => void;
  notificationData?: {
    title: string;
    audience: string;
    type: string;
  };
}

export default function SchedualeModal({
  isOpen,
  onClose,
  notificationData = {
    title: "Weekly Digest",
    audience: "All Students",
    type: "Push Notification",
  },
}: SchedualeModalProps) {
  const { t } = useTranslation();
  if (!isOpen) return null;

  const { register, handleSubmit, formState: { errors }, reset, watch, control } = useForm<ScheduleNotificationFormValues>({
    resolver: zodResolver(ScheduleNotificationSchema),
    defaultValues: {
      sendDate: "",
      sendTime: "",
      timezone: "UTC",
      repeat: "No repeat",
    },
  });

  const watchedDate = watch("sendDate");
  const watchedTime = watch("sendTime");
  const watchedTimezone = watch("timezone");

  const onSubmit = (data: ScheduleNotificationFormValues) => {
    console.log(data);
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-md flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 shrink-0">
          <h2 className="text-[16px] font-bold text-slate-900">{t("modals.notifications.scheduleTitle", "Schedule Notification")}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 p-6 space-y-4">
          {/* Notification Info Card */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
            <h4 className="text-[14px] font-bold text-slate-800">{notificationData.title}</h4>
            <p className="text-[12px] font-medium text-slate-500 mt-1">
              {t("common.to", "To")}: {notificationData.audience} • {notificationData.type}
            </p>
          </div>

          {/* Date & Time Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-bold text-slate-700">
                {t("modals.notifications.sendDate", "Send Date")} <span className="text-red-500">*</span>
              </label>
              <Controller
                name="sendDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    {...field}
                    value={field.value ? dayjs(field.value) : null}
                    onChange={(_, dateString) => field.onChange(dateString)}
                    className="w-full h-10.5 rounded-xl border border-slate-200 text-[13px] text-slate-800 font-medium hover:border-primary focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer"
                    format="YYYY-MM-DD"
                  />
                )}
              />
              {errors.sendDate && <p className="text-red-500 text-xs">{errors.sendDate.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-bold text-slate-700">
                {t("modals.notifications.sendTime", "Send Time")} <span className="text-red-500">*</span>
              </label>
              <Controller
                name="sendTime"
                control={control}
                render={({ field }) => (
                  <TimePicker
                    {...field}
                    value={field.value ? dayjs(field.value, "HH:mm") : null}
                    onChange={(_, timeString) => field.onChange(timeString)}
                    className="w-full h-10.5 rounded-xl border border-slate-200 text-[13px] text-slate-800 font-medium hover:border-primary focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer"
                    format="HH:mm"
                  />
                )}
              />
              {errors.sendTime && <p className="text-red-500 text-xs">{errors.sendTime.message}</p>}
            </div>
          </div>

          {/* Timezone */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-bold text-slate-700">{t("modals.notifications.timezone", "Timezone")}</label>
            <div className="relative">
              <select
                {...register("timezone")}
                className="w-full rounded-xl border border-slate-200 p-2.5 pe-10 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white appearance-none cursor-pointer"
              >
                <option value="UTC">UTC</option>
                <option value="EST">EST (Eastern Standard Time)</option>
                <option value="PST">PST (Pacific Standard Time)</option>
                <option value="GMT">GMT (Greenwich Mean Time)</option>
                <option value="IST">IST (Indian Standard Time)</option>
              </select>
              <div className="absolute inset-y-0 end-3 flex items-center pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            {errors.timezone && <p className="text-red-500 text-xs">{errors.timezone.message}</p>}
          </div>

          {/* Repeat */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-bold text-slate-700">{t("modals.notifications.repeat", "Repeat")}</label>
            <div className="relative">
              <select
                {...register("repeat")}
                className="w-full rounded-xl border border-slate-200 p-2.5 pe-10 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white appearance-none cursor-pointer"
              >
                <option value="No repeat">{t("modals.notifications.noRepeat", "No repeat")}</option>
                <option value="Daily">{t("modals.notifications.daily", "Daily")}</option>
                <option value="Weekly">{t("modals.notifications.weekly", "Weekly")}</option>
                <option value="Monthly">{t("modals.notifications.monthly", "Monthly")}</option>
              </select>
              <div className="absolute inset-y-0 end-3 flex items-center pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            {errors.repeat && <p className="text-red-500 text-xs">{errors.repeat.message}</p>}
          </div>

          {/* Dynamic Schedule Info Message */}
          <div className="bg-primary/5 border border-primary/10 rounded-xl p-3 flex items-center gap-2 text-[12px] font-medium text-primary">
            <Clock className="w-4 h-4 shrink-0 text-primary" />
            <span>
              {t("modals.notifications.willBeSentOn", "Will be sent on")}{" "}
              <strong className="font-bold">
                {watchedDate ? watchedDate : "Monday, Apr 15"}{" "}
                {watchedTime ? `${t("common.at", "at")} ${watchedTime}` : `${t("common.at", "at")} 9:00 AM`}{" "}
                {watchedTimezone}
              </strong>
            </span>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 bg-white mt-auto shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-[13px] font-bold text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
            >
              {t("common.cancel", "Cancel")}
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#0f293e] rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Clock className="w-4 h-4" />
              <span>{t("modals.notifications.scheduleBtn", "Schedule Notification")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
