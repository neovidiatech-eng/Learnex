import { Plus } from "lucide-react";
import RolesStats from "./components/RolesStats";
import PermissionMatrix from "./components/PermissionMatrix";
import { useState } from "react";
import AddRoleModal from "../../../../components/models/Roles/AddRoleModal";
import { type RolesFormValues } from "../../../../lib/schema/RolesSchema";
import DeleteModal from "../../../../components/models/DeleteModal";
import { useCreateRole, useDeleteRole, usePermissions, useRoles, useUpdateRole } from "../../hooks/useRoles";
import type { Role } from "../../../../types/role";

import { useTranslation } from "react-i18next";

export default function Roles() {
  const { t } = useTranslation();
  const [selectedRole, setSelectedRole] = useState<Role | undefined>(undefined);
  const [addRoleModal, setAddRoleModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [page] = useState(1);
  const [limit] = useState(10);

  const { data: permissionsData, isLoading: isPermissionsLoading } = usePermissions(1, 100);
  const { data: rolesResponse, isLoading: isRolesLoading } = useRoles(page, limit);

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

      <RolesStats roles={rolesList} onEdit={handleEdit} onDelete={handleDelete} />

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
    </>
  );
}
