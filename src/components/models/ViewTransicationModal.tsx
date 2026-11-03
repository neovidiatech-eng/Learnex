import {
  X,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  CreditCard,
  User,
  BookOpen,
  Receipt,
  Percent,
  Coins,
  Hash,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Transactions } from "../../types/transaction";

interface ViewTransicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transactions | null;
  isLoading?: boolean;
}

export default function ViewTransicationModal({
  isOpen,
  onClose,
  transaction,
}: ViewTransicationModalProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl" || i18n.language?.startsWith("ar");

  if (!isOpen || !transaction) return null;

  const statusUpper = String(transaction.status || "").toUpperCase();
  const isCompleted = statusUpper === "COMPLETED" || statusUpper === "PAID";
  const isPending = statusUpper === "PENDING";
  const isFailed = statusUpper === "FAILED";
  const isRefunded = statusUpper === "REFUNDED";

  const statusBadgeStyle = isCompleted
    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
    : isPending
    ? "bg-amber-50 text-amber-700 border-amber-200"
    : isRefunded
    ? "bg-blue-50 text-blue-700 border-blue-200"
    : "bg-rose-50 text-rose-700 border-rose-200";

  const StatusIcon = isCompleted
    ? CheckCircle2
    : isPending
    ? Clock
    : isFailed
    ? XCircle
    : AlertCircle;

  const reason = transaction.reason;
  const student = transaction.student;
  const course = transaction.course;

  const formattedDate = transaction.date || transaction.createdAt
    ? new Date(transaction.date || transaction.createdAt).toLocaleDateString(
        isRtl ? "ar-EG" : "en-US",
        {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }
      )
    : "—";

  const formattedConfirmedAt = reason?.confirmedAt
    ? new Date(reason.confirmedAt).toLocaleDateString(
        isRtl ? "ar-EG" : "en-US",
        {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }
      )
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#163f5f]/10 flex items-center justify-center text-[#163f5f]">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#163f5f]">
                {t("transactions.modalTitle", "Transaction Details")}
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-mono font-medium text-gray-500">
                  {transaction.transactionNumber || transaction.id}
                </span>
                {transaction.refrenceCode && (
                  <span className="text-[11px] font-mono text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                    REF: {transaction.refrenceCode}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-xl hover:bg-red-50 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden p-5 sm:p-6 space-y-5">
          {/* Main Financial Card */}
          <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-2xl p-5 border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col items-center sm:items-start">
              <span className="text-xs font-medium text-gray-500 mb-1">
                {t("transactions.amount", "Amount")}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#163f5f]">
                  {typeof transaction.amount === "number"
                    ? transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                    : transaction.amount}
                </span>
                <span className="text-sm font-bold text-gray-600">
                  {transaction.currency || "EGP"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border shadow-xs ${statusBadgeStyle}`}
              >
                <StatusIcon className="w-3.5 h-3.5" />
                {transaction.statusLabel || transaction.status || "Completed"}
              </span>

              {(transaction.paymentMethod || reason?.provider) && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-gray-700 border border-gray-200 shadow-xs">
                  <CreditCard className="w-3.5 h-3.5 text-gray-400" />
                  {transaction.paymentMethod || reason?.provider}
                </span>
              )}

              {reason?.itemType && (
                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                  {reason.itemType === "TEACHER_COURSE"
                    ? t("transactions.teacherCourse", "Teacher Course")
                    : t("transactions.course", "Course")}
                </span>
              )}
            </div>
          </div>

          {/* Financial Breakdown (Reason info if present) */}
          {reason && (
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-500" />
                {t("transactions.financialBreakdown", "Financial Breakdown")}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100/80">
                  <span className="block text-[11px] text-gray-500 mb-0.5">
                    {t("transactions.totalAmount", "Total Amount")}
                  </span>
                  <span className="text-sm font-bold text-gray-900">
                    {reason.totalAmount ?? transaction.amount} {transaction.currency}
                  </span>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100/80">
                  <span className="block text-[11px] text-gray-500 mb-0.5">
                    {t("transactions.teacherEarnings", "Teacher Earnings")}
                  </span>
                  <span className="text-sm font-bold text-emerald-600">
                    {reason.teacherEarnings ?? 0} {transaction.currency}
                  </span>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100/80">
                  <span className="block text-[11px] text-gray-500 mb-0.5">
                    {t("transactions.platformCommission", "Platform Commission")}
                  </span>
                  <span className="text-sm font-bold text-blue-600">
                    {reason.platformCommission ?? 0} {transaction.currency}
                  </span>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100/80">
                  <span className="block text-[11px] text-gray-500 mb-0.5">
                    {t("transactions.commissionValue", "Commission Rate")}
                  </span>
                  <span className="text-sm font-bold text-amber-600 flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5 text-amber-500" />
                    {reason.commisiionValue ?? 0}
                    {reason.commissionType === "PERCENTAGE" ? "%" : ` ${transaction.currency}`}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Student & Course Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Student Info */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-4 h-4 text-blue-500" />
                {t("transactions.studentInfo", "Student Information")}
              </h3>
              <div className="flex items-center gap-3 pt-1">
                {student?.profilePhoto ? (
                  <img
                    src={student.profilePhoto}
                    alt={student.name || "Student"}
                    className="w-11 h-11 rounded-full object-cover border border-gray-200"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center font-bold text-sm shrink-0">
                    {(student?.name || "S").charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-gray-900 truncate">
                    {student?.name || "—"}
                  </span>
                  <span className="block text-xs text-gray-500 truncate">
                    {student?.email || "—"}
                  </span>
                </div>
              </div>
              {student?.id && (
                <div className="pt-2 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400">
                  <span>{t("transactions.studentId", "Student ID")}:</span>
                  <span className="font-mono text-gray-600 truncate max-w-[180px]">
                    {student.id}
                  </span>
                </div>
              )}
            </div>

            {/* Course Info */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-emerald-500" />
                {t("transactions.courseInfo", "Course Information")}
              </h3>
              <div className="pt-1">
                <span className="block text-sm font-bold text-gray-900 line-clamp-2">
                  {course?.title || reason?.courseTitle || "—"}
                </span>
                {(course?.id || reason?.courseId) && (
                  <div className="pt-2 mt-2 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400">
                    <span>{t("transactions.courseId", "Course ID")}:</span>
                    <span className="font-mono text-gray-600 truncate max-w-[180px]">
                      {course?.id || reason?.courseId}
                    </span>
                  </div>
                )}
                {reason?.teacherUserId && (
                  <div className="pt-1 flex items-center justify-between text-xs text-gray-400">
                    <span>{t("transactions.teacher", "Teacher ID")}:</span>
                    <span className="font-mono text-gray-600 truncate max-w-[180px]">
                      {reason.teacherUserId}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Meta Information / Timestamps */}
          <div className="bg-gray-50/70 rounded-2xl p-4 border border-gray-100 text-xs space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-gray-400">{t("transactions.colDate", "Date")}:</span>
                <span className="font-medium text-gray-800">{formattedDate}</span>
              </div>
              {formattedConfirmedAt && (
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-gray-400">{t("transactions.confirmedAt", "Confirmed")}:</span>
                  <span className="font-medium text-gray-800">{formattedConfirmedAt}</span>
                </div>
              )}
              {reason?.provider && (
                <div className="flex items-center gap-2">
                  <CreditCard className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-gray-400">{t("transactions.paymentProvider", "Provider")}:</span>
                  <span className="font-medium text-gray-800">{reason.provider}</span>
                </div>
              )}
              {reason?.action && (
                <div className="flex items-center gap-2">
                  <Hash className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-gray-400">{t("transactions.action", "Action")}:</span>
                  <span className="font-medium text-gray-800">{reason.action}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-gray-100 flex justify-end shrink-0 bg-gray-50/50">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#163f5f] hover:bg-[#0f293e] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-xs"
          >
            {t("transactions.close", "Close")}
          </button>
        </div>
      </div>
    </div>
  );
}
