export type PlanBillingCycle = 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'LIFETIME';
export type PlanStatus = 'ACTIVE' | 'INACTIVE';
export type sort = 'desc' | 'asc';
export type Lang = 'en' | 'ar';
export type PlanDiscountType = 'FIXED' | 'PERCENTAGE';

export interface User {
  id: string;
  fullName: string;
}

export interface TeacherInfo {
  id: string;
  user: User;
}

export interface SessionPlanTranslation {
  id: string;
  sessionId: string;
  lang: Lang | string;
  title: string;
  description: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

// Backwards compatibility alias
export type sessionsPlansTranslation = SessionPlanTranslation;

export interface Plan {
  id: string;
  teacherId: string;
  color: string;
  sessionsCount: number;
  price: string | number;
  discountType: PlanDiscountType | string | null;
  discountValue: string | number | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  teacher: TeacherInfo;
  sessionPlansTranslations: SessionPlanTranslation[];
}

export interface PlansPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface PlansResponse {
  message: string;
  data: {
    items: Plan[];
    pagination: PlansPagination;
  };
}
export interface PlanDetailsResponse {
  message: string;
  data: Plan;
}
