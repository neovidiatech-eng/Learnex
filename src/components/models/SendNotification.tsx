import { useState } from "react";
import { 
  X, 
  Send, 
  ChevronDown, 
  Megaphone, 
  Info, 
  Loader2, 
  Globe, 
  Link2, 
  BellRing,
  Sparkles,
  Users,
  Shield,
  Server
} from "lucide-react";
import { SendNotificationSchema, type SendNotificationFormValues } from "../../lib/schema/SendNotification";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useCreateNotification } from "../../features/admin/hooks/useNotifications";
import { useTranslation } from "react-i18next";

interface SendNotificationProps {
  isOpen: boolean;
  onClose: () => void;
}

type NotificationType = "SYSTEM" | "PROMOTION";
type PriorityType = "LOW" | "MEDIUM" | "HIGH";
type ReceiverType = "USER" | "ADMIN" | "SYSTEM";

export default function SendNotification({ isOpen, onClose }: SendNotificationProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl" || i18n.language?.startsWith("ar");
  const [showPreview, setShowPreview] = useState(true);
  const { mutate: createNotification, isPending } = useCreateNotification();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<SendNotificationFormValues>({
    resolver: zodResolver(SendNotificationSchema),
    defaultValues: {
      type: "SYSTEM",
      receiverType: "USER",
      receiverId: "GLOBAL",
      title: "",
      message: "",
      link: "",
      priority: "MEDIUM",
      locale: isRtl ? "ar" : "en",
    },
  });

  const type = watch("type") as NotificationType;
  const priority = watch("priority") as PriorityType;
  const locale = watch("locale");
  const receiverType = watch("receiverType") as ReceiverType;
  const title = watch("title");
  const message = watch("message");
  const link = watch("link");

  const setType = (val: NotificationType) => setValue("type", val, { shouldValidate: true, shouldDirty: true });
  const setPriority = (val: PriorityType) => setValue("priority", val, { shouldValidate: true, shouldDirty: true });
  const setLocale = (val: "en" | "ar") => setValue("locale", val, { shouldValidate: true, shouldDirty: true });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (data: SendNotificationFormValues) => {
    const payload = {
      receiverId: data.receiverId || "GLOBAL",
      receiverType: data.receiverType || "USER",
      type: data.type || type || "SYSTEM",
      priority: data.priority || priority || "MEDIUM",
      link: data.link?.trim() ? data.link.trim() : undefined,
      translations: [
        {
          locale: data.locale || locale || "en",
          title: data.title,
          message: data.message,
        },
      ],
    };

    createNotification(payload, {
      onSuccess: () => {
        handleClose();
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity duration-300"
        onClick={handleClose}
      />

      {/* Modal Card */}
      <div className="relative z-50 bg-white rounded-3xl shadow-2xl border border-slate-100/80 w-full max-w-xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-auto">
        {/* Header with Gradient Accent */}
        <div className="relative p-6 pb-5 border-b border-slate-100 bg-linear-to-r from-slate-50 via-white to-sky-50/30 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-primary to-[#1a4f77] text-white flex items-center justify-center shadow-lg shadow-primary/20 ring-4 ring-primary/10">
              <BellRing className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">{t("modals.notifications.sendTitle")}</h2>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-primary/10 text-primary rounded-full uppercase tracking-wider">
                  {isRtl ? "بث إداري" : "Admin Broadcast"}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{t("notifications.subtitle")}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-2 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-y-auto max-h-[75vh] p-6 space-y-5 scrollbar-hide">
          {/* Hidden Form Inputs */}
          <input type="hidden" {...register("type")} />
          <input type="hidden" {...register("priority")} />
          <input type="hidden" {...register("locale")} />
          <input type="hidden" {...register("receiverId")} />

          {/* 1. Notification Category Pills */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <span>{t("common.type")}</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setType("SYSTEM")}
                className={`flex items-center justify-center gap-2.5 py-2.5 px-3.5 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
                  type === "SYSTEM"
                    ? "bg-primary/10 border-primary text-primary shadow-sm ring-2 ring-primary/20"
                    : "bg-slate-50/60 border-slate-200/80 text-slate-600 hover:bg-slate-100"
                }`}
              >
                <div className={`p-1.5 rounded-lg ${type === "SYSTEM" ? "bg-primary text-white" : "bg-slate-200 text-slate-600"}`}>
                  <Info className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-bold">{t("notifications.typeSystem")}</span>
                  <span className="text-[10px] font-normal text-slate-500">{isRtl ? "تحديثات وتنبيهات" : "Updates & alerts"}</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setType("PROMOTION")}
                className={`flex items-center justify-center gap-2.5 py-2.5 px-3.5 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
                  type === "PROMOTION"
                    ? "bg-amber-50 border-amber-300 text-amber-800 shadow-sm ring-2 ring-amber-400/20"
                    : "bg-slate-50/60 border-slate-200/80 text-slate-600 hover:bg-slate-100"
                }`}
              >
                <div className={`p-1.5 rounded-lg ${type === "PROMOTION" ? "bg-amber-500 text-white" : "bg-slate-200 text-slate-600"}`}>
                  <Megaphone className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-bold">{t("notifications.typePromotion")}</span>
                  <span className="text-[10px] font-normal text-slate-500">{isRtl ? "عروض ودورات" : "Marketing & courses"}</span>
                </div>
              </button>
            </div>
            {errors.type && <p className="text-red-500 text-xs font-medium">{errors.type.message}</p>}
          </div>

          {/* 2. Target Audience & Language Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Target Audience */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <span>{t("modals.notifications.recipientType")}</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 start-3 flex items-center pointer-events-none text-slate-400">
                  {receiverType === "USER" && <Users className="w-4 h-4 text-primary" />}
                  {receiverType === "ADMIN" && <Shield className="w-4 h-4 text-purple-600" />}
                  {receiverType === "SYSTEM" && <Server className="w-4 h-4 text-slate-600" />}
                </div>
                <select
                  {...register("receiverType")}
                  className="w-full rounded-2xl border border-slate-200/90 py-2.5 ps-9.5 pe-10 text-xs font-semibold text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all bg-slate-50/50 hover:bg-white appearance-none cursor-pointer"
                >
                  <option value="USER">{t("modals.notifications.allUsers")}</option>
                  <option value="ADMIN">{isRtl ? "المسؤولون والمشرفون" : "Administrators"}</option>
                  <option value="SYSTEM">{isRtl ? "بث النظام العام" : "System Broadcast"}</option>
                </select>
                <div className="absolute inset-y-0 end-3 flex items-center pointer-events-none text-slate-400">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
              {errors.receiverType && <p className="text-red-500 text-xs font-medium">{errors.receiverType.message}</p>}
            </div>

            {/* Language Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <span>{t("settings.language")}</span>
              </label>
              <div className="flex items-center justify-between p-1 bg-slate-100/80 rounded-2xl border border-slate-200/80 h-10.5">
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`flex-1 h-full rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
                    locale === "en"
                      ? "bg-white text-primary shadow-xs ring-1 ring-slate-200"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>English (EN)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("ar")}
                  className={`flex-1 h-full rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
                    locale === "ar"
                      ? "bg-white text-primary shadow-xs ring-1 ring-slate-200"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <span>العربية (AR)</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3. Priority Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">{t("modals.notifications.priority")}</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPriority("LOW")}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                  priority === "LOW"
                    ? "bg-emerald-50 border-emerald-400 text-emerald-700 ring-2 ring-emerald-500/20"
                    : "bg-white border-slate-200/80 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${priority === "LOW" ? "bg-emerald-500 animate-ping" : "bg-emerald-400"}`} />
                <span>{t("modals.notifications.low")}</span>
              </button>

              <button
                type="button"
                onClick={() => setPriority("MEDIUM")}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                  priority === "MEDIUM"
                    ? "bg-primary/10 border-primary text-primary ring-2 ring-primary/20"
                    : "bg-white border-slate-200/80 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${priority === "MEDIUM" ? "bg-primary animate-ping" : "bg-slate-400"}`} />
                <span>{t("modals.notifications.normal")}</span>
              </button>

              <button
                type="button"
                onClick={() => setPriority("HIGH")}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                  priority === "HIGH"
                    ? "bg-rose-50 border-rose-400 text-rose-700 ring-2 ring-rose-500/20"
                    : "bg-white border-slate-200/80 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${priority === "HIGH" ? "bg-rose-500 animate-ping" : "bg-rose-400"}`} />
                <span>{t("modals.notifications.high")}</span>
              </button>
            </div>
            {errors.priority && <p className="text-red-500 text-xs font-medium">{errors.priority.message}</p>}
          </div>

          {/* 4. Title Input */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t("modals.notifications.title")} <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] text-slate-400 font-medium">{title?.length || 0}</span>
            </div>
            <input
              type="text"
              {...register("title")}
              dir={locale === "ar" ? "rtl" : "ltr"}
              placeholder={locale === "ar" ? "عنوان الإشعار..." : "e.g. New Course Available!"}
              className="w-full rounded-2xl border border-slate-200/90 p-3 text-xs font-medium text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all bg-slate-50/40 hover:bg-white placeholder:text-slate-400"
            />
            {errors.title && <p className="text-red-500 text-xs font-medium">{errors.title.message}</p>}
          </div>

          {/* 5. Message Textarea */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t("modals.notifications.message")} <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] text-slate-400 font-medium">{message?.length || 0}</span>
            </div>
            <textarea
              {...register("message")}
              dir={locale === "ar" ? "rtl" : "ltr"}
              placeholder={locale === "ar" ? "نص الإشعار التفصيلي..." : "e.g. Explore the new Full Stack AI Bootcamp now live on LearnX."}
              rows={3}
              className="w-full rounded-2xl border border-slate-200/90 p-3 text-xs font-medium text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all bg-slate-50/40 hover:bg-white resize-none placeholder:text-slate-400 leading-relaxed"
            />
            {errors.message && <p className="text-red-500 text-xs font-medium">{errors.message.message}</p>}
          </div>

          {/* 6. Link URL Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>{t("modals.notifications.link")}</span>
              <span className="text-[10px] text-slate-400 font-normal lowercase">({t("common.optional")})</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 start-3 flex items-center pointer-events-none text-slate-400">
                <Link2 className="w-4 h-4" />
              </div>
              <input
                type="text"
                {...register("link")}
                placeholder="e.g. /courses/python-bootcamp"
                className="w-full rounded-2xl border border-slate-200/90 py-2.5 ps-9.5 pe-3 text-xs font-medium text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all bg-slate-50/40 hover:bg-white placeholder:text-slate-400"
              />
            </div>
            {errors.link && <p className="text-red-500 text-xs font-medium">{errors.link.message}</p>}
          </div>

          {/* 7. Live Interactive Preview Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-linear-to-br from-slate-50/70 to-white p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{isRtl ? "معاينة حية" : "Live Preview"}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
              >
                {showPreview ? (isRtl ? "إخفاء" : "Hide") : (isRtl ? "إظهار" : "Show")}
              </button>
            </div>

            {showPreview && (
              <div 
                dir={locale === "ar" ? "rtl" : "ltr"}
                className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm flex items-start gap-3 transition-all"
              >
                <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                  priority === "HIGH" ? "bg-rose-100 text-rose-600" :
                  priority === "MEDIUM" ? "bg-primary/10 text-primary" : "bg-emerald-100 text-emerald-600"
                }`}>
                  <BellRing className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-900 truncate">
                      {title?.trim() || t("modals.notifications.title")}
                    </h4>
                    <span className="text-[10px] text-slate-400 shrink-0 font-medium">{t("header.justNow")}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {message?.trim() || (isRtl ? "سيظهر نص الإشعار هنا للفئة المستهدفة." : "Your notification body will appear here.")}
                  </p>
                  {link?.trim() && (
                    <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-primary bg-primary/5 px-2 py-0.5 rounded-md">
                      <Link2 className="w-3 h-3" />
                      <span className="truncate max-w-50">{link}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleClose}
              disabled={isPending}
              className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            >
              {t("common.cancel")}
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="px-6 py-2.5 text-xs font-bold text-white bg-linear-to-r from-primary to-[#184d77] hover:from-[#133754] hover:to-primary rounded-xl transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t("common.loading")}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 rtl:-scale-x-100" />
                  <span>{t("modals.notifications.sendNow")}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
