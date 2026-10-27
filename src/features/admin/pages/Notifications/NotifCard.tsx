import { Send, BellRing, CheckCheck, AlertTriangle, Sparkles, MessageSquare } from "lucide-react";
import { useTranslation } from "react-i18next";

interface NotifCardProps {
  totalCount?: number;
  unreadCount?: number;
  highPriorityCount?: number;
  onOpenCreate?: () => void;
}

export default function NotifCard({
  totalCount = 0,
  unreadCount = 0,
  highPriorityCount = 0,
  onOpenCreate,
}: NotifCardProps) {
  const { t } = useTranslation();

  const stats = [
    {
      title: t("notifications.totalSent"),
      number: totalCount,
      icon: BellRing,
      color: "text-primary",
      bg: "bg-primary/10",
      pillBg: "bg-slate-100 text-slate-800",
    },
    {
      title: t("notifications.unread"),
      number: unreadCount,
      icon: CheckCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      pillBg: "bg-emerald-50 text-emerald-700",
    },
    {
      title: t("notifications.highPriority"),
      number: highPriorityCount,
      icon: AlertTriangle,
      color: "text-rose-600",
      bg: "bg-rose-50",
      pillBg: "bg-rose-50 text-rose-700",
    },
  ];

  const quickTemplates = [
    { title: t("notifications.templateCourse"), desc: t("notifications.templateCourseDesc"), icon: Sparkles, color: "text-amber-500 bg-amber-50" },
    { title: t("notifications.templateMaintenance"), desc: t("notifications.templateMaintenanceDesc"), icon: AlertTriangle, color: "text-rose-500 bg-rose-50" },
    { title: t("notifications.templateWelcome"), desc: t("notifications.templateWelcomeDesc"), icon: MessageSquare, color: "text-primary bg-primary/10" },
  ];

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* 1. Statistics Card */}
      <div className="bg-white shadow-sm border border-slate-100/80 p-5 rounded-2xl w-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <h3 className="font-bold text-slate-900 text-sm tracking-tight">{t("notifications.overview")}</h3>
          </div>
          <span className="text-[11px] font-semibold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md">{t("notifications.live")}</span>
        </div>

        <div className="flex flex-col gap-2.5">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${stat.bg} ${stat.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-semibold text-slate-700">{stat.title}</h4>
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${stat.pillBg}`}>
                  {stat.number}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Quick Actions Card */}
      <div className="bg-white shadow-sm border border-slate-100/80 p-5 rounded-2xl w-full">
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="font-bold text-slate-900 text-sm tracking-tight">{t("notifications.quickBroadcasts")}</h3>
          <span className="text-[11px] text-slate-400 font-medium">{t("notifications.templates")}</span>
        </div>

        <div className="flex flex-col gap-2">
          {quickTemplates.map((template, index) => {
            const Icon = template.icon;
            return (
              <div
                key={index}
                onClick={onOpenCreate}
                className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/60 transition-all cursor-pointer"
              >
                <div className={`p-2 rounded-xl shrink-0 mt-0.5 transition-transform group-hover:scale-110 ${template.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 group-hover:text-primary transition-colors truncate">
                    {template.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">{template.desc}</p>
                </div>
                <Send className="w-3.5 h-3.5 text-slate-300 group-hover:text-primary transition-colors shrink-0 mt-1 opacity-0 group-hover:opacity-100 rtl:-scale-x-100" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}