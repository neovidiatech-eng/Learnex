import { X, Loader2, Calendar, User, Mail, Shield, AlertCircle, Clock, CheckCircle2, MessageSquare, Tag, CheckCheck } from "lucide-react";
import { useGetTicketById } from "../../features/admin/hooks/useTickets";
import type { Ticket, Priority, TicketStatus, TicketUser, TicketAssignedStaff } from "../../types/tickets";

interface TicketDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticketId?: string | null;
}

const STATUS: Record<TicketStatus, { label: string; bg: string; text: string; border: string }> = {
  OPEN: { label: "Open", bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
  IN_PROGRESS: { label: "In Progress", bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-200" },
  RESOLVED: { label: "Resolved", bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200" },
  CLOSED: { label: "Closed", bg: "bg-gray-100", text: "text-gray-600", border: "border-gray-200" },
};

const PRIORITY: Record<Priority, { label: string; bg: string; text: string; border: string }> = {
  LOW: { label: "Low", bg: "bg-slate-50", text: "text-slate-600", border: "border-slate-200" },
  NORMAL: { label: "Normal", bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
  HIGH: { label: "High", bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200" },
  URGENT: { label: "Urgent", bg: "bg-red-50", text: "text-red-600", border: "border-red-200" },
};

const formatDate = (dateStr?: string | null): string => {
  if (!dateStr) return "-";
  try {
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? "-" : d.toLocaleString();
  } catch {
    return "-";
  }
};

export default function TicketDetailsModal({
  isOpen,
  onClose,
  ticketId,
}: TicketDetailsModalProps) {
  const { data: ticketResponse, isLoading, isError } = useGetTicketById(
    ticketId,
    isOpen && Boolean(ticketId)
  );

  if (!isOpen) return null;

  const ticket: Ticket | undefined = (ticketResponse as any)?.data ?? ticketResponse;

  // Extract Requester safely
  const requesterUser: TicketUser | null =
    typeof ticket?.userId === "object" && ticket.userId !== null
      ? ticket.userId
      : ticket?.user || null;

  const requesterName = requesterUser?.fullName || (typeof ticket?.userId === "string" ? ticket.userId : "-");
  const requesterEmail = requesterUser?.email || "-";
  const requesterPhoto = requesterUser?.profilePhoto || null;
  const requesterRole =
    requesterUser?.role?.slug ||
    requesterUser?.role?.roleTranslation?.[0]?.name ||
    "-";

  // Extract Assigned Staff safely
  const assignedStaff: TicketAssignedStaff | null =
    typeof ticket?.assignedStaffId === "object" && ticket.assignedStaffId !== null
      ? (ticket.assignedStaffId as TicketAssignedStaff)
      : ticket?.assignedStaff && typeof ticket.assignedStaff === "object"
      ? ticket.assignedStaff
      : null;

  const assignedName = assignedStaff?.fullName || (typeof ticket?.assignedStaffId === "string" ? ticket.assignedStaffId : "-");
  const assignedEmail = assignedStaff?.email || "-";
  const assignedPhoto = assignedStaff?.profilePhoto || null;

  const statusStyle = ticket?.status ? STATUS[ticket.status] : null;
  const priorityStyle = ticket?.priority ? PRIORITY[ticket.priority] : null;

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
                <h3 className="font-bold text-[#163f5f] text-base">Ticket Details</h3>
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
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-4  scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin text-[#163f5f]" />
              <p className="text-sm font-medium">Loading ticket details...</p>
            </div>
          ) : isError || !ticket ? (
            <div className="flex flex-col items-center justify-center py-12 gap-2 text-center">
              <AlertCircle className="w-10 h-10 text-rose-500" />
              <h4 className="font-semibold text-gray-800">Failed to load ticket</h4>
              <p className="text-xs text-gray-500">Could not fetch information for this ticket.</p>
            </div>
          ) : (
            <>
              {/* Subject */}
              <div className="bg-[#f8fafc] p-4 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium mb-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Subject</span>
                </div>
                <h4 className="font-bold text-gray-900 text-sm md:text-base leading-snug">
                  {ticket.subject || "-"}
                </h4>
              </div>

              {/* Status & Priority Badges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</span>
                  <div>
                    {statusStyle ? (
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
                        {statusStyle.label}
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-gray-600">{ticket.status || "-"}</span>
                    )}
                  </div>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Priority</span>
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
                    Requester Information
                  </span>
                  {requesterRole !== "-" && (
                    <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 font-medium text-[11px] uppercase">
                      {requesterRole}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#163f5f] text-white flex items-center justify-center font-bold text-sm overflow-hidden shrink-0 shadow-xs">
                    {requesterPhoto ? (
                      <img src={requesterPhoto} alt={requesterName} className="w-full h-full object-cover" />
                    ) : (
                      requesterName !== "-" ? requesterName.slice(0, 2).toUpperCase() : "?"
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-gray-800 text-sm truncate">{requesterName}</p>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5 truncate">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{requesterEmail}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Assigned Staff Info */}
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium mb-3">
                  <Shield className="w-3.5 h-3.5 text-[#163f5f]" />
                  <span>Assigned Staff</span>
                </div>
                {assignedStaff || (typeof ticket.assignedStaffId === "string" && ticket.assignedStaffId) ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center font-bold text-xs overflow-hidden shrink-0">
                      {assignedPhoto ? (
                        <img src={assignedPhoto} alt={assignedName} className="w-full h-full object-cover" />
                      ) : (
                        assignedName !== "-" ? assignedName.slice(0, 2).toUpperCase() : "S"
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-gray-800 text-sm truncate">{assignedName}</p>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5 truncate">
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{assignedEmail}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between py-2 px-3 text-xs text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                      <span>Assigned To:</span>
                    </span>
                    <span className="font-semibold text-gray-600">-</span>
                  </div>
                )}
              </div>

              {/* Dates & Timeline */}
              <div className="bg-gray-50/70 p-4 rounded-xl border border-gray-100 space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-gray-600">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    Created At
                  </span>
                  <span className="font-semibold text-gray-800">
                    {formatDate(ticket.createdAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-gray-600 pt-1.5 border-t border-gray-200/50">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <Calendar className="w-3.5 h-3.5" />
                    Last Updated
                  </span>
                  <span className="font-semibold text-gray-800">
                    {formatDate(ticket.updatedAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-gray-600 pt-1.5 border-t border-gray-200/50">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <MessageSquare className="w-3.5 h-3.5" />
                    Last Message At
                  </span>
                  <span className="font-semibold text-gray-800">
                    {formatDate(ticket.lastMessageAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-gray-600 pt-1.5 border-t border-gray-200/50">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Resolved At
                  </span>
                  <span className={`font-semibold ${ticket.resolvedAt ? "text-emerald-600" : "text-gray-800"}`}>
                    {formatDate(ticket.resolvedAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-gray-600 pt-1.5 border-t border-gray-200/50">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <CheckCheck className="w-3.5 h-3.5" />
                    Closed At
                  </span>
                  <span className={`font-semibold ${ticket.closedAt ? "text-gray-700" : "text-gray-800"}`}>
                    {formatDate(ticket.closedAt)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-[#f8fafc] flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-gray-100 text-gray-700 text-xs md:text-sm font-semibold rounded-xl border border-gray-200 transition-colors shadow-xs cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
