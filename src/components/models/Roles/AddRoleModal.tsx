import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RolesSchema, type RolesFormValues } from "../../../lib/schema/RolesSchema";
import { X, ChartNoAxesGantt, AlignLeft, Palette, ShieldAlert, Check, Search } from "lucide-react";
import type { Permission, Role } from "../../../types/role";
import { usePermissions } from "../../../features/admin/hooks/useRoles";

interface AddRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  roleToEdit?: Role | null;
  availablePermissions?: Permission[];
  onSubmitSuccess?: (data: RolesFormValues) => void;
  isLoading?: boolean;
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

export default function AddRoleModal({
  isOpen,
  onClose,
  roleToEdit,
  availablePermissions: propsPermissions,
  onSubmitSuccess,
  isLoading = false
}: AddRoleModalProps) {
  const [permissionSearch, setPermissionSearch] = useState("");

  // Fetch permissions if not passed from parent
  const { data: fetchedPermissionsData, isLoading: isFetchingPermissions } = usePermissions(1, 100);
  const permissionsList: Permission[] = useMemo(() => {
    if (propsPermissions && propsPermissions.length > 0) return propsPermissions;
    return fetchedPermissionsData?.data?.permissions?.items ?? [];
  }, [propsPermissions, fetchedPermissionsData]);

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
  const selectedPermissions = watch("permissions") || [];

  useEffect(() => {
    if (isOpen) {
      setPermissionSearch("");
      if (roleToEdit) {
        const roleName =
          roleToEdit.roleTranslations?.find((t) => t.locale === "en" || t.lang === "en")?.name ||
          roleToEdit.roleTranslations?.[0]?.name ||
          roleToEdit.slug ||
          "";

        const existingPerms =
          roleToEdit.rolePermissions
            ?.map((rp) => rp.permission?.id)
            .filter(Boolean) as string[] ?? [];

        reset({
          name: roleName,
          description: "",
          color: roleToEdit.color || COLORS[0],
          permissions: existingPerms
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

  const filteredPermissions = useMemo(() => {
    if (!permissionSearch.trim()) return permissionsList;
    const query = permissionSearch.toLowerCase().trim();
    return permissionsList.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.code.toLowerCase().includes(query) ||
        p.resource.toLowerCase().includes(query)
    );
  }, [permissionsList, permissionSearch]);

  const groupedPermissions = useMemo(() => {
    const groups: Record<string, Permission[]> = {};
    filteredPermissions.forEach((perm) => {
      const res = perm.resource || "general";
      if (!groups[res]) groups[res] = [];
      groups[res].push(perm);
    });
    return groups;
  }, [filteredPermissions]);

  const handleTogglePermission = (id: string) => {
    const current = selectedPermissions;
    if (current.includes(id)) {
      setValue("permissions", current.filter((p) => p !== id), { shouldValidate: true });
    } else {
      setValue("permissions", [...current, id], { shouldValidate: true });
    }
  };

  const handleSelectAllFiltered = () => {
    const idsToAdd = filteredPermissions.map((p) => p.id);
    const combined = Array.from(new Set([...selectedPermissions, ...idsToAdd]));
    setValue("permissions", combined, { shouldValidate: true });
  };

  const handleDeselectAllFiltered = () => {
    const idsToRemove = new Set(filteredPermissions.map((p) => p.id));
    setValue(
      "permissions",
      selectedPermissions.filter((id) => !idsToRemove.has(id)),
      { shouldValidate: true }
    );
  };

  const onSubmit = (data: RolesFormValues) => {
    if (onSubmitSuccess) {
      onSubmitSuccess(data);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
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
          <div className="flex-1 overflow-y-auto p-6 space-y-5 scrollbar-thin">
            {/* Role Name */}
            <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                <ChartNoAxesGantt className="w-3.5 h-3.5" />
                Role Name
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${
                  errors.name ? "border-red-500" : "border-slate-200"
                }`}
                placeholder="e.g. Content Manager"
                {...register("name")}
              />
              {errors.name && (
                <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>
              )}
            </div>

            {/* Description */}
            {/* <div className="w-full">
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                <AlignLeft className="w-3.5 h-3.5" />
                Description
              </label>
              <textarea
                className={`w-full max-h-24 min-h-12 rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${
                  errors.description ? "border-red-500" : "border-slate-200"
                }`}
                placeholder="What does this role do?"
                {...register("description")}
              />
              {errors.description && (
                <span className="text-xs text-red-500 mt-1 block">{errors.description.message}</span>
              )}
            </div> */}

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
                        isSelected ? "ring-2 ring-offset-2 ring-slate-400 scale-110" : "hover:scale-105"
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
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Permissions ({selectedPermissions.length} selected)
                  <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={handleSelectAllFiltered}
                    className="text-primary hover:underline font-semibold cursor-pointer"
                  >
                    Select All
                  </button>
                  <span className="text-slate-300">|</span>
                  <button
                    type="button"
                    onClick={handleDeselectAllFiltered}
                    className="text-slate-500 hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              {/* Search Permissions */}
              <div className="relative mb-2.5">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={permissionSearch}
                  onChange={(e) => setPermissionSearch(e.target.value)}
                  placeholder="Search permissions by name, code or resource..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-slate-50/50"
                />
              </div>

              {/* Permissions List */}
              <div className="border border-slate-200 rounded-xl max-h-60 overflow-y-auto p-3 bg-slate-50/40">
                {isFetchingPermissions && permissionsList.length === 0 ? (
                  <div className="text-center py-6 text-xs text-slate-400">Loading permissions...</div>
                ) : filteredPermissions.length === 0 ? (
                  <div className="text-center py-6 text-xs text-slate-400">
                    No permissions match your search.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {Object.entries(groupedPermissions).map(([resource, perms]) => (
                      <div key={resource} className="space-y-1.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 border-b border-slate-200/60 pb-1">
                          {resource}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {perms.map((perm) => {
                            const isChecked = selectedPermissions.includes(perm.id);
                            return (
                              <label
                                key={perm.id}
                                onClick={() => handleTogglePermission(perm.id)}
                                className={`flex items-start gap-2.5 p-2 rounded-lg border cursor-pointer select-none transition-all ${
                                  isChecked
                                    ? "bg-white border-primary/40 shadow-xs"
                                    : "bg-white/70 border-slate-200/80 hover:bg-slate-100/60"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => {}}
                                  className="mt-0.5 rounded border-slate-300 text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                                />
                                <div className="flex flex-col min-w-0">
                                  <span className="text-[12px] font-semibold text-slate-800 leading-tight truncate">
                                    {perm.name}
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-mono truncate">
                                    {perm.code}
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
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
              disabled={isLoading}
              className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-50 flex items-center gap-2"
            >
              {isLoading && (
                <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              {roleToEdit ? "Save Changes" : "Create Role"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
