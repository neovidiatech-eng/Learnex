import {
  X,
  Package,
  Video,
  User,
  Calendar,
  Globe,
  FileText,
  Loader2,
  AlertCircle,
} from "lucide-react";
import type { Plan } from "../../../types/plan";
import { useGetPlanById } from "../../../features/admin/hooks/usePlans";
import { useTranslation } from "react-i18next";

interface ViewPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  planId?: string | null;
  plan?: Plan | null;
  onEdit?: (plan: Plan) => void;
}

export default function ViewPlanModal({
  isOpen,
  onClose,
  planId,
  plan: initialPlan,
}: ViewPlanModalProps) {
  const { t, i18n } = useTranslation();
  const activeId = planId || initialPlan?.id || null;
  const {
    data: fetchedPlan,
    isLoading,
  } = useGetPlanById(isOpen && activeId ? activeId : null, i18n.language);

  if (!isOpen) return null;

  const rawPlan: any = fetchedPlan || initialPlan;
  const plan: Plan | null = (rawPlan?.data && typeof rawPlan.data === "object" && !rawPlan.sessionsCount) ? rawPlan.data : rawPlan;

  if (isLoading && !plan) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
          onClick={onClose}
        />
        <div
          className="relative bg-white rounded-[28px] shadow-2xl shadow-slate-900/20 w-full max-w-md p-10 flex flex-col items-center justify-center gap-4 z-10 border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#163f5f]">
            <Loader2 className="w-6 h-6 animate-spin text-[#163f5f]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">{t("modals.plans.loadingPlan", "Loading Plan Details")}</h3>
            <p className="text-xs text-slate-400 mt-1">{t("modals.plans.fetchingPlan", "Fetching latest package information...")}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
          onClick={onClose}
        />
        <div
          className="relative bg-white rounded-[28px] shadow-2xl shadow-slate-900/20 w-full max-w-md p-8 flex flex-col items-center justify-center gap-4 z-10 border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">{t("modals.plans.failedLoad", "Failed to Load Plan")}</h3>
            <p className="text-xs text-slate-400 mt-1">{t("modals.plans.failedLoadDesc", "Unable to retrieve plan details from the server.")}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            {t("common.close", "Close")}
          </button>
        </div>
      </div>
    );
  }

  const translation = plan.sessionPlansTranslations?.[0];
  const title = translation?.title || "Subscription Plan";
  const description = translation?.description;
  const teacherName = plan.teacher?.user?.fullName || t("modals.plans.notAssigned", "Not Assigned");
  const themeColor = plan.color || "#163f5f";

  const numPrice = Number(plan.price) || 0;
  const numDiscount = Number(plan.discountValue) || 0;

  const hasDiscount = Boolean(
    plan.discountType &&
      plan.discountValue !== null &&
      plan.discountValue !== undefined &&
      plan.discountValue !== "" &&
      numDiscount > 0
  );

  // Calculate original price if discount exists
  let originalPrice: number | null = null;
  if (hasDiscount) {
    if (plan.discountType === "PERCENTAGE" && numDiscount < 100) {
      originalPrice = Math.round((numPrice / (1 - numDiscount / 100)) * 100) / 100;
    } else if (plan.discountType === "FIXED") {
      originalPrice = numPrice + numDiscount;
    }
  }

  const formattedDate = plan.createdAt
    ? new Date(plan.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "—";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className="relative bg-white rounded-[28px] shadow-2xl shadow-slate-900/20 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10 border border-slate-100 text-start"
      >
        {/* Top Accent Strip */}
        <div
          className="h-1.5 w-full shrink-0"
          style={{ backgroundColor: themeColor }}
        />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-slate-100 bg-white shrink-0">
          <div className="flex items-center gap-3.5">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform"
              style={{
                backgroundColor: `${themeColor}14`,
                color: themeColor,
              }}
            >
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  {t("modals.plans.viewTitle", "Plan Details")}
                </h2>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {t("modals.plans.planDetailsDesc", "Overview of package quota, pricing & instructor assignment")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div
          className="p-7 overflow-y-auto scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden space-y-6"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Main Title & Price Hero Banner */}
          <div className="relative rounded-2xl p-6 border border-slate-100 bg-gradient-to-br from-slate-50/80 via-white to-slate-50/40 overflow-hidden">
            <div
              className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl opacity-15 pointer-events-none"
              style={{ backgroundColor: themeColor }}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 flex-1 pe-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white border border-slate-200 text-slate-600 shadow-2xs">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: themeColor }}
                    />
                    {t("modals.plans.package", "Package")}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {title}
                </h3>
              </div>

              {/* Price Block */}
              <div className="flex flex-col sm:items-end justify-center shrink-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900 tracking-tight">
                    ${plan.price}
                  </span>
                  {hasDiscount && (
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-lg border ${
                        plan.discountType === "PERCENTAGE"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {plan.discountType === "PERCENTAGE"
                        ? `${plan.discountValue}% OFF`
                        : `-$${plan.discountValue} OFF`}
                    </span>
                  )}
                </div>
                {hasDiscount && originalPrice && (
                  <span className="text-xs text-slate-400 line-through font-medium mt-0.5">
                    {t("modals.plans.original", "Original")}: ${originalPrice}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Sessions Count */}
            <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-xs flex flex-col gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Video className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  {t("modals.plans.sessions", "Sessions")}
                </p>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">
                  {plan.sessionsCount || 0}
                  <span className="text-xs font-medium text-slate-400 ms-1">{t("modals.plans.classes", "Classes")}</span>
                </p>
              </div>
            </div>

            {/* Teacher */}
            <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-xs flex flex-col gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  {t("modals.plans.instructor", "Instructor")}
                </p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 truncate" title={teacherName}>
                  {teacherName}
                </p>
              </div>
            </div>

            {/* Language */}
            <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-xs flex flex-col gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  {t("modals.plans.language", "Language")}
                </p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  {translation?.lang ? translation.lang.toUpperCase() : "EN"}
                </p>
              </div>
            </div>

            {/* Created At */}
            <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-xs flex flex-col gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  {t("modals.coupons.created", "Created")}
                </p>
                <p className="text-xs font-bold text-slate-900 mt-0.5">
                  {formattedDate}
                </p>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-xs uppercase tracking-wider">
              <FileText className="w-4 h-4 text-slate-400" />
              <span>{t("modals.categories.description", "Description")}</span>
            </div>
            {description ? (
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {description}
              </p>
            ) : (
              <p className="text-sm text-slate-400 italic font-normal">
                {t("modals.plans.noDescription", "No description provided for this plan.")}
              </p>
            )}
          </div>        
        </div>

        {/* Modal Footer */}
        <div className="px-7 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-xl transition-all shadow-2xs cursor-pointer active:scale-98"
          >
            {t("common.close", "Close")}
          </button>
        </div>
      </div>
    </div>
  );
}