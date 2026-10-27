import { useState } from "react";
import { X, Loader2, Calendar, User, Mail, Shield, AlertCircle, Clock, CheckCircle2, MessageSquare, Tag, CheckCheck, UserPlus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useGetTicketById } from "../../../features/admin/hooks/useTickets";
import type { Ticket, Priority } from "../../../types/tickets";
import AssignTicketModal from "./AssignTicketModal";
import CloseTicketModal from "./CloseTicketModal";
import TicketStatusDropdown from "../../../features/admin/pages/SupportChat/TicketStatusDropdown";

interface TicketDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticketId?: string | null;
}

const getInitials = (name?: string | null, fallback = "?"): string => {
  if (!name) return fallback;
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export default function TicketDetailsModal({
  isOpen,
  onClose,
  ticketId,
}: TicketDetailsModalProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [isCloseOpen, setIsCloseOpen] = useState(false);

  const { data: ticketResponse, isLoading, isError } = useGetTicketById(
    ticketId,
    isOpen && Boolean(ticketId)
  );

  if (!isOpen) return null;

  const ticket: Ticket | undefined = (ticketResponse as any)?.data ?? ticketResponse;

  const PRIORITY: Record<Priority, { label: string; bg: string; text: string; border: string }> = {
    LOW: { label: t('tickets.priorityLow', 'Low'), bg: "bg-slate-50", text: "text-slate-600", border: "border-slate-200" },
    NORMAL: { label: t('tickets.priorityNormal', 'Normal'), bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
    HIGH: { label: t('tickets.priorityHigh', 'High'), bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200" },
    URGENT: { label: t('tickets.priorityUrgent', 'Urgent'), bg: "bg-red-50", text: "text-red-600", border: "border-red-200" },
  };

  const formatDate = (dateStr?: string | null): string => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? "-" : d.toLocaleString(isRtl ? 'ar-EG' : 'en-US');
  };

  // Requester & Staff Data
  const user = ticket?.user;
  const staff = ticket?.staff;
  const targetLang = isRtl ? 'ar' : 'en';
  const requesterRole = user?.role?.roleTranslations?.find((rt) => rt.locale === targetLang || rt.lang === targetLang)?.name
    || user?.role?.roleTranslations?.[0]?.name
    || user?.role?.slug;

  const priorityStyle = ticket?.priority ? PRIORITY[ticket.priority] : null;

  const timelineItems = ticket ? [
    { label: t('tickets.createdAt', 'Created At'), icon: Clock, value: formatDate(ticket.createdAt) },
    { label: t('tickets.lastUpdated', 'Last Updated'), icon: Calendar, value: formatDate(ticket.updatedAt) },
    { label: t('tickets.lastMessageAt', 'Last Message At'), icon: MessageSquare, value: formatDate(ticket.lastMessageAt) },
    { label: t('tickets.resolvedAt', 'Resolved At'), icon: CheckCircle2, value: formatDate(ticket.resolvedAt), highlight: Boolean(ticket.resolvedAt) },
    { label: t('tickets.closedAt', 'Closed At'), icon: CheckCheck, value: formatDate(ticket.closedAt) },
  ] : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-gray-100">

        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-gray-100 bg-[#f8fafc] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-[#163f5f] text-base">{t('tickets.viewTitle', 'Ticket Details')}</h3>
                <span className="text-xs bg-[#163f5f]/10 text-[#163f5f] font-semibold px-2 py-0.5 rounded-md">
                  #{ticket?.ticketNumber ?? "-"}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-lg hover:bg-gray-200/60 cursor-pointer"
            title={t('common.close', 'Close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-4 scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin text-[#163f5f]" />
              <p className="text-sm font-medium">{t('tickets.loadingStaff', 'Loading ticket details...')}</p>
            </div>
          ) : isError || !ticket ? (
            <div className="flex flex-col items-center justify-center py-12 gap-2 text-center">
              <AlertCircle className="w-10 h-10 text-rose-500" />
              <h4 className="font-semibold text-gray-800">{t('tickets.failedLoad', 'Failed to load ticket')}</h4>
              <p className="text-xs text-gray-500">{t('tickets.failedLoadDesc', 'Could not fetch information for this ticket.')}</p>
            </div>
          ) : (
            <>
              {/* Subject */}
              <div className="bg-[#f8fafc] p-4 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium mb-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>{t('tickets.subject', 'Subject')}</span>
                </div>
                <h4 className="font-bold text-gray-900 text-sm md:text-base leading-snug">
                  {ticket.subject || "-"}
                </h4>
              </div>

              {/* Status & Priority Badges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{t('common.status', 'Status')}</span>
                  <div>
                    {ticket.status ? (
                      <TicketStatusDropdown ticketId={ticket.id} currentStatus={ticket.status} />
                    ) : (
                      <span className="text-xs font-semibold text-gray-600">-</span>
                    )}
                  </div>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{t('tickets.priority', 'Priority')}</span>
                  <div>
                    {priorityStyle ? (
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${priorityStyle.bg} ${priorityStyle.text} ${priorityStyle.border}`}>
                        {priorityStyle.label}
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-gray-600">{ticket.priority || "-"}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Requester User Info */}
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs">
                <div className="flex items-center justify-between text-xs text-gray-400 font-medium mb-3">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    {t('tickets.requesterInfo', 'Requester Information')}
                  </span>
                  {requesterRole && (
                    <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 font-medium text-[11px] uppercase">
                      {requesterRole}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#163f5f] text-white flex items-center justify-center font-bold text-sm overflow-hidden shrink-0 shadow-xs">
                    {user?.profilePhoto ? (
                      <img src={user.profilePhoto} alt={user?.fullName || "Requester"} className="w-full h-full object-cover" />
                    ) : (
                      getInitials(user?.fullName, "?")
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-gray-800 text-sm truncate">{user?.fullName || "Requester"}</p>
                    {user?.email && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5 truncate">
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{user.email}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Assigned Staff Info */}
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs">
                <div className="flex items-center justify-between text-xs text-gray-400 font-medium mb-3">
                  <span className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-[#163f5f]" />
                    <span>{t('tickets.assignedStaff', 'Assigned Staff')}</span>
                  </span>
                </div>
                {staff ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center font-bold text-xs overflow-hidden shrink-0">
                      {staff.profilePhoto ? (
                        <img src={staff.profilePhoto} alt={staff.fullName} className="w-full h-full object-cover" />
                      ) : (
                        getInitials(staff.fullName, "S")
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-gray-800 text-sm truncate">{staff.fullName}</p>
                      {staff.email && (
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5 truncate">
                          <Mail className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{staff.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between py-2 px-3 text-xs text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                      <span>{t('tickets.currentlyAssignedTo', 'Assigned To:')}</span>
                      <span className="font-semibold text-gray-600">{t('tickets.unassigned', 'Unassigned')}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsAssignOpen(true)}
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-[#163f5f] text-white hover:bg-[#163f5f]/90 transition-colors shadow-xs cursor-pointer flex items-center gap-1"
                    >
                      <UserPlus className="w-3 h-3" />
                      <span>{t('tickets.assign', 'Assign')}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Dates & Timeline */}
              <div className="bg-gray-50/70 p-4 rounded-xl border border-gray-100 space-y-2.5 text-xs divide-y divide-gray-200/50 [&>div+div]:pt-2.5">
                {timelineItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center justify-between text-gray-600">
                      <span className="flex items-center gap-1.5 text-gray-400">
                        <Icon className="w-3.5 h-3.5" />
                        {item.label}
                      </span>
                      <span className={`font-semibold ${item.highlight ? "text-emerald-600" : "text-gray-800"}`}>
                        {item.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-[#f8fafc] flex items-center justify-between shrink-0">
          <div>
            {ticket && ticket.status !== "CLOSED" && (
              <button
                type="button"
                onClick={() => setIsCloseOpen(true)}
                className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{t('tickets.closeTitle', 'Close Ticket')}</span>
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-gray-100 text-gray-700 text-xs md:text-sm font-semibold rounded-xl border border-gray-200 transition-colors shadow-xs cursor-pointer"
          >
            {t('common.close', 'Close')}
          </button>
        </div>

      </div>

      {ticket && (
        <>
          <AssignTicketModal
            isOpen={isAssignOpen}
            onClose={() => setIsAssignOpen(false)}
            ticketId={ticket.id}
            ticketNumber={ticket.ticketNumber}
            currentStaffId={staff?.id}
            currentStaffName={staff?.fullName}
          />
          <CloseTicketModal
            isOpen={isCloseOpen}
            onClose={() => setIsCloseOpen(false)}
            ticketId={ticket.id}
            ticketNumber={ticket.ticketNumber}
            ticketSubject={ticket.subject}
          />
        </>
      )}
    </div>
  );
}
