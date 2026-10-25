import { X, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { message } from "antd";
import { useTranslation } from "react-i18next";
import { useCloseTicket } from "../../../features/admin/hooks/useTickets";

interface CloseTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticketId: string;
  ticketNumber?: number;
  ticketSubject?: string;
}

export default function CloseTicketModal({
  isOpen,
  onClose,
  ticketId,
  ticketNumber,
  ticketSubject,
}: CloseTicketModalProps) {
  const { t } = useTranslation();
  const { mutate: closeTicketMutation, isPending } = useCloseTicket();

  if (!isOpen) return null;

  const handleConfirmClose = () => {
    closeTicketMutation(
      { ticketId },
      {
        onSuccess: () => {
          message.success(t('common.success', 'Operation completed successfully'));
          onClose();
        },
        onError: () => {
          message.error(t('common.error', 'Something went wrong'));
        },
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-gray-100">

        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-gray-100 bg-[#f8fafc]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">{t('tickets.closeTitle', 'Close Ticket')}</h3>
              {ticketNumber !== undefined && (
                <span className="text-xs text-gray-500 font-medium">#{ticketNumber}</span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-200/60 transition-colors cursor-pointer"
            title={t('common.close', 'Close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 md:p-6 space-y-3">
          <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl border border-amber-200/60 text-amber-900 text-xs">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{t('tickets.confirmCloseTitle', 'Are you sure you want to close this ticket?')}</p>
              <p className="text-amber-800/90 mt-0.5">
                {t('tickets.confirmCloseDesc', 'Closing this ticket marks it as resolved and concluded.')}
              </p>
            </div>
          </div>

          {ticketSubject && (
            <div className="p-3 bg-[#f8fafc] rounded-xl border border-gray-100">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">{t('tickets.subject', 'Subject')}</span>
              <p className="text-xs font-semibold text-gray-800 mt-0.5 truncate">{ticketSubject}</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-gray-100 bg-[#f8fafc] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="px-4 py-2 bg-white hover:bg-gray-100 text-gray-700 text-xs md:text-sm font-semibold rounded-xl border border-gray-200 transition-colors shadow-xs cursor-pointer disabled:opacity-50"
          >
            {t('common.cancel', 'Cancel')}
          </button>
          <button
            type="button"
            onClick={handleConfirmClose}
            disabled={isPending}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs md:text-sm font-semibold rounded-xl transition-colors shadow-xs cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t('tickets.closing', 'Closing...')}</span>
              </>
            ) : (
              <span>{t('tickets.confirmAndClose', 'Confirm & Close')}</span>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
