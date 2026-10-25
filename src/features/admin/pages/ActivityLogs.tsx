import { useState, useMemo } from "react";
import RequestCard from "../components/RequestCard";
import { Activity, AlertCircle, Edit, EyeIcon, User } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import Pagination, { type PaginationData } from "../../../components/ui/Pagination";
import { createColumnHelper } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { useActivityLogs, useStatsLogs } from "../hooks/useLogs";
import type { ActivityLog } from "../../../types/logs";
import ViewModal from "../../../components/models/ActivityLogs/ViewModal";

const actionColors: Record<string, string> = {
  login: "bg-green-100 text-green-700",
  logout: "bg-slate-100 text-slate-700",
  delete: "bg-red-100 text-red-700",
  update: "bg-orange-100 text-orange-700",
  create: "bg-blue-100 text-blue-700",
  permission: "bg-purple-100 text-purple-700",
  export: "bg-teal-100 text-teal-700",
};

const formatDate = (dateString?: string) => {
  if (!dateString) return "-";
  try {
    const d = new Date(dateString);
    return d.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dateString;
  }
};

const columnHelper = createColumnHelper<ActivityLog>();

function ActivityLogs() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("All");
  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(10);

  const [selectedLog, setSelectedLog] = useState<ActivityLog | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const { data: logsResponse, isLoading: isLoadingLogs } = useActivityLogs(
    page,
    limit,
    activeTab === "All" ? undefined : activeTab
  );
  const { data: statsResponse } = useStatsLogs();

  const logs = logsResponse?.data?.logs ?? [];
  const stats = statsResponse?.data;
  const totalItems = logsResponse?.data?.total ?? logs.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));

  const paginationData: PaginationData = {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setPage(1);
  };

  const tabs = [
    { key: "All", label: t("common.all") },
    { key: "Login", label: t("activity.login") },
    { key: "Logout", label: t("activity.logout") },
  ];

  const cardDetails = [
    {
      title: t("activity.total"),
      number: stats ? String(stats.total) : "0",
      icon: Activity,
      upOrDown: true,
      numberOfUpDown: "",
      iconColorClass: "text-[#163f5f] bg-[#163f5f]/10",
    },
    {
      title: t("activity.login"),
      number: stats ? String(stats.login) : "0",
      icon: User,
      upOrDown: true,
      numberOfUpDown: "",
      iconColorClass: "text-green-600 bg-green-100",
    },
    {
      title: t("activity.logout"),
      number: stats ? String(stats.logout) : "0",
      icon: AlertCircle,
      upOrDown: true,
      numberOfUpDown: "",
      iconColorClass: "text-orange-600 bg-orange-100",
    },
    {
      title: t("activity.failed"),
      number: stats ? String(stats.failed) : "0",
      icon: Edit,
      upOrDown: false,
      numberOfUpDown: "",
      iconColorClass: "text-red-600 bg-red-100",
    },
  ];

  const columns: any[] = useMemo(() => [
    columnHelper.accessor("createdAt", {
      header: t("activity.colTimestamp"),
      cell: (info) => (
        <span className="text-xs text-gray-500 font-mono">
          {formatDate(info.getValue())}
        </span>
      ),
    }),
    columnHelper.accessor("userName", {
      header: t("activity.colUserName"),
      cell: (info) => (
        <span className="text-sm font-medium text-slate-800">
          {info.getValue()}
        </span>
      ),
    }),
    columnHelper.accessor("role", {
      header: t("activity.colRole"),
      cell: (info) => (
        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 uppercase">
          {info.getValue()}
        </span>
      ),
    }),
    columnHelper.accessor("action", {
      header: t("activity.colAction"),
      cell: (info) => {
        const val = info.getValue() as string;
        const lowerVal = (val || "").toLowerCase();
        const colorClass = actionColors[lowerVal] || "bg-gray-100 text-gray-700";

        return (
          <span
            className={`px-2.5 py-1 rounded-full text-[12px] font-semibold uppercase ${colorClass}`}
          >
            {val}
          </span>
        );
      },
    }),
    columnHelper.accessor("module", {
      header: t("activity.colModule"),
      cell: (info) => (
        <span className="text-xs font-medium text-slate-600">{info.getValue()}</span>
      ),
    }),
    columnHelper.accessor("ipAddress", {
      header: t("activity.colIpAddress"),
      cell: (info) => (
        <span className="text-xs text-gray-500 font-mono">{info.getValue()}</span>
      ),
    }),
    columnHelper.accessor("status", {
      header: t("activity.colStatus"),
      cell: (info) => {
        const val = (info.getValue() || "").toUpperCase();
        const isSuccess = val === "SUCCESS";
        return (
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
              isSuccess
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-rose-50 text-rose-700 border border-rose-200"
            }`}
          >
            {val}
          </span>
        );
      },
    }),
    columnHelper.display({
      id: "actions",
      header: t("activity.colActions"),
      cell: (info) => (
        <div className="flex justify-center">
          <button
            onClick={() => {
              setSelectedLog(info.row.original);
              setIsViewModalOpen(true);
            }}
            className="hover:text-primary hover:cursor-pointer transition-colors p-1"
            aria-label="View"
          >
            <EyeIcon className="w-4 h-4 text-slate-400 hover:text-primary" />
          </button>
        </div>
      ),
    }),
  ], [t]);

  return (
    <div className="p-4 md:p-1 w-full max-w-full animate-in fade-in duration-300">
      <div className="flex flex-col justify-between items-start mb-4">
        <h1 className="page-title">{t("activity.title")}</h1>
        <span className="text-sm text-gray-500">
          {t("activity.activitiesFound", { count: totalItems })}
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 w-full">
        {cardDetails.map((cardDetail, index) => (
          <RequestCard key={index} {...cardDetail} />
        ))}
      </div>

      <div>
        <div className="flex items-center gap-2 mt-4 overflow-x-auto scrollbar-hide pb-2 w-full">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`whitespace-nowrap text-xs font-semibold border rounded-full hover:cursor-pointer px-4 py-1.5 transition-all duration-200 ${
                activeTab === tab.key
                  ? "bg-active text-white border-active shadow-md shadow-active/10"
                  : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-active hover:border-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-2 bg-white rounded-xl">
          {isLoadingLogs ? (
            <div className="p-8 text-center text-sm text-slate-400">
              {t("activity.loadingLogs")}
            </div>
          ) : (
            <Table data={logs} columns={columns} pagination={false} />
          )}
        </div>

        {/* Pagination Controls */}
        {!isLoadingLogs && totalItems > 0 && (
          <Pagination
            pagination={paginationData}
            page={page}
            setPage={setPage}
            itemName={t("activity.activities")}
          />
        )}
      </div>

      {/* View Modal */}
      <ViewModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedLog(null);
        }}
        log={selectedLog}
      />
    </div>
  );
}

export default ActivityLogs;