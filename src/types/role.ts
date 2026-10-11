export interface Permission {
  id: string;
  code: string;
  name: string;
  resource: string;
  action: string;
}

export interface RolePermission {
  permission: Permission;
}

export interface RoleTranslation {
  id?: string;
  roleId?: string;
  name: string;
  locale?: string;
  lang?: string;
}

export interface Role {
  id: string;
  slug: string;
  color: string | null;
  createdAt: string;
  updatedAt: string;
  roleTranslations: RoleTranslation[];
  rolePermissions: RolePermission[];
}

export interface RolePagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface RolesData {
  roles: Role[];
  pagination: RolePagination;
}

export interface RolesResponse {
  message: string;
  data: RolesData;
}

export type GetRolesResponse = RolesResponse;

export interface CreateRolePayload {
  name: string;
  slug?: string;
  color?: string;
  permissions?: string[];
  roleTranslations?: RoleTranslation[];
}

export interface UpdateRolePayload {
  name?: string;
  slug?: string;
  color?: string;
  permissions?: string[];
  roleTranslations?: RoleTranslation[];
}
