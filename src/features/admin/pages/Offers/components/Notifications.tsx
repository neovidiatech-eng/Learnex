import { createColumnHelper } from "@tanstack/react-table";
import { EyeIcon, Trash, Search } from "lucide-react";
import { Table } from "../../../../../components/ui/Table";
import OffersNotifCard, { type OffersNotifCardProps } from "./OffersNotifCard";
import { Bell, AlertTriangle, MessageSquare, Mail } from "lucide-react";
import ViewModal from "../../../../../components/models/Notifications/ViewModal";
import { useMemo, useState } from "react";
import DeleteModal from "../../../../../components/models/DeleteModal";
import { useTranslation } from "react-i18next";
import { useOffersNotifications, useDeleteNotification } from "../../../hooks/useNotifications";
import LoadingSpinner from "../../../../../components/ui/LoadingSpinner";
import { message } from "antd";

export type NotificationItem = {
  id?: string;
  title: string;
  desc: string;
  target: string;
  status?: string;
  priority?: string;
  createdAt?: string;
};

const columnHelper = createColumnHelper<NotificationItem>();

function Notifications() {
  const { t } = useTranslation();
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<NotificationItem | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [page, setPage] = useState("1");
  const [searchQuery, setSearchQuery] = useState("");
  const limit = "10";

  const { data: offersNotifications, isLoading } = useOffersNotifications(page, limit, "OFFER");
  const { mutate: deleteNotification, isPending: isDeleting } = useDeleteNotification();

  const notificationsList: NotificationItem[] = useMemo(() => {
    const rawNotifications = offersNotifications?.data?.notifications || [];
    return rawNotifications.map((notif: any) => ({
      id: notif.id || notif._id,
      title: notif.title || notif.translations?.[0]?.title || "",
      desc: notif.message || notif.translations?.[0]?.message || "",
      target: notif.receiverType || "All Users",
      status: notif.isRead ? "active" : "pending",
      priority: notif.priority,
      createdAt: notif.createdAt,
    }));
  }, [offersNotifications]);

  const filteredNotifications = useMemo(() => {
    if (!searchQuery.trim()) return notificationsList;
    const q = searchQuery.toLowerCase();
    return notificationsList.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q)
    );
  }, [notificationsList, searchQuery]);

  const pagination = offersNotifications?.data?.pagination;
  const totalCount = pagination?.totalItems ?? notificationsList.length;
  const totalPages = pagination?.totalPages ?? 1;
  const unreadCount =
    offersNotifications?.data?.unreadCount ??
    notificationsList.filter((n) => n.status === "pending").length;
  const highPriorityCount = notificationsList.filter((n) => n.priority === "HIGH").length;

  const notificationCardData: OffersNotifCardProps[] = [
    {
      title: t("offers.totalNotifications"),
      number: String(totalCount),
      icon: Bell,
      ishiddenArrow: true,
    },
    {
      title: t("offers.unread"),
      number: String(unreadCount),
      icon: Mail,
      upOrDown: true,
      numberOfUpDown: t("offers.todayCount", { count: unreadCount }),
    },
    {
      title: t("offers.systemAlerts"),
      number: String(highPriorityCount),
      icon: AlertTriangle,
      upOrDown: false,
      numberOfUpDown: t("offers.requiresAction"),
    },
    {
      title: t("offers.newMessages"),
      number: String(notificationsList.length),
      icon: MessageSquare,
      ishiddenArrow: true,
    },
  ];

  const handleDelete = () => {
    const notifId = selectedNotification?.id;
    if (!notifId) return;

    deleteNotification(notifId, {
      onSuccess: () => {
        message.success(t("common.success", "Deleted successfully"));
        setIsDeleteOpen(false);
        setSelectedNotification(null);
      },
      onError: (err: any) => {
        const msg =
          err?.response?.data?.message ||
          err?.message ||
          t("common.error", "Failed to delete notification");
        message.error(msg);
      },
    });
  };

  const columns: any = [
    columnHelper.accessor("title", {
      header: t("offers.colTitle"),
      cell: (info) => (
        <span className="text-[13px] font-bold text-[#1a1a2e]">{info.getValue()}</span>
      ),
    }),
    columnHelper.accessor("desc", {
      header: t("offers.colDesc"),
      cell: (info) => (
        <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
      ),
    }),
    columnHelper.accessor("target", {
      header: t("offers.colTarget"),
      cell: (info) => (
        <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: t("offers.colActions"),
      cell: (info) => (
        <div className="flex items-center gap-3 text-[#b0c0d0]">
          <button
            className="hover:text-primary transition-colors cursor-pointer"
            aria-label="View"
            title={t("common.view", "View")}
            onClick={() => {
              setSelectedNotification(info.row.original);
              setIsViewOpen(true);
            }}
          >
            <EyeIcon className="w-4 h-4" />
          </button>
          <button
            className="hover:text-red-500 transition-colors cursor-pointer disabled:opacity-50"
            aria-label="Delete"
            title={t("common.delete", "Delete")}
            disabled={isDeleting}
            onClick={() => {
              setSelectedNotification(info.row.original);
              setIsDeleteOpen(true);
            }}
          >
            <Trash className="w-4 h-4" />
          </button>
        </div>
      ),
    }),
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-5 w-full">
        {notificationCardData.map((card, index) => (
          <OffersNotifCard key={index} {...card} />
        ))}
      </div>

      {/* Table Container */}
      <div className="flex flex-col bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-4">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-primary/10">
          <div className="relative w-full sm:max-w-200">
            <Search className="w-4 h-4 text-[#8b9ab0] absolute inset-s-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("offers.searchNotifications")}
              className="w-full h-10 bg-[#f8fafc] border border-primary/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] ps-9 pe-4 focus:border-primary/30 focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Table / Loading */}
        {isLoading ? (
          <div className="py-12">
            <LoadingSpinner fullScreen={false} />
          </div>
        ) : (
          <Table
            data={filteredNotifications}
            columns={columns}
            pagination={true}
            pageSize={Number(limit)}
            manualPagination={true}
            pageCount={totalPages}
            currentPage={Number(page)}
            onPageChange={(newPage) => setPage(String(newPage))}
            totalItems={totalCount}
          />
        )}

        {/* View Modal */}
        <ViewModal
          isOpen={isViewOpen}
          onClose={() => {
            setIsViewOpen(false);
            setSelectedNotification(null);
          }}
          notification={selectedNotification}
        />

        {/* Delete Confirmation Modal */}
        <DeleteModal
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setSelectedNotification(null);
          }}
          name={selectedNotification?.title || ""}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default Notifications;
