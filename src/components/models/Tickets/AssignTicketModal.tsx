import { useState, useEffect } from "react";
import { X, Search, UserPlus, Check, Loader2, Shield, Mail } from "lucide-react";
import { message } from "antd";
import { useTranslation } from "react-i18next";
import { useStaff } from "../../../features/admin/hooks/useStaff";
import { useAssignTickets } from "../../../features/admin/hooks/useTickets";
import type { Staff } from "../../../types/staff";

interface AssignTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticketId: string;
  ticketNumber?: number;
  currentStaffId?: string | null;
  currentStaffName?: string;
}

const getInitials = (name?: string | null, fallback = "?"): string => {
  if (!name) return fallback;
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export default function AssignTicketModal({
  isOpen,
  onClose,
  ticketId,
  ticketNumber,
  currentStaffId,
  currentStaffName,
}: AssignTicketModalProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedStaffId, setSelectedStaffId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch active staff list
  const { data: staffData, isLoading } = useStaff(
    "1",
    "100",
    debouncedSearch,
    "ACTIVE"
  );

  const staffList: Staff[] = staffData?.data?.staff || [];

  const { mutate: assignTicketMutation, isPending: isAssigning } = useAssignTickets();

  if (!isOpen) return null;

  const handleAssign = (staffMember: Staff) => {
    setSelectedStaffId(staffMember.id);
    assignTicketMutation(
      {
        ticketId,
        payload: { staffId: staffMember.id },
      },
      {
        onSuccess: () => {
          message.success(t('common.success', 'Operation completed successfully'));
          setSelectedStaffId(null);
          onClose();
        },
        onError: () => {
          message.error(t('common.error', 'Something went wrong'));
          setSelectedStaffId(null);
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
      <div className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-gray-100">

        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-gray-100 bg-[#f8fafc] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center font-bold">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-[#163f5f] text-base">{t('tickets.assignTitle', 'Assign Ticket')}</h3>
                {ticketNumber !== undefined && (
                  <span className="text-xs bg-[#163f5f]/10 text-[#163f5f] font-semibold px-2 py-0.5 rounded-md">
                    #{ticketNumber}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                {t('tickets.assignSubtitle', 'Select a staff member to handle this ticket')}
              </p>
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

        {/* Current Assigned Info Banner (if assigned) */}
        {currentStaffName && (
          <div className="px-5 py-2.5 bg-blue-50/60 border-b border-blue-100/60 flex items-center justify-between text-xs text-blue-900">
            <span className="flex items-center gap-1.5 text-blue-700">
              <Shield className="w-3.5 h-3.5" />
              <span>{t('tickets.currentlyAssignedTo', 'Currently assigned to:')}</span>
              <strong className="font-semibold text-blue-900">{currentStaffName}</strong>
            </span>
          </div>
        )}

        {/* Search Input */}
        <div className="p-4 border-b border-gray-100 bg-white shrink-0">
          <div className="relative">
            <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('tickets.searchStaffPlaceholder', 'Search staff by name or email...')}
              className="w-full bg-[#f8fafc] border border-gray-200 rounded-xl ps-10 pe-9 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f] transition-all"
              autoFocus
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5 cursor-pointer"
                title={t('common.reset', 'Reset')}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Staff List */}
        <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-2 scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
              <Loader2 className="w-7 h-7 animate-spin text-[#163f5f]" />
              <p className="text-xs font-medium">{t('tickets.loadingStaff', 'Loading staff members...')}</p>
            </div>
          ) : staffList.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 gap-2 text-center">
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="font-semibold text-gray-800 text-sm">{t('tickets.noStaffFound', 'No staff members found')}</h4>
              <p className="text-xs text-gray-400">
                {searchTerm ? t('tickets.noStaffDesc', 'Try searching with a different name or keyword') : t('tickets.noActiveStaff', 'No active staff available')}
              </p>
            </div>
          ) : (
            staffList.map((member) => {
              const isCurrent = currentStaffId === member.id;
              const isThisAssigning = isAssigning && selectedStaffId === member.id;
              const targetLang = isRtl ? 'ar' : 'en';
              const roleName = member.role?.roleTranslations?.find((rt) => rt.locale === targetLang || rt.lang === targetLang)?.name
                || member.role?.roleTranslations?.[0]?.name
                || member.role?.slug
                || "Staff";

              return (
                <div
                  key={member.id}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all ${isCurrent
                      ? "bg-blue-50/40 border-blue-200"
                      : "bg-white hover:bg-[#f8fafc] border-gray-100 hover:border-gray-200"
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1 me-3">
                    <div className="w-10 h-10 rounded-full bg-[#163f5f] text-white flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden shadow-xs">
                      {member.profilePhoto ? (
                        <img
                          src={member.profilePhoto}
                          alt={member.fullName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        getInitials(member.fullName, "S")
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-gray-800 text-sm truncate">{member.fullName}</p>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 uppercase tracking-wide shrink-0">
                          {roleName}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5 truncate">
                        <Mail className="w-3.5 h-3.5 shrink-0 text-gray-400" />
                        <span className="truncate">{member.email || "-"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Check className="w-3.5 h-3.5" />
                        <span>{t('tickets.assigned', 'Assigned')}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAssign(member)}
                        disabled={isAssigning}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#163f5f] text-white hover:bg-[#163f5f]/90 disabled:opacity-50 transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                      >
                        {isThisAssigning ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>{t('tickets.assigning', 'Assigning...')}</span>
                          </>
                        ) : (
                          <span>{t('tickets.assign', 'Assign')}</span>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-3.5 border-t border-gray-100 bg-[#f8fafc] flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-gray-100 text-gray-700 text-xs md:text-sm font-semibold rounded-xl border border-gray-200 transition-colors shadow-xs cursor-pointer"
          >
            {t('common.cancel', 'Cancel')}
          </button>
        </div>

      </div>
    </div>
  );
}
