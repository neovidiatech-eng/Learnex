import { Search, EyeIcon } from "lucide-react";
import TransicationStats from "./components/TransicationStats";
import { Table } from "../../../../components/ui/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { Select, DatePicker } from 'antd';
import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import ViewTransicationModal from "../../../../components/models/ViewTransicationModal";
import { useGetTransaction, useGetTransactionById } from "../../hooks/useTransaction";
import type { Status, Transactions } from "../../../../types/transaction";

const columnHelper = createColumnHelper<Transactions>();

export default function Transaction() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl" || i18n.language?.startsWith("ar");
  const currentLocale = i18n.language?.startsWith("ar") ? "ar" : "en";

  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [status, setStatus] = useState<Status | "all">("all");
  const [paymentMethod, setPaymentMethod] = useState<string>("all");

  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedRow, setSelectedRow] = useState<Transactions | null>(null);

  const { data: transactionResponse, isLoading: isTransactionsLoading } = useGetTransaction({
    page,
    limit,
    search: search.trim() || undefined,
    status: status !== "all" ? status : undefined,
    paymentMethod: paymentMethod !== "all" ? paymentMethod : undefined,
    locale: currentLocale,
  });

  const { data: transactionDetails } = useGetTransactionById(selectedId);

  const handleViewTransaction = (transaction: Transactions) => {
    setSelectedRow(transaction);
    if (transaction.id) {
      setSelectedId(transaction.id);
    }
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedId(null);
    setSelectedRow(null);
  };

  const tableData: Transactions[] = useMemo(() => {
    const list = transactionResponse?.data?.transactions;
    if (Array.isArray(list)) {
      return list;
    }
    return [];
  }, [transactionResponse?.data?.transactions]);

  const pagination = transactionResponse?.data?.pagination;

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

  const columns: any = useMemo(() => [
    columnHelper.accessor("transactionNumber", {
      header: t("transactions.colTxnId", "#Transaction "),
      cell: (info) => {
        const row = info.row.original;
        const txnNum = info.getValue() || (row.id ? `#${row.id.slice(0, 8)}` : "—");
        return (
          <div className="flex flex-col">
            <span className="text-primary font-mono font-semibold text-[13px]">
              {txnNum}
            </span>
            {row.refrenceCode && (
              <span className="text-[11px] font-mono text-gray-400">
                {row.refrenceCode}
              </span>
            )}
          </div>
        );
      },
    }),
    columnHelper.accessor((row) => row.student?.name, {
      id: "student",
      header: t("transactions.colStudent", "Student"),
      cell: (info) => {
        const student = info.row.original.student;
        const studentName = info.getValue() || student?.name || "—";
        return (
          <div className="flex items-center gap-2.5">
            {student?.profilePhoto ? (
              <img
                src={student.profilePhoto}
                alt={studentName}
                className="w-7 h-7 rounded-full object-cover border border-gray-200 shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center font-bold text-xs shrink-0">
                {studentName.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span className="text-[13px] font-medium text-gray-800 truncate max-w-44" title={studentName}>
                {studentName}
              </span>
              {student?.email && (
                <span className="text-[11px] text-gray-400 truncate max-w-44" title={student.email}>
                  {student.email}
                </span>
              )}
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor((row) => row.course?.title || row.reason?.courseTitle, {
      id: "course",
      header: t("transactions.colCourse", "Course"),
      cell: (info) => {
        const title = info.getValue() || "—";
        return (
          <span className="text-[13px] text-gray-700 font-medium truncate max-w-56 block" title={title}>
            {title}
          </span>
        );
      },
    }),
    columnHelper.accessor((row) => row.reason?.itemType, {
      id: "type",
      header: t("transactions.colType", "Type"),
      cell: (info) => {
        const itemType = info.getValue() || "COURSE";
        const isTeacher = itemType === "TEACHER_COURSE";
        return (
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
            isTeacher ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"
          }`}>
            {isTeacher ? t("transactions.teacherCourse", "Teacher Course") : t("transactions.course", "Course")}
          </span>
        );
      },
    }),
    columnHelper.accessor("amount", {
      header: t("transactions.colAmount", "Amount"),
      cell: (info) => {
        const row = info.row.original;
        const val = info.getValue();
        const formatted = typeof val === "number" ? val.toFixed(2) : String(val ?? "0.00");
        const currency = row.currency || "EGP";
        return (
          <div className="flex flex-col">
            <span className="text-[13px] font-bold text-gray-900">
              {formatted} <span className="text-[10px] font-medium text-gray-400">{currency}</span>
            </span>
            {row.reason?.teacherEarnings !== undefined && (
              <span className="text-[10px] text-gray-400 font-medium">
                {t("transactions.teacherEarnings", "Teacher")}: {row.reason.teacherEarnings}
              </span>
            )}
          </div>
        );
      },
    }),
    columnHelper.accessor((row) => row.paymentMethod || row.reason?.provider, {
      id: "method",
      header: t("transactions.colMethod", "Payment Method"),
      cell: (info) => {
        const method = info.getValue() || "VISA";
        return (
          <span className="text-[12px] font-medium text-gray-600 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-lg">
            {method}
          </span>
        );
      },
    }),
    columnHelper.accessor("date", {
      header: t("transactions.colDate", "Date"),
      cell: (info) => {
        const row = info.row.original;
        const rawDate = info.getValue() || row.createdAt;
        const formatted = rawDate
          ? new Date(rawDate).toLocaleDateString(isRtl ? "ar-EG" : "en-US", {
              year: "numeric",
              month: "numeric",
              day: "numeric",
            })
          : "—";
        return <span className="text-[12px] text-gray-500">{formatted}</span>;
      },
    }),
    columnHelper.accessor("status", {
      header: t("transactions.colStatus", "Status"),
      cell: (info) => {
        const row = info.row.original;
        const val = String(info.getValue() || "").toUpperCase();
        const isCompleted = val === "COMPLETED" || val === "PAID";
        const isPending = val === "PENDING";
        const isRefunded = val === "REFUNDED";

        const badgeStyle = isCompleted
          ? "text-emerald-700 bg-emerald-50 border-emerald-100"
          : isPending
          ? "text-amber-700 bg-amber-50 border-amber-100"
          : isRefunded
          ? "text-blue-700 bg-blue-50 border-blue-100"
          : "text-rose-700 bg-rose-50 border-rose-100";

        return (
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${badgeStyle}`}>
            {row.statusLabel || info.getValue() || t("transactions.completed", "Completed")}
          </span>
        );
      },
    }),
    columnHelper.display({
      id: 'actions',
      header: t("transactions.colActions", "Actions"),
      cell: (info) => (
        <div className="flex items-center gap-3 text-gray-400">
          <button
            className="hover:text-[#163f5f] transition-colors cursor-pointer p-1 rounded-lg hover:bg-gray-100"
            aria-label="View"
            onClick={() => handleViewTransaction(info.row.original)}
          >
            <EyeIcon className='w-4 h-4' />
          </button>
        </div>
      ),
    }),
  ], [isRtl, t]);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-[24px] font-bold text-gray-900">{t("transactions.title")}</h3>
          <span className="text-gray-400 text-[13px] font-medium mt-1 block">{t("transactions.subtitle")}</span>
        </div>
      </div>

      {/* KPI Stats */}
      <TransicationStats />

      {/* Filters and Search */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("transactions.searchPlaceholder")}
              className="w-full bg-white border border-gray-200 rounded-xl ps-9 pe-4 py-2.5 text-[13px] text-gray-700 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
          <Select
            value={paymentMethod}
            onChange={(val) => {
              setPaymentMethod(val);
              setPage(1);
            }}
            className="w-full md:w-37.5 h-10.5"
            options={[
              { value: 'all', label: t("transactions.allTypes", "All Types") },
              { value: 'VISA', label: "Visa" },
              { value: 'WALLET', label: "Wallet" },
            ]}
          />
          <Select
            value={status}
            onChange={(val) => {
              setStatus(val);
              setPage(1);
            }}
            className="w-full md:w-37.5 h-10.5"
            options={[
              { value: 'all', label: t("transactions.allStatuses", "All Statuses") },
              { value: 'COMPLETED', label: t("transactions.completed", "Completed") },
              { value: 'PENDING', label: t("transactions.pending", "Pending") },
              { value: 'FAILED', label: t("transactions.failed", "Failed") },
              { value: 'REFUNDED', label: t("transactions.refunded", "Refunded") },
            ]}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex flex-col gap-1.5 ">
            <label className="text-[12px] font-medium text-gray-400 ms-1">{t("transactions.fromDate")}</label>
            <DatePicker
              className="w-full h-10.5 rounded-2xl"
              placeholder={t("transactions.selectStartDate")}
            />
          </div>
          <div className="flex-1 flex flex-col gap-1.5 ">
            <label className="text-[12px] font-medium text-gray-400 ms-1">{t("transactions.toDate")}</label>
            <DatePicker
              className="w-full h-10.5 rounded-2xl"
              placeholder={t("transactions.selectEndDate")}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm mt-2">
        {isTransactionsLoading ? (
          <div className="py-12 text-center text-sm text-gray-400">{t("common.loading", "Loading...")}</div>
        ) : (
          <Table
            data={tableData}
            columns={columns}
            pagination={true}
            manualPagination={true}
            currentPage={page}
            pageSize={limit}
            totalItems={pagination?.totalItems}
            pageCount={pagination?.totalPages}
            onPageChange={(newPage) => setPage(newPage)}
            className="border-none shadow-none rounded-none"
          />
        )}
      </div>

      <ViewTransicationModal
        isOpen={isOpen}
        onClose={handleCloseModal}
        transaction={modalTransaction}
      />
    </div>
  );
}
