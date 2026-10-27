import { useMemo } from "react";
import { DollarSign, RefreshCcw, Timer, TrendingUp, Receipt, RefreshCw, FileDown } from "lucide-react";
import StatCard from "../../../components/ui/Card";
import Chart from "../components/Chart";
import { Table } from "../../../components/ui/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { useExcel } from "../../../hooks/useExcel";
import { useTranslation } from "react-i18next";

interface FinanceChart {
  name: string;
  revenue: number;
}

interface Transactions {
  id: number;
  user: string;
  course: string;
  amount: string;
  date: string;
  method: string;
  status: string;
}

const financeChart: FinanceChart[] = [
  { name: "Jan", revenue: 300 },
  { name: "Feb", revenue: 600 },
  { name: "Mar", revenue: 500 },
  { name: "Apr", revenue: 700 },
  { name: "May", revenue: 600 },
  { name: "Jun", revenue: 500 },
  { name: "Jul", revenue: 600 },
  { name: "Aug", revenue: 550 },
  { name: "Sep", revenue: 470 },
  { name: "Oct", revenue: 400 },
  { name: "Nov", revenue: 200 },
  { name: "Dec", revenue: 400 },
];

const BreakDownData = [
  { title: "Complete Web Development 2024", value: "$87,861", progress: 85 },
  { title: "Python for Data Science", value: "$55,363", progress: 60 },
  { title: "Business Strategy Fundamentals", value: "$36,101", progress: 40 },
  { title: "UI/UX Design Masterclass", value: "$32,832", progress: 30 },
  { title: "Machine Learning with Python", value: "$62,489", progress: 70 },
];

const RecentTrans: Transactions[] = [
  { id: 1, user: "Muneeb", course: "Complete Web Development 2024", amount: "$233", date: "2022-01-01", method: "VISA", status: "Paid" },
  { id: 2, user: "Muneeb", course: "Complete Web Development 2024", amount: "$233", date: "2022-01-01", method: "Stripe", status: "Paid" },
  { id: 3, user: "Muneeb", course: "Complete Web Development 2024", amount: "$233", date: "2022-01-01", method: "Paypal", status: "Paid" },
  { id: 4, user: "Muneeb", course: "Complete Web Development 2024", amount: "$233", date: "2022-01-01", method: "VISA", status: "Pending" },
  { id: 5, user: "Muneeb", course: "Complete Web Development 2024", amount: "$233", date: "2022-01-01", method: "Stripe", status: "Failed" },
  { id: 6, user: "Muneeb", course: "Complete Web Development 2024", amount: "$233", date: "2022-01-01", method: "Paypal", status: "Refunded" },
];

const columnHelper = createColumnHelper<Transactions>();

export default function Finance() {
  const { t } = useTranslation();
  const { exportToExcel } = useExcel();

  const financeData = useMemo(() => [
    {
      label: t("finance.totalRevenue"),
      value: "$12,450",
      description: t("finance.comparedToLastMonth"),
      icon: <DollarSign size={16} />,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      trend: "+18.2%",
      trendType: "up",
    },
    {
      label: t("finance.thisMonth"),
      value: "$12,450",
      description: t("finance.comparedToLastMonth"),
      icon: <TrendingUp size={16} />,
      iconBg: "bg-[#ECEFF2]",
      iconColor: "text-[#163F5F]",
      trend: "+14.8%",
      trendType: "up",
    },
    {
      label: t("finance.pending"),
      value: "$12,450",
      description: t("finance.comparedToLastMonth"),
      icon: <Timer size={16} />,
      iconBg: "bg-[#FCF4EA]",
      iconColor: "text-[#D97706]",
      trend: "-2.1%",
      trendType: "down",
    },
    {
      label: t("finance.refunds"),
      value: "$12,450",
      description: t("finance.comparedToLastMonth"),
      icon: <RefreshCcw size={16} />,
      iconBg: "bg-[#FCF4EA]",
      iconColor: "text-[#DC2626]",
      trend: "+0.8%",
      trendType: "down",
    },
  ], [t]);

  const columns: any[] = useMemo(() => [
    columnHelper.accessor("id", {
      header: t("finance.colTxnId"),
      cell: (info) => (
        <span className="text-primary font-mono">TXN-{info.getValue()}</span>
      ),
    }),
    columnHelper.accessor("user", {
      header: t("finance.colStudent"),
      cell: (info) => <span className="text-[#4b5563]">{info.getValue()}</span>,
    }),
    columnHelper.accessor("course", {
      header: t("finance.colCourse"),
      cell: (info) => <span className="text-[#4b5563] truncate max-w-62.5 block">{info.getValue()}</span>,
    }),
    columnHelper.accessor("amount", {
      header: t("finance.colAmount"),
      cell: (info) => <span className="font-semibold text-primary">{info.getValue()}</span>,
    }),
    columnHelper.accessor("date", {
      header: t("finance.colDate"),
      cell: (info) => <span className="text-gray-400">{info.getValue()}</span>,
    }),
    columnHelper.accessor("method", {
      header: t("finance.colMethod"),
      cell: (info) => <span className="text-[#4b5563]">{info.getValue()}</span>,
    }),
    columnHelper.accessor("status", {
      header: t("finance.colStatus"),
      cell: (info) => {
        const val = info.getValue();
        const styles = val === "Paid" ? "bg-green-100 text-green-700" :
          val === "Pending" ? "bg-orange-100 text-orange-700" :
            "bg-red-100 text-red-700";
        const label = val === "Paid" ? t("finance.paid") :
          val === "Pending" ? t("common.pending") :
            val === "Refunded" ? t("finance.refunded") : t("finance.failed");
        return <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${styles}`}>{label}</span>;
      },
    }),
    columnHelper.display({
      id: "actions",
      header: t("finance.colActions"),
      cell: () => (
        <div className="flex items-center gap-3 text-[#b0c0d0]">
          <Receipt className="w-4 h-4 cursor-pointer hover:text-primary" />
          <RefreshCw className="w-4 h-4 cursor-pointer hover:text-primary" />
        </div>
      ),
    }),
  ], [t]);

  return (
    <div className="flex flex-col gap-4 p-4 md:p-6 max-w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="page-title">{t("finance.title")}</h1>
        <button
          type="button"
          onClick={() => exportToExcel(RecentTrans, "TransactionsList", "Transactions")}
          className="bg-[#2c3e50] h-7 px-4 rounded-lg text-white text-xs flex gap-2 items-center hover:cursor-pointer whitespace-nowrap self-start"
        >
          <FileDown className="w-4 h-4" />
          {t("finance.export")}
        </button>
      </div>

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

      <div className="flex flex-col lg:flex-row gap-4 w-full">
        <div className="flex flex-col gap-4 w-full lg:w-1/2">
          <Chart
            title={t("finance.revenueTrend")}
            data={financeChart}
            dataKey="revenue"
          />
        </div>
        <div className="flex flex-col gap-4 w-full lg:w-1/2 bg-white p-6 pt-10 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-primary font-bold text-xl">{t("finance.revenueBreakdown")}</h2>
          <div className="flex flex-col gap-4 mt-2">
            {BreakDownData.map((item, index) => (
              <div key={index} className="flex flex-row items-center justify-between gap-2">
                <div className="flex flex-row items-center gap-3 flex-1 min-w-0">
                  <div className="rounded-full h-2 w-2 bg-primary shrink-0"></div>
                  <h3 className="text-[#4b5563] font-medium text-[15px] truncate">{item.title}</h3>
                </div>

                <div className="w-20 h-1.5 bg-gray-100 rounded-full shrink-0">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${item.progress}%` }}></div>
                </div>

                <h3 className="text-primary font-bold text-[15px] w-20 text-end shrink-0">{item.value}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-lg shadow-lg w-full">
        <div className="flex justify-between p-5">
          <h2 className="text-primary font-bold text-xl">{t("finance.recentTransactions")}</h2>
        </div>
        <Table data={RecentTrans} columns={columns} pagination={true} />
      </div>
    </div>
  );
}