import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RolesSchema, type RolesFormValues } from "../../../lib/schema/RolesSchema";
import { X, ChartNoAxesGantt, AlignLeft, Palette, ShieldAlert, Check } from "lucide-react";

interface AddRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  roleToEdit?: {
    name: string;
    description?: string;
    color: string;
    permissions: string[];
  };
  onSubmitSuccess?: (data: RolesFormValues) => void;
}

const COLORS = [
  "#163f5f",
  "#0d9488",
  "#059669",
  "#d97706",
  "#dc2626",
  "#2563eb",
  "#7c3aed",
  "#db2777"
];

const PERMISSIONS = [
  "Manage Users",
  "Manage Courses",
  "View Reports",
  "Manage Finance",
  "System Settings",
  "Assign Roles",
  "Send Notifications",
  "Export Data",
  "Manage Teachers",
  "Manage Students"
];

export default function AddRoleModal({ isOpen, onClose, roleToEdit, onSubmitSuccess }: AddRoleModalProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }
  } = useForm<RolesFormValues>({
    resolver: zodResolver(RolesSchema),
    defaultValues: {
      name: "",
      description: "",
      color: COLORS[0],
      permissions: []
    }
  });

  const selectedColor = watch("color");

  useEffect(() => {
    if (isOpen) {
      if (roleToEdit) {
        reset({
          name: roleToEdit.name,
          description: roleToEdit.description || "",
          color: roleToEdit.color,
          permissions: roleToEdit.permissions
        });
      } else {
        reset({
          name: "",
          description: "",
          color: COLORS[0],
          permissions: []
        });
      }
    }
  }, [isOpen, roleToEdit, reset]);

  const onSubmit = (data: RolesFormValues) => {
    console.log("Role Data is valid:", data);
    if (onSubmitSuccess) {
      onSubmitSuccess(data);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Model Content */}
      <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[95vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="text-[16px] font-bold text-slate-900 font-sans">
              {roleToEdit ? "Edit Role" : "Create New Role"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-5 scrollbar-none">
            {/* Role Name */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                <ChartNoAxesGantt className="w-3.5 h-3.5" />
                Role Name
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${
                  errors.name ? 'border-red-500' : 'border-slate-200'
                }`}
                placeholder="e.g. Content Manager"
                {...register("name")}
              />
              {errors.name && (
                <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>
              )}
            </div>

            {/* Description */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                <AlignLeft className="w-3.5 h-3.5" />
                Description
              </label>
              <textarea
                className={`w-full max-h-24 min-h-12 rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] transition-all bg-white ${
                  errors.description ? 'border-red-500' : 'border-slate-200'
                }`}
                placeholder="What does this role do?"
                {...register("description")}
              ></textarea>
              {errors.description && (
                <span className="text-xs text-red-500 mt-1 block">{errors.description.message}</span>
              )}
            </div>

            {/* Role Color */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                <Palette className="w-3.5 h-3.5" />
                Role Color
              </label>
              <div className="flex flex-wrap gap-2.5">
                {COLORS.map((color) => {
                  const isSelected = selectedColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setValue("color", color)}
                      style={{ backgroundColor: color }}
                      className={`w-8 h-8 rounded-full cursor-pointer transition-all duration-200 flex items-center justify-center ${
                        isSelected ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'hover:scale-105'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 text-white" />}
                    </button>
                  );
                })}
              </div>
              {errors.color && (
                <span className="text-xs text-red-500 mt-1 block">{errors.color.message}</span>
              )}
            </div>

            {/* Permissions */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                <ShieldAlert className="w-3.5 h-3.5" />
                Permissions
              </label>
              <div className="border border-slate-200 rounded-xl max-h-48 overflow-y-auto p-4 bg-slate-50/50">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PERMISSIONS.map((perm) => (
                    <label
                      key={perm}
                      className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-100/80 cursor-pointer select-none transition-colors"
                    >
                      <input
                        type="checkbox"
                        value={perm}
                        {...register("permissions")}
                        className="rounded border-slate-300 text-[#163f5f] focus:ring-[#163f5f] w-4 h-4"
                      />
                      <span className="text-[13px] font-medium text-slate-700">{perm}</span>
                    </label>
                  ))}
                </div>
              </div>
              {errors.permissions && (
                <span className="text-xs text-red-500 mt-1 block">{errors.permissions.message}</span>
              )}
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-[13px] font-bold text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer"
            >
              {roleToEdit ? "Save Changes" : "Create Role"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
