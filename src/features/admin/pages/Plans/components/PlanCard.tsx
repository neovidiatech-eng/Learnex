import { Package, Video, Users, Eye } from "lucide-react";
import type { Plan } from "../../../../../types/plan";
import { useTranslation } from "react-i18next";

interface PlanCardProps {
  plan: Plan;
  onView: (plan: Plan) => void;
}

export default function PlanCard({ plan, onView }: PlanCardProps) {
  const { t } = useTranslation();
  const translation = plan.sessionPlansTranslations?.[0];
  const title = translation?.title || t("plans.untitledPlan", "Untitled Plan");
  const description = translation?.description;
  const teacherName = plan.teacher?.user?.fullName || t("courses.instructor", "Instructor");

  const hasDiscount = Boolean(
    plan.discountType &&
    plan.discountValue !== null &&
    plan.discountValue !== undefined &&
    plan.discountValue !== "" &&
    Number(plan.discountValue) > 0
  );

  const getDiscountBadge = () => {
    if (!hasDiscount) return null;
    if (plan.discountType === "PERCENTAGE") {
      return (
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-200 shadow-xs">
          {plan.discountValue}% {t("common.off", "OFF")}
        </span>
      );
    }
    return (
      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-xs">
        -${plan.discountValue} {t("common.off", "OFF")}
      </span>
    );
  };

  return (
    <div
      className="bg-white rounded-3xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.04)] hover:shadow-[0_8px_30px_rgba(22,63,95,0.08)] hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between relative group text-start overflow-hidden"
    >
      {/* Top Color Accent Line */}
      <div
        className="absolute top-0 left-0 right-0 h-1.5"
        style={{ backgroundColor: plan.color || "#163f5f" }}
      />

      {/* Card Header */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs"
              style={{
                backgroundColor: plan.color ? `${plan.color}15` : "#f4f7fa",
                color: plan.color || "#163f5f",
              }}
            >
              <Package className="w-6 h-6 stroke-[1.8]" />
            </div>

            <div className="flex flex-col">
              <h3 className="text-base font-bold text-[#1a1a2e] tracking-tight line-clamp-2" title={title}>
                {title}
              </h3>
            </div>
          </div>
        </div>

        {/* Pricing Box */}
        <div className="bg-[#f8fafc] border border-gray-100 rounded-2xl p-4 mb-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-3xl font-extrabold text-[#1a1a2e] tracking-tight">
              ${plan.price}
            </span>
            {getDiscountBadge()}
          </div>

          {/* Metrics summary row */}
          <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-gray-200/60 text-xs">
            <div className="flex items-center justify-center gap-1.5 text-gray-600 font-semibold border-e border-gray-200">
              <Video className="w-3.5 h-3.5 text-[#163f5f]" />
              <span>{plan.sessionsCount || 0} {t("modals.plans.sessions", "Sessions")}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-gray-600 font-semibold">
              <Users className="w-3.5 h-3.5 text-[#163f5f]" />
              <span className="truncate">{teacherName}</span>
            </div>
          </div>
        </div>

        {/* Description preview */}
        <div className="mb-5 space-y-1.5 text-start">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
            {t("common.description", "Description")}
          </span>
          {description ? (
            <p className="text-xs text-[#4a6680] font-medium line-clamp-2 leading-relaxed">
              {description}
            </p>
          ) : (
            <span className="text-xs text-gray-400 italic">{t("modals.plans.noDescription", "No description provided")}</span>
          )}
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
        <button
          type="button"
          onClick={() => onView(plan)}
          className="flex-1 h-10 rounded-xl bg-[#163f5f] hover:bg-[#1a4d74] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-[#163f5f]/15 cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>{t("plans.viewPlan", "View Plan")}</span>
        </button>
      </div>
    </div>
  );
}
