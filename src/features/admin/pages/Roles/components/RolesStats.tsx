import { Eye, Pencil, Shield, Trash } from "lucide-react";
import type { Role } from "../../../../../types/role";
import { useTranslation } from "react-i18next";

interface RolesStatsProps {
  roles: Role[];
  onView?: (role: Role) => void;
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
}

export default function RolesStats({ roles, onView, onEdit, onDelete }: RolesStatsProps) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {roles.map((role) => (
        <div key={role.id} className="rounded-2xl p-4 bg-white shadow-sm border border-slate-100 flex flex-col justify-between min-h-35">
          <div className="flex items-start justify-between gap-1">
            <div className="flex flex-col gap-2">
              <Shield
                className="size-8 rounded-full p-2"
                style={{
                  color: role.color || "#163f5f",
                  backgroundColor: `${role.color || "#163f5f"}15`
                }}
              />
              <h2 className="text-md font-semibold text-gray-800 mt-1">
                {role.roleTranslations?.find((t) => t.locale === "en" || t.lang === "en")?.name ||
                  role.roleTranslations?.[0]?.name ||
                  role.slug}
              </h2>
              <span className="text-[11px] text-gray-400 line-clamp-2">
                {role.rolePermissions?.length ? t("roles.permissionsAssigned", { count: role.rolePermissions.length }) : t("roles.noPermissions")}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              {onView && (
                <button
                  type="button"
                  onClick={() => onView(role)}
                  title={t("common.view", "View")}
                  className="p-1 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  <Eye className="size-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onEdit(role)}
                title={t("roles.editRole")}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Pencil className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(role)}
                title={t("roles.deleteRole")}
                className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <Trash className="size-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
