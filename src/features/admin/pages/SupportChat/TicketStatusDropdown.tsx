import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Loader2 } from "lucide-react";
import { message } from "antd";
import { useTranslation } from "react-i18next";
import { useChangeTicketStatus } from "../../hooks/useTickets";
import type { TicketStatus } from "../../../../types/tickets";

interface TicketStatusDropdownProps {
  ticketId: string;
  currentStatus: TicketStatus;
  disabled?: boolean;
}

const STATUS_STYLE: Record<
  TicketStatus,
  { bg: string; text: string; border: string; dot: string }
> = {
  OPEN: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-500",
  },
  IN_PROGRESS: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    dot: "bg-amber-500",
  },
  RESOLVED: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
  },
  CLOSED: {
    bg: "bg-gray-100",
    text: "text-gray-600",
    border: "border-gray-200",
    dot: "bg-gray-400",
  },
};

export default function TicketStatusDropdown({
  ticketId,
  currentStatus,
  disabled = false,
}: TicketStatusDropdownProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const getStatusLabel = (status: TicketStatus) => {
    switch (status) {
      case "OPEN":
        return t("support.statuses.open");
      case "IN_PROGRESS":
        return t("support.statuses.inProgress");
      case "RESOLVED":
        return t("support.statuses.resolved");
      case "CLOSED":
        return t("support.statuses.closed");
      default:
        return status;
    }
  };

  const options: { value: TicketStatus; label: string; dot: string }[] = [
    { value: "OPEN", label: t("support.statuses.open"), dot: "bg-blue-500" },
    { value: "IN_PROGRESS", label: t("support.statuses.inProgress"), dot: "bg-amber-500" },
    { value: "RESOLVED", label: t("support.statuses.resolved"), dot: "bg-emerald-500" },
  ];

  const { mutate: changeStatus, isPending } = useChangeTicketStatus();

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const currentConfig = STATUS_STYLE[currentStatus] || STATUS_STYLE.OPEN;
  const currentLabel = getStatusLabel(currentStatus);

  const handleSelectStatus = (newStatus: TicketStatus) => {
    if (newStatus === currentStatus) {
      setIsOpen(false);
      return;
    }

    changeStatus(
      { ticketId, status: newStatus },
      {
        onSuccess: () => {
          message.success(t("support.statusChangedTo", { status: getStatusLabel(newStatus) }));
          setIsOpen(false);
        },
        onError: () => {
          message.error(t("support.statusUpdateFailed"));
        },
      }
    );
  };

  // If disabled or closed, render static badge (no change status button)
  if (disabled || currentStatus === "CLOSED") {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${currentConfig.bg} ${currentConfig.text} ${currentConfig.border} select-none cursor-default`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${currentConfig.dot}`} />
        <span>{currentLabel}</span>
      </div>
    );
  }

  return (
    <div className="relative inline-block text-start" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => !isPending && setIsOpen((prev) => !prev)}
        disabled={isPending}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer shadow-2xs hover:shadow-xs ${currentConfig.bg} ${currentConfig.text} ${currentConfig.border}`}
        title={t("support.changeStatus")}
      >
        {isPending ? (
          <Loader2 className="w-3 h-3 animate-spin" />
        ) : (
          <span className={`w-1.5 h-1.5 rounded-full ${currentConfig.dot}`} />
        )}
        <span>{currentLabel}</span>
        <ChevronDown className="w-3 h-3 opacity-60 ms-0.5" />
      </button>

      {isOpen && (
        <div className="absolute end-0 mt-1.5 w-40 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            {t("support.changeStatus")}
          </div>
          {options.map((opt) => {
            const isSelected = opt.value === currentStatus;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectStatus(opt.value)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors cursor-pointer text-start ${
                  isSelected
                    ? "bg-[#163f5f]/5 text-[#163f5f] font-bold"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${opt.dot}`} />
                  <span>{opt.label}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#163f5f]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
