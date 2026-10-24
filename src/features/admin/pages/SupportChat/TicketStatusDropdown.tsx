import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Loader2 } from "lucide-react";
import { message } from "antd";
import { useChangeTicketStatus } from "../../hooks/useTickets";
import type { TicketStatus } from "../../../../types/tickets";

interface TicketStatusDropdownProps {
  ticketId: string;
  currentStatus: TicketStatus;
  disabled?: boolean;
}

const STATUS_CONFIG: Record<
  TicketStatus,
  { label: string; bg: string; text: string; border: string; dot: string }
> = {
  OPEN: {
    label: "Open",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-500",
  },
  IN_PROGRESS: {
    label: "In Progress",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    dot: "bg-amber-500",
  },
  RESOLVED: {
    label: "Resolved",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
  },
  CLOSED: {
    label: "Closed",
    bg: "bg-gray-100",
    text: "text-gray-600",
    border: "border-gray-200",
    dot: "bg-gray-400",
  },
};

const OPTIONS: { value: TicketStatus; label: string; dot: string }[] = [
  { value: "OPEN", label: "Open", dot: "bg-blue-500" },
  { value: "IN_PROGRESS", label: "In Progress", dot: "bg-amber-500" },
  { value: "RESOLVED", label: "Resolved", dot: "bg-emerald-500" },
];

export default function TicketStatusDropdown({
  ticketId,
  currentStatus,
  disabled = false,
}: TicketStatusDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const currentConfig = STATUS_CONFIG[currentStatus] || STATUS_CONFIG.OPEN;

  const handleSelectStatus = (newStatus: TicketStatus) => {
    if (newStatus === currentStatus) {
      setIsOpen(false);
      return;
    }

    changeStatus(
      { ticketId, status: newStatus },
      {
        onSuccess: () => {
          message.success(`Status changed to ${STATUS_CONFIG[newStatus].label}`);
          setIsOpen(false);
        },
        onError: () => {
          message.error("Failed to update ticket status. Please try again.");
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
        <span>{currentConfig.label}</span>
      </div>
    );
  }

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => !isPending && setIsOpen((prev) => !prev)}
        disabled={isPending}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer shadow-2xs hover:shadow-xs ${currentConfig.bg} ${currentConfig.text} ${currentConfig.border}`}
        title="Change status"
      >
        {isPending ? (
          <Loader2 className="w-3 h-3 animate-spin" />
        ) : (
          <span className={`w-1.5 h-1.5 rounded-full ${currentConfig.dot}`} />
        )}
        <span>{currentConfig.label}</span>
        <ChevronDown className="w-3 h-3 opacity-60 ml-0.5" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-40 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            Change Status
          </div>
          {OPTIONS.map((opt) => {
            const isSelected = opt.value === currentStatus;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectStatus(opt.value)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors cursor-pointer text-left ${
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
