
import { useState } from "react";
import NotifCard from "./NotifCard";
import { 
  CircleCheckBig, 
  Clock, 
  Send, 
  AlertTriangle, 
  Megaphone, 
  Info, 
  Trash2, 
  Check, 
  ExternalLink, 
  BellOff, 
  Sparkles,
  Users,
  Shield,
  Server
} from "lucide-react";
import { useTranslation } from "react-i18next";
import SendNotification from "../../../../components/models/SendNotification";
import SchedualeModal from "../../../../components/models/SchedualeModal";
import { 
  useNotifications, 
  useMarkAllNotificationsAsRead, 
  useMarkNotificationAsRead, 
  useDeleteNotification 
} from "../../hooks/useNotifications";
import Pagination from "../../../../components/ui/Pagination";
import LoadingSpinner from "../../../../components/ui/LoadingSpinner";

type FilterType = "ALL" | "UNREAD" | "HIGH";

const formatDateTime = (dateStr?: string) => {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dateStr;
  }
};

function NotificationsPage() {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSchdualeOpen, setIsSchdualeOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");
  const limit = 10;

  const { data, isLoading } = useNotifications(currentPage, limit);
  const { mutate: markAllAsRead, isPending: isMarkingAllRead } = useMarkAllNotificationsAsRead();
  const { mutate: markAsRead } = useMarkNotificationAsRead();
  const { mutate: deleteNotification } = useDeleteNotification();

  const notifications = data?.data?.notifications || [];
  const pagination = data?.data?.pagination;
  const totalCount = pagination?.totalItems ?? notifications.length;
  const unreadCount = data?.data?.unreadCount ?? notifications.filter((n) => !n.isRead).length;
  const highPriorityCount = notifications.filter((n) => n.priority === "HIGH").length;

  const filteredNotifications = notifications.filter((notif) => {
    if (activeFilter === "UNREAD") return !notif.isRead;
    if (activeFilter === "HIGH") return notif.priority === "HIGH";
    return true;
  });

  const getTypeMeta = (type?: string) => {
    switch (type) {
      case "SYSTEM_ALERT":
        return {
          label: t("notifications.typeAlert"),
          icon: AlertTriangle,
          badgeClass: "bg-rose-50 text-rose-700 border-rose-200/80",
          iconBg: "bg-rose-100 text-rose-600",
        };
      case "PROMOTION":
        return {
          label: t("notifications.typePromotion"),
          icon: Megaphone,
          badgeClass: "bg-amber-50 text-amber-800 border-amber-200/80",
          iconBg: "bg-amber-100 text-amber-700",
        };
      case "SYSTEM":
      default:
        return {
          label: t("notifications.typeSystem"),
          icon: Info,
          badgeClass: "bg-primary/10 text-primary border-primary/20",
          iconBg: "bg-primary/10 text-primary",
        };
    }
  };

  const getPriorityBadge = (priority?: string) => {
    switch (priority) {
      case "HIGH":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200/80">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            {t("notifications.priorityHigh")}
          </span>
        );
      case "MEDIUM":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary/10 text-primary border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {t("notifications.priorityMedium")}
          </span>
        );
      case "LOW":
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {t("notifications.priorityLow")}
          </span>
        );
    }
  };

  const getAudienceIcon = (receiverType?: string) => {
    switch (receiverType) {
      case "ADMIN":
        return <Shield className="w-3.5 h-3.5 text-purple-600" />;
      case "SYSTEM":
        return <Server className="w-3.5 h-3.5 text-slate-500" />;
      case "USER":
      default:
        return <Users className="w-3.5 h-3.5 text-primary" />;
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="page-title">{t("notifications.title")}</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary">
              {t("notifications.totalCount", { count: totalCount })}
            </span>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700">
                {t("notifications.unreadCount", { count: unreadCount })}
              </span>
            )}
          </div>
          <p className="text-[#8b9ab0] text-xs font-medium mt-1">
            {t("notifications.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => markAllAsRead()}
            disabled={isMarkingAllRead || unreadCount === 0}
            className="flex items-center gap-2 cursor-pointer bg-white hover:bg-slate-50 border border-slate-200/90 px-3.5 py-2.5 rounded-xl transition-all text-slate-700 font-semibold text-xs shadow-xs disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <CircleCheckBig className="w-4 h-4 text-emerald-600" />
            <span>{isMarkingAllRead ? t("notifications.marking") : t("notifications.markAllRead")}</span>
          </button>

          {/* <button
            type="button"
            onClick={() => setIsSchdualeOpen(true)}
            className="flex items-center gap-2 cursor-pointer bg-slate-100 hover:bg-slate-200/80 border border-slate-200/60 px-4 py-2.5 rounded-xl transition-all text-primary font-semibold text-xs shadow-xs"
          >
            <Clock className="w-4 h-4" />
            <span>{t("notifications.schedule")}</span>
          </button> */}

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 cursor-pointer bg-linear-to-r from-primary to-[#1a4f77] hover:from-[#133754] hover:to-primary px-5 py-2.5 rounded-xl transition-all text-white font-bold text-xs shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
          >
            <Send className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{t("notifications.createNotification")}</span>
          </button>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row gap-6 w-full items-start">
        {/* Left Column: Notifications Stream */}
        <div className="flex flex-col gap-3.5 w-full lg:w-[70%]">
          {/* Filter Pills Bar */}
          <div className="flex items-center justify-between p-1.5 bg-white border border-slate-100 rounded-2xl shadow-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
              <button
                type="button"
                onClick={() => setActiveFilter("ALL")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === "ALL"
                    ? "bg-primary text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {t("notifications.tabAll", { count: totalCount })}
              </button>

              <button
                type="button"
                onClick={() => setActiveFilter("UNREAD")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeFilter === "UNREAD"
                    ? "bg-primary text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <span>{t("notifications.tabUnread")}</span>
                {unreadCount > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    activeFilter === "UNREAD" ? "bg-white/20 text-white" : "bg-rose-100 text-rose-700"
                  }`}>
                    {unreadCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveFilter("HIGH")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeFilter === "HIGH"
                    ? "bg-primary text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <span>{t("notifications.tabHighAlert")}</span>
                {highPriorityCount > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    activeFilter === "HIGH" ? "bg-white/20 text-white" : "bg-rose-100 text-rose-700"
                  }`}>
                    {highPriorityCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* List of Notification Cards */}
          {isLoading ? (
            <div className="bg-white rounded-2xl p-12 border border-slate-100 shadow-sm flex items-center justify-center">
              <LoadingSpinner fullScreen={false} />
            </div>
          ) : filteredNotifications.length > 0 ? (
            filteredNotifications.map((notif, index) => {
              const typeMeta = getTypeMeta(notif.type);
              const TypeIcon = typeMeta.icon;
              const notifTitle = notif.translations?.[0]?.title || notif.title;
              const notifMessage = notif.translations?.[0]?.message || notif.message;
              const isUnread = !notif.isRead;

              return (
                <div
                  key={notif.id || index}
                  className={`group relative flex flex-col p-4.5 rounded-2xl transition-all duration-200 border ${
                    isUnread
                      ? "bg-linear-to-r from-sky-50/40 via-white to-white border-primary/30 shadow-sm"
                      : "bg-white border-slate-100/90 hover:border-slate-200/90 shadow-xs hover:shadow-md"
                  }`}
                >
                  {/* Left Unread Bar Indicator */}
                  {isUnread && (
                    <div className="absolute start-0 top-3 bottom-3 w-1.5 bg-primary rounded-e-full" />
                  )}

                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      {/* Icon */}
                      <div className={`p-2.5 rounded-2xl shrink-0 mt-0.5 ${typeMeta.iconBg}`}>
                        <TypeIcon className="w-5 h-5" />
                      </div>

                      {/* Title & Metadata */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-sm font-bold text-slate-900 tracking-tight truncate">
                            {notifTitle}
                          </h2>
                          {isUnread && (
                            <span className="w-2 h-2 rounded-full bg-primary ring-4 ring-primary/10 shrink-0" />
                          )}
                        </div>

                        {/* Badges Row */}
                        <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                          {/* Type Badge */}
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${typeMeta.badgeClass}`}>
                            {typeMeta.label}
                          </span>

                          {/* Priority Badge */}
                          {getPriorityBadge(notif.priority)}

                          {/* Audience Badge */}
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600">
                            {getAudienceIcon(notif.receiverType)}
                            <span className="uppercase">{notif.receiverType || "USER"}</span>
                          </span>

                          {/* Date */}
                          <span className="text-[11px] text-slate-400 font-medium ms-1">
                            {formatDateTime(notif.updatedAt || notif.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions Menu */}
                    <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                      {isUnread && (
                        <button
                          type="button"
                          onClick={() => notif.id && markAsRead(notif.id)}
                          title={t("notifications.markAllRead")}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => notif.id && deleteNotification(notif.id)}
                        title={t("common.delete")}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Notification Message Body */}
                  {notifMessage && (
                    <p className="text-xs text-slate-600 mt-2.5 ms-11 leading-relaxed">
                      {notifMessage}
                    </p>
                  )}

                  {/* Deep Link Attachment */}
                  {notif.link && (
                    <div className="mt-2.5 ms-11">
                      <a
                        href={notif.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/5 hover:bg-primary/10 border border-primary/10 px-2.5 py-1 rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{notif.link}</span>
                      </a>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                <BellOff className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">{t("notifications.noNotificationsFound")}</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  {activeFilter === "ALL"
                    ? t("notifications.noNotificationsPrompt")
                    : t("notifications.noMatchingFilter", { filter: activeFilter.toLowerCase() })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="mt-2 px-4 py-2 bg-primary hover:bg-[#0f293e] text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t("notifications.createNotification")}</span>
              </button>
            </div>
          )}

          {/* Pagination Controls */}
          <Pagination
            page={currentPage}
            setPage={setCurrentPage}
            pagination={pagination}
            itemName={t("notifications.title")}
          />
        </div>

        {/* Right Column: Metrics & Templates Sidebar */}
        <div className="w-full lg:flex-1 sticky top-6">
          <NotifCard
            totalCount={totalCount}
            unreadCount={unreadCount}
            highPriorityCount={highPriorityCount}
            onOpenCreate={() => setIsModalOpen(true)}
          />
        </div>
      </div>

      {/* Modals */}
      <SendNotification isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <SchedualeModal isOpen={isSchdualeOpen} onClose={() => setIsSchdualeOpen(false)} />
    </div>
  );
}

export default NotificationsPage;