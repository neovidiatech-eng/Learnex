export interface RoleTranslation {
  id?: string;
  name: string;
  lang?: string;
  locale?: string;
}

export interface Role {
  id: string;
  slug: string;
  color: string;
  roleTranslations: RoleTranslation[];
}

export interface Staff {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  status: "ACTIVE" | "INACTIVE" | "PENDING_VERIFICATION" | "PENDING_REVIEW" | "SUSPENDED" | "BLOCKED" | string;
  profilePhoto: string | null;
  createdAt: string;
  updatedAt: string;
  role: Role;
}

export interface StaffPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface StaffListResponse {
  message: string;
  data: {
    staff: Staff[];
    pagination: StaffPagination;
  };
}

export interface RoleTranslation {
  id?: string;
  name: string;
  lang?: string;
  locale?: string;
}

export interface StaffRole {
  id: string;
  slug: string;
  color: string | null;
  roleTranslations: RoleTranslation[];
}

export interface StaffRolesData {
  roles: StaffRole[];
}

export interface StaffRolesResponse {
  message: string;
  data: StaffRolesData;
}

export interface CreateStaffPayload {
  fullName: string;
  email: string;
  password?: string; // Often optional on update, required on create
  phone: string;
  country: string;
  status: "PENDING_VERIFICATION" | "PENDING_REVIEW" | "ACTIVE" | "SUSPENDED" | "BLOCKED";
  roleId: string;
}

export interface UpdateStaffPayload extends Partial<CreateStaffPayload> {}
