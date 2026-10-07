export interface RoleTranslation {
  name: string;
  lang: string;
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
