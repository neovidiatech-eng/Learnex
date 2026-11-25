
import { Check, X } from "lucide-react";

interface CourseActionsProps {
  onApprove: () => void;
  onReject: () => void;
  isLoading?: boolean;
}

const CourseActions = ({
  onApprove,
  onReject,
  isLoading = false,
}: CourseActionsProps) => {
  return (
    <div className="flex items-center gap-2 bg-white p-5 rounded-2xl">
        <span className="text-sm">Course Actions: </span>
      <button
        type="button"
        onClick={onApprove}
        disabled={isLoading}
        className="
          inline-flex items-center gap-1.5
          rounded-md px-3 py-1.5
          bg-emerald-50 text-emerald-700
          border border-emerald-200
          text-xs font-semibold
          transition-all duration-200
          hover:bg-emerald-100
          hover:border-emerald-300
          disabled:opacity-50
        "
      >
        <Check size={14} strokeWidth={2.5} />
        Approve
      </button>

      <button
        type="button"
        onClick={onReject}
        disabled={isLoading}
        className="
          inline-flex items-center gap-1.5
          rounded-md px-3 py-1.5
          bg-red-50 text-red-700
          border border-red-200
          text-xs font-semibold
          transition-all duration-200
          hover:bg-red-100
          hover:border-red-300
          disabled:opacity-50
        "
      >
        <X size={14} strokeWidth={2.5} />
        Reject
      </button>
    </div>
  );
};

export default CourseActions;
