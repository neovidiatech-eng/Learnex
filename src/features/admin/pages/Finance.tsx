import { useMemo, useState, useEffect } from "react";
import {
  DollarSign,
  RefreshCcw,
  Timer,
  TrendingUp,
  Receipt,
  FileDown,
} from "lucide-react";
import StatCard from "../../../components/ui/Card";
import Chart from "../components/Chart";
import { Table } from "../../../components/ui/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { useGetFinanceOverView } from "../hooks/useFinance";
import type { Card } from "../../../types/finance";
import { useExportExcel } from "../hooks/useFinance";
import type { Transactions } from "../../../types/transaction";
import { useGetTransactionById } from "../hooks/useTransaction";
import ViewTransicationModal from "../../../components/models/ViewTransicationModal";

const columnHelper = createColumnHelper<any>();

export default function Finance() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl" || i18n.language?.startsWith("ar");
  const currentLocale = i18n.language?.startsWith("ar") ? "ar" : "en";
  const { mutate: exportExcel, isPending: isExporting } = useExportExcel();
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedRow, setSelectedRow] = useState<Transactions | null>(null);

  const { data: finance } = useGetFinanceOverView(selectedYear, currentLocale);
  const payload = finance?.data;
  const { data: transactionDetails, isLoading: transactionLoading } = useGetTransactionById(selectedId);

  useEffect(() => {
    if (payload?.year && payload.year !== selectedYear) {
      setSelectedYear(payload.year);
    }
  }, [payload?.year, selectedYear]);

  const cards = payload?.cards;

  const formatCardValue = (val?: number | string) => {
    if (val === undefined || val === null) return "$0";
    const num = typeof val === "number" ? val : Number(val);
    return !isNaN(num) ? `$${num.toLocaleString()}` : String(val);
  };

  const getCardTrend = (card?: Card) => {
    if (!card) return undefined;
    if (card.trendText) return card.trendText;
    if (card.changePercent !== undefined) {
      const sign = card.changePercent > 0 ? "+" : "";
      return `${sign}${card.changePercent}%`;
    }
    return undefined;
  };

  const getTrendType = (card?: Card): "up" | "down" | "neutral" => {
    if (typeof card?.isPositive === "boolean") return card.isPositive ? "up" : "down";
    return (card?.changePercent ?? 0) < 0 ? "down" : "up";
  };

  const financeData = useMemo(() => [
    {
      label: cards?.totalRevenue?.title || t("finance.totalRevenue"),
      value: formatCardValue(cards?.totalRevenue?.value),
      description: cards?.totalRevenue?.subtitle || t("finance.comparedToLastMonth"),
      icon: <DollarSign size={16} />,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      trend: getCardTrend(cards?.totalRevenue),
      trendType: getTrendType(cards?.totalRevenue),
    },
    {
      label: cards?.thisMonth?.title || t("finance.thisMonth"),
      value: formatCardValue(cards?.thisMonth?.value),
      description: cards?.thisMonth?.subtitle || t("finance.comparedToLastMonth"),
      icon: <TrendingUp size={16} />,
      iconBg: "bg-[#ECEFF2]",
      iconColor: "text-[#163F5F]",
      trend: getCardTrend(cards?.thisMonth),
      trendType: getTrendType(cards?.thisMonth),
    },
    {
      label: cards?.pending?.title || t("finance.pending"),
      value: formatCardValue(cards?.pending?.value),
      description: cards?.pending?.subtitle || t("finance.comparedToLastMonth"),
      icon: <Timer size={16} />,
      iconBg: "bg-[#FCF4EA]",
      iconColor: "text-[#D97706]",
      trend: getCardTrend(cards?.pending),
      trendType: getTrendType(cards?.pending),
    },
    {
      label: cards?.refunds?.title || t("finance.refunds"),
      value: formatCardValue(cards?.refunds?.value),
      description: cards?.refunds?.subtitle || t("finance.comparedToLastMonth"),
      icon: <RefreshCcw size={16} />,
      iconBg: "bg-[#FCF4EA]",
      iconColor: "text-[#DC2626]",
      trend: getCardTrend(cards?.refunds),
      trendType: getTrendType(cards?.refunds),
    },
  ], [cards, t]);

  const breakdownList = useMemo(() => {
    const raw = payload?.revenueBreakdown;
    if (!Array.isArray(raw)) return [];
    return raw.map((item, idx) => ({
      id: item.id || String(idx),
      title: item.title || "—",
      value: typeof item.revenue === "number" ? `$${item.revenue.toLocaleString()}` : String(item.revenue ?? "$0"),
      progress: item.percentage ?? 0,
    }));
  }, [payload?.revenueBreakdown]);

  const chartData = useMemo(() => {
    const raw = payload?.revenueTrend;
    if (!Array.isArray(raw)) return [];
    return raw.map((item) => ({
      name: (isRtl ? item.monthName : item.month) || item.month || item.monthName || "",
      revenue: item.revenue ?? 0,
    }));
  }, [payload?.revenueTrend, isRtl]);

  const transactionsList = useMemo(() => {
    const raw = payload?.recentTransactions;
    if (!Array.isArray(raw)) return [];
    return raw;
  }, [payload?.recentTransactions]);

  const handleViewTransaction = (transaction: any) => {
    setSelectedRow(transaction as Transactions);
    if (transaction?.id) {
      setSelectedId(String(transaction.id));
    }
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedId(null);
    setSelectedRow(null);
  };

  const modalTransaction: Transactions | null = useMemo(() => {
    const raw = transactionDetails?.data as any;
    if (raw) {
      const item = raw.transaction || (Array.isArray(raw.transactions) ? raw.transactions[0] : raw);
      if (item && (item.id || item.transactionNumber)) {
        return item as Transactions;
      }
    }
    return selectedRow;
  }, [transactionDetails, selectedRow]);

  const columns: any[] = useMemo(() => [
    columnHelper.accessor((row: any) => row.transactionNumber || (row.id ? `TXN-${String(row.id).slice(0, 8)}` : "—"), {
      id: "id",
      header: t("finance.colTxnId"),
      cell: (info) => (
        <span className="text-primary font-mono">{info.getValue()}</span>
      ),
    }),
    columnHelper.accessor((row: any) => row.student?.name || "Student", {
      id: "user",
      header: t("finance.colStudent"),
      cell: (info) => <span className="text-[#4b5563]">{info.getValue()}</span>,
    }),
    columnHelper.accessor((row: any) => row.course?.title || "—", {
      id: "course",
      header: t("finance.colCourse"),
      cell: (info) => <span className="text-[#4b5563] truncate max-w-62.5 block">{info.getValue()}</span>,
    }),
    columnHelper.accessor("amount", {
      header: t("finance.colAmount"),
      cell: (info) => {
        const val = info.getValue();
        return (
          <span className="font-semibold text-primary">
            {typeof val === "number" ? `$${val.toLocaleString()}` : String(val ?? "$0")}
          </span>
        );
      },
    }),
    columnHelper.accessor("date", {
      header: t("finance.colDate"),
      cell: (info) => <span className="text-gray-400">{info.getValue() || "—"}</span>,
    }),
    columnHelper.accessor((row: any) => row.paymentMethod || "VISA", {
      id: "method",
      header: t("finance.colMethod"),
      cell: (info) => <span className="text-[#4b5563]">{info.getValue()}</span>,
    }),
    columnHelper.accessor("status", {
      header: t("finance.colStatus"),
      cell: (info) => {
        const row = info.row.original;
        const val = String(info.getValue() || "").toUpperCase();
        const isPaid = val === "PAID" || val === "COMPLETED";
        const isPending = val === "PENDING";
        const isRefunded = val === "REFUNDED";

        const styles = isPaid ? "bg-green-100 text-green-700" :
          isPending ? "bg-orange-100 text-orange-700" :
            isRefunded ? "bg-blue-100 text-blue-700" :
              "bg-red-100 text-red-700";

        const label = row.statusLabel || (
          isPaid ? t("finance.paid") :
            isPending ? t("common.pending") :
              isRefunded ? t("finance.refunded") : t("finance.failed")
        );
        return <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${styles}`}>{label}</span>;
      },
    }),
    columnHelper.display({
      id: "actions",
      header: t("finance.colActions"),
      cell: (info) => (
        <div className="flex items-center justify-center gap-1 text-[#b0c0d0]">
          <button
            type="button"
            onClick={() => handleViewTransaction(info.row.original)}
            className="hover:text-primary transition-colors cursor-pointer p-1"
            title={t("transactions.modalTitle", "Transaction Details")}
          >
            <Receipt className="w-4 h-4" />
          </button>
        </div>
      ),
    }),
  ], [t]);

  return (
    <div className="flex flex-col gap-4 p-4 md:p-6 max-w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="page-title">{t("finance.title", "Finance Dashboard")}</h1>
          <p className="text-gray-400 text-xs mt-1">
            {t("finance.subtitle", "Overview of total earnings, revenue, and teacher distributions")}
          </p>
        </div>
        <button
          type="button"
          disabled={isExporting}
          onClick={() => {
            exportExcel(undefined, {
              onSuccess: (blob: any) => {
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "Finance_Transactions.xlsx";
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(url);
              }
            });
          }}
          className="bg-[#163f5f] hover:bg-[#1a4d74] h-9 px-4 rounded-xl text-white text-xs font-semibold flex gap-2 items-center hover:cursor-pointer whitespace-nowrap self-start sm:self-auto shadow-sm"
        >
          <FileDown className="w-4 h-4" />
          <span>{isExporting ? t("common.exporting", "Exporting...") : t("finance.export", "Export")}</span>
        </button>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 w-full">
        {financeData.map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            iconBg={stat.iconBg}
            iconColor={stat.iconColor}
            trend={stat.trend}
            trendType={stat.trendType as "up" | "down" | "neutral"}
          />
        ))}
      </div>

      {/* Middle Row: Revenue Trend & Revenue Breakdown */}
      <div className="flex flex-col lg:flex-row gap-4 w-full">
        <div className="flex flex-col gap-4 w-full lg:w-1/2">
          <Chart
            title={t("finance.revenueTrend")}
            data={chartData}
            dataKey="revenue"
            selectedYear={selectedYear}
            onYearChange={(newYear) => setSelectedYear(newYear)}
          />
        </div>
        <div className="flex flex-col gap-4 w-full lg:w-1/2 bg-white p-6 pt-10 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-primary font-bold text-xl">{t("finance.revenueBreakdown")}</h2>
            <span className="text-xs text-gray-400 font-medium">
              {breakdownList.length} {t("courses.title", "Courses")}
            </span>
          </div>
          <div className="flex flex-col gap-4 mt-2">
            {breakdownList.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-400">
                {t("common.noData", "No data available")}
              </div>
            ) : (
              breakdownList.map((item, index) => (
                <div key={item.id || index} className="flex flex-row items-center justify-between gap-3">
                  <div className="flex flex-row items-center gap-3 flex-1 min-w-0">
                    <div className="rounded-full h-2 w-2 bg-primary shrink-0"></div>
                    <h3 className="text-[#4b5563] font-medium text-[15px] truncate" title={item.title}>
                      {item.title}
                    </h3>
                  </div>

                  <div className="w-20 sm:w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden shrink-0">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(Math.max(item.progress, 0), 100)}%` }}
                    ></div>
                  </div>

                  <h3 className="text-primary font-bold text-[15px] w-20 text-end shrink-0">
                    {item.value}
                  </h3>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-lg shadow-lg w-full">
        <div className="flex justify-between p-5">
          <h2 className="text-primary font-bold text-xl">{t("finance.recentTransactions")}</h2>
        </div>
        <Table data={transactionsList} columns={columns} pagination={true} />
      </div>

      {/* View Modal */}
      <ViewTransicationModal
        isOpen={isOpen}
        onClose={handleCloseModal}
        transaction={modalTransaction}
        isLoading={transactionLoading}
      />
    </div>
  );
}
