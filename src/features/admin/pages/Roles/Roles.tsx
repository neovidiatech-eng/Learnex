import { Plus, X, Shield, Loader2 } from "lucide-react";
import RolesStats from "./components/RolesStats";
import PermissionMatrix from "./components/PermissionMatrix";
import { useState, useMemo } from "react";
import AddRoleModal from "../../../../components/models/Roles/AddRoleModal";
import { type RolesFormValues } from "../../../../lib/schema/RolesSchema";
import DeleteModal from "../../../../components/models/DeleteModal";
import { useCreateRole, useDeleteRole, usePermissions, useRoles, useRoleById, useUpdateRole } from "../../hooks/useRoles";
import type { Role } from "../../../../types/role";

import { useTranslation } from "react-i18next";

export default function Roles() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  const [selectedRole, setSelectedRole] = useState<Role | undefined>(undefined);
  const [viewRoleId, setViewRoleId] = useState<string | null>(null);
  const [addRoleModal, setAddRoleModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [page] = useState(1);
  const [limit] = useState(10);

  const { data: permissionsData, isLoading: isPermissionsLoading } = usePermissions(1, 100);
  const { data: rolesResponse, isLoading: isRolesLoading } = useRoles(page, limit);
  const { data: roleDetailsData, isLoading: isRoleDetailsLoading } = useRoleById(viewRoleId || undefined, Boolean(viewRoleId));

  const roleDetails: any = (roleDetailsData as any)?.data?.role ?? (roleDetailsData as any)?.data ?? roleDetailsData;
  const groupedPermissions = useMemo(() => {
    const perms: any[] = roleDetails?.rolePermissions || roleDetails?.permissions || [];
    const groups: Record<string, any[]> = {};
    perms.forEach((item: any) => {
      const perm = item.permission || item;
      const code: string = perm?.code || "";
      const resource = code.includes(":") ? code.split(":")[0] : code.includes(".") ? code.split(".")[0] : "general";
      if (!groups[resource]) groups[resource] = [];
      groups[resource].push(perm);
    });
    return groups;
  }, [roleDetails]);

  const { mutate: createRoleMutate, isPending: isCreating } = useCreateRole();
  const { mutate: updateRoleMutate, isPending: isUpdating } = useUpdateRole();
  const { mutate: deleteRoleMutate } = useDeleteRole();

  const rolesList = rolesResponse?.data?.roles ?? [];
  const permissionsList = permissionsData?.data?.permissions?.items ?? [];

  const handleEdit = (role: Role) => {
    setSelectedRole(role);
    setAddRoleModal(true);
  };

  const handleDelete = (role: Role) => {
    setSelectedRole(role);
    setDeleteModal(true);
  };

  const handleFormSubmit = (data: RolesFormValues) => {
    const slug = data.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");

    if (selectedRole) {
      updateRoleMutate(
        {
          id: selectedRole.id,
          data: {
            name: data.name,
            slug,
            color: data.color,
            permissionIds: data.permissions,
            permissions: data.permissions
          }
        },
        {
          onSuccess: () => {
            setAddRoleModal(false);
            setSelectedRole(undefined);
          }
        }
      );
    } else {
      createRoleMutate(
        {
          name: data.name,
          slug,
          color: data.color,
          permissionIds: data.permissions,
          permissions: data.permissions
        },
        {
          onSuccess: () => {
            setAddRoleModal(false);
            setSelectedRole(undefined);
          }
        }
      );
    }
  };

  const handleDeleteConfirm = () => {
    if (!selectedRole) return;
    deleteRoleMutate(selectedRole.id, {
      onSuccess: () => {
        setDeleteModal(false);
        setSelectedRole(undefined);
      }
    });
  };

  const getRoleDisplayName = (role?: Role) => {
    if (!role) return "";
    return (
      role.roleTranslations?.find((t) => t.locale === "en" || t.lang === "en")?.name ||
      role.roleTranslations?.[0]?.name ||
      role.slug ||
      ""
    );
  };

  return (
    <>
      <div className="flex justify-between items-start gap-4">
        <div>
          <h1 className="page-title">{t("roles.title")}</h1>
          <span className="text-gray-400 text-[13px]">{t("roles.subtitle")}</span>
        </div>
        <div className="flex gap-2">
          <button 
            type="button"
            onClick={() => {
              setSelectedRole(undefined);
              setAddRoleModal(true);
            }}
            className="h-8 px-4 rounded-lg text-white text-xs font-medium flex gap-1 items-center bg-primary hover:cursor-pointer shadow-xs"
          >
            <Plus className="w-3 h-3"/>
            {t("roles.addRole")}
          </button>
        </div>
      </div>

      <RolesStats roles={rolesList} onView={(role) => setViewRoleId(role.id)} onEdit={handleEdit} onDelete={handleDelete} />

      <PermissionMatrix
        permissions={permissionsList}
        roles={rolesList}
        isLoading={isPermissionsLoading || isRolesLoading}
      />

      <AddRoleModal 
        isOpen={addRoleModal} 
        onClose={() => {
          setAddRoleModal(false);
          setSelectedRole(undefined);
        }} 
        roleToEdit={selectedRole}
        availablePermissions={permissionsList}
        onSubmitSuccess={handleFormSubmit}
        isLoading={isCreating || isUpdating}
      />

      <DeleteModal 
        isOpen={deleteModal}
        onClose={() => {
          setDeleteModal(false);
          setSelectedRole(undefined);
        }}
        name={getRoleDisplayName(selectedRole)}
        onDelete={handleDeleteConfirm}
      />

      {viewRoleId && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-in slide-in-from-end duration-200">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Shield className="w-5 h-5 text-primary" />
                <h3 className="text-base font-bold text-[#1a1a2e]">
                  {getRoleDisplayName(roleDetails) || (isRtl ? "تفاصيل الدور" : "Role Details")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewRoleId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {isRoleDetailsLoading ? (
                <div className="flex items-center justify-center py-12 text-primary">
                  <Loader2 className="w-6 h-6 animate-spin" />
                </div>
              ) : Object.keys(groupedPermissions).length === 0 ? (
                <p className="text-sm text-slate-500">{isRtl ? "لا توجد صلاحيات" : "No permissions assigned."}</p>
              ) : (
                Object.entries(groupedPermissions).map(([resource, perms]) => (
                  <div key={resource} className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">{resource}</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {perms.map((p: any, i: number) => (
                        <span key={p.id || p.code || i} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-medium text-slate-700">
                          {p.code || p.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
