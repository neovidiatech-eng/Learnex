import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import {
  Bell,
  ChartNoAxesGantt,
  ListSortDescending,
  Users,
  GraduationCap,
  X,
  Globe,
  Link as LinkIcon,
  Loader2,
  Tag,
  AlertTriangle,
} from "lucide-react";
import { Select, message } from "antd";
import { z } from "zod";
import { useCreateNotification } from "../../../features/admin/hooks/useNotifications";
import { useStudents } from "../../../features/admin/hooks/useStudents";
import { useTeachers } from "../../../features/admin/hooks/useTeachers";
import type { CreateNotificationPayload } from "../../../types/notification";

interface NotificationProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: string;
}

const AddNotificationSchema = z
  .object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    message: z.string().min(3, "Message must be at least 3 characters"),
    target: z.enum([
      "ALL_USERS",
      "ALL_STUDENTS",
      "ALL_TEACHERS",
      "ADMIN",
      "SPECIFIC_STUDENT",
      "SPECIFIC_TEACHER",
    ]),
    userId: z.string().optional(),
    type: z.string(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
    link: z.string().optional(),
    locale: z.enum(["en", "ar"]),
  })
  .refine(
    (data) => {
      if (data.target === "SPECIFIC_STUDENT" || data.target === "SPECIFIC_TEACHER") {
        return !!data.userId && data.userId.trim().length > 0;
      }
      return true;
    },
    {
      message: "Please select a specific recipient",
      path: ["userId"],
    }
  );

type AddNotificationFormValues = z.infer<typeof AddNotificationSchema>;

export default function AddModal({ isOpen, onClose, defaultType = "OFFER" }: NotificationProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl" || i18n.language?.startsWith("ar");
  const [apiError, setApiError] = useState<string | null>(null);

  const { data: studentsData, isLoading: isLoadingStudents } = useStudents("1", "100");
  const { data: teachersData, isLoading: isLoadingTeachers } = useTeachers("1", "100");
  const { mutate: createNotification, isPending } = useCreateNotification();

  const studentOptions =
    studentsData?.data?.students?.map((student) => ({
      value: student.user?.id || student.id,
      label: student.user?.fullName
        ? `${student.user.fullName} (${student.user.email || ""})`
        : `Student #${student.id}`,
    })) || [];

  const teacherOptions =
    teachersData?.data?.teachers?.map((teacher) => ({
      value: teacher.user?.id || teacher.id,
      label: teacher.user?.fullName
        ? `${teacher.user.fullName} (${teacher.user.email || ""})`
        : `Teacher #${teacher.id}`,
    })) || [];

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<AddNotificationFormValues>({
    resolver: zodResolver(AddNotificationSchema),
    defaultValues: {
      title: "",
      message: "",
      target: "ALL_USERS",
      userId: "",
      type: defaultType,
      priority: "MEDIUM",
      link: "",
      locale: isRtl ? "ar" : "en",
    },
  });

  const selectedLocale = watch("locale");
  const selectedTarget = watch("target");

  useEffect(() => {
    if (selectedTarget !== "SPECIFIC_STUDENT" && selectedTarget !== "SPECIFIC_TEACHER") {
      setValue("userId", "");
    }
  }, [selectedTarget, setValue]);

  useEffect(() => {
    if (isOpen) {
      reset({
        title: "",
        message: "",
        target: "ALL_USERS",
        userId: "",
        type: defaultType,
        priority: "MEDIUM",
        link: "",
        locale: isRtl ? "ar" : "en",
      });
      setApiError(null);
    }
  }, [isOpen, defaultType, isRtl, reset]);

  const handleClose = () => {
    reset();
    setApiError(null);
    onClose();
  };

  const onSubmit = (data: AddNotificationFormValues) => {
    setApiError(null);

    let receiverType: "SYSTEM" | "ALL_STUDENTS" | "ALL_TEACHERS" | "ADMIN" | "USER";
    let receiverId: string | undefined = undefined;

    switch (data.target) {
      case "ALL_USERS":
        receiverType = "SYSTEM";
        break;
      case "ALL_STUDENTS":
        receiverType = "ALL_STUDENTS";
        break;
      case "ALL_TEACHERS":
        receiverType = "ALL_TEACHERS";
        break;
      case "ADMIN":
        receiverType = "ADMIN";
        break;
      case "SPECIFIC_STUDENT":
      case "SPECIFIC_TEACHER":
        receiverType = "USER";
        receiverId = data.userId;
        break;
      default:
        receiverType = "SYSTEM";
    }

    const payload: CreateNotificationPayload = {
      receiverType,
      ...(receiverType === "USER" && receiverId ? { receiverId } : {}),
      type: data.type || defaultType || "OFFER",
      priority: data.priority || "MEDIUM",
      link: data.link?.trim() ? data.link.trim() : undefined,
      translations: [
        {
          locale: data.locale || (isRtl ? "ar" : "en"),
          title: data.title.trim(),
          message: data.message.trim(),
        },
      ],
    };

    createNotification(payload, {
      onSuccess: () => {
        message.success(t("common.success", "Operation completed successfully"));
        handleClose();
      },
      onError: (error: any) => {
        const validationDetail = error?.response?.data?.validationError?.[0]?.details?.[0]?.message;
        const msg =
          validationDetail ||
          error?.response?.data?.message ||
          error?.response?.data?.error_message ||
          error?.message ||
          t("common.error", "Failed to create notification");
        setApiError(msg);
        message.error(msg);
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={handleClose}
      />

      {/* Modal Content */}
      <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-slate-900">
                {t("notifications.addTitle", "Add New Notification")}
              </h2>
              <p className="text-[13px] font-medium text-slate-500">
                {t("notifications.addSubtitle", "Enter notification details below.")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-none">
            {/* API Error Alert */}
            {apiError && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{apiError}</span>
              </div>
            )}

            {/* Language Selection Row */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                {t("settings.language", "Language")}
              </span>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setValue("locale", "en")}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    selectedLocale === "en"
                      ? "bg-white text-primary shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => setValue("locale", "ar")}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    selectedLocale === "ar"
                      ? "bg-white text-primary shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  العربية (AR)
                </button>
              </div>
            </div>

            {/* Title */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                <ChartNoAxesGantt className="w-3.5 h-3.5" />
                {t("notifications.title", "Title")}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${
                  errors.title ? "border-red-500" : "border-slate-200"
                }`}
                placeholder={t("notifications.titlePlaceholder", "Enter title")}
                {...register("title")}
              />
              {errors.title && (
                <span className="text-xs text-red-500 mt-1 block">{errors.title.message}</span>
              )}
            </div>

            {/* Target Select (Mapped strictly to backend receiverType) */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                <Users className="w-3.5 h-3.5" /> {t("offers.target", "Target")}{" "}
                <span className="text-red-500">*</span>
              </label>
              <Controller
                name="target"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value}
                    onChange={(val) => field.onChange(val)}
                    placeholder={t("offers.selectTarget", "Select target")}
                    className={`w-full rounded-2xl border h-11 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${
                      errors.target ? "border-red-500" : "border-slate-200"
                    }`}
                    options={[
                      { value: "ALL_USERS", label: isRtl ? "كل المستخدمين (All Users)" : "All Users" },
                      { value: "ALL_STUDENTS", label: isRtl ? "كل الطلاب (All Students)" : "All Students" },
                      { value: "ALL_TEACHERS", label: isRtl ? "كل المعلمين (All Teachers)" : "All Teachers" },
                      { value: "ADMIN", label: isRtl ? "المسؤولون فقط (Admins)" : "Admins" },
                      {
                        value: "SPECIFIC_STUDENT",
                        label: isRtl ? "طالب محدد (Specific Student)" : "Specific Student",
                      },
                      {
                        value: "SPECIFIC_TEACHER",
                        label: isRtl ? "معلم محدد (Specific Teacher)" : "Specific Teacher",
                      },
                    ]}
                  />
                )}
              />
              {errors.target && (
                <span className="text-xs text-red-500 mt-1 block">{errors.target.message}</span>
              )}
            </div>

            {/* Conditional Specific Student Select */}
            {selectedTarget === "SPECIFIC_STUDENT" && (
              <div className="w-full">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />{" "}
                  {isRtl ? "اختر الطالب" : "Select Student"}{" "}
                  <span className="text-red-500">*</span>
                </label>
                <Controller
                  name="userId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      value={field.value || null}
                      showSearch
                      allowClear
                      placeholder={isRtl ? "ابحث واختر الطالب" : "Search & select student"}
                      className={`w-full rounded-2xl border h-11 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${
                        errors.userId ? "border-red-500" : "border-slate-200"
                      }`}
                      options={studentOptions}
                      loading={isLoadingStudents}
                      filterOption={(input, option) =>
                        ((option?.label as string) ?? "").toLowerCase().includes(input.toLowerCase())
                      }
                      onChange={(val) => field.onChange(val || "")}
                    />
                  )}
                />
                {errors.userId && (
                  <span className="text-xs text-red-500 mt-1 block">
                    {errors.userId.message}
                  </span>
                )}
              </div>
            )}

            {/* Conditional Specific Teacher Select */}
            {selectedTarget === "SPECIFIC_TEACHER" && (
              <div className="w-full">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  <Users className="w-3.5 h-3.5" />{" "}
                  {isRtl ? "اختر المعلم" : "Select Teacher"}{" "}
                  <span className="text-red-500">*</span>
                </label>
                <Controller
                  name="userId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      value={field.value || null}
                      showSearch
                      allowClear
                      placeholder={isRtl ? "ابحث واختر المعلم" : "Search & select teacher"}
                      className={`w-full rounded-2xl border h-11 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${
                        errors.userId ? "border-red-500" : "border-slate-200"
                      }`}
                      options={teacherOptions}
                      loading={isLoadingTeachers}
                      filterOption={(input, option) =>
                        ((option?.label as string) ?? "").toLowerCase().includes(input.toLowerCase())
                      }
                      onChange={(val) => field.onChange(val || "")}
                    />
                  )}
                />
                {errors.userId && (
                  <span className="text-xs text-red-500 mt-1 block">
                    {errors.userId.message}
                  </span>
                )}
              </div>
            )}

            {/* Type & Priority */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-full">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {t("common.type", "Type")}
                </label>
                <select
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white cursor-pointer"
                  {...register("type")}
                >
                  <option value="OFFER">{isRtl ? "عرض (Offer)" : "Offer"}</option>
                  <option value="PROMOTION">{isRtl ? "ترويجي (Promotion)" : "Promotion"}</option>
                  <option value="SYSTEM">{isRtl ? "نظام (System)" : "System"}</option>
                </select>
              </div>

              <div className="w-full">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {t("notifications.priority", "Priority")}
                </label>
                <select
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white cursor-pointer"
                  {...register("priority")}
                >
                  <option value="LOW">{isRtl ? "منخفضة (Low)" : "Low"}</option>
                  <option value="MEDIUM">{isRtl ? "متوسطة (Medium)" : "Medium"}</option>
                  <option value="HIGH">{isRtl ? "عالية (High)" : "High"}</option>
                </select>
              </div>
            </div>

            {/* Link (Optional) */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                <LinkIcon className="w-3.5 h-3.5" />
                {t("notifications.link", "Link")}
                <span className="text-[10px] text-slate-400 font-normal">
                  ({t("common.optional", "Optional")})
                </span>
              </label>
              <input
                type="text"
                className="w-full rounded-xl border border-slate-200 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white"
                placeholder="https://learnex.com/offers/..."
                {...register("link")}
              />
            </div>

            {/* Message / Description */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                <ListSortDescending className="w-3.5 h-3.5" />
                {t("notifications.description", "Description / Message")}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                className={`w-full max-h-40 rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${
                  errors.message ? "border-red-500" : "border-slate-200"
                }`}
                placeholder={t("notifications.descPlaceholder", "e.g. 10% off on all courses")}
                {...register("message")}
              />
              {errors.message && (
                <span className="text-xs text-red-500 mt-1 block">{errors.message.message}</span>
              )}
            </div>
          </div>

          {/* Fixed Footer Buttons */}
          <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
            <button
              type="button"
              onClick={handleClose}
              disabled={isPending}
              className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer disabled:opacity-50"
            >
              {t("common.cancel", "Cancel")}
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-60 flex items-center gap-2"
            >
              {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
              {t("notifications.saveNotification", "Save Notification")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
