export type CouponDiscountType = 'PERCENTAGE' | 'FIXED' | string;
export type CouponStatus = 'SCHEDULED' | 'ACTIVE' | 'EXPIRED' | 'DISABLED' | string;

export interface Coupon {
  id: string;
  name: string;
  code: string;
  discountType: CouponDiscountType;
  discountValue: string;
  startDate: string;
  expirationDate: string;
  usageLimit: number;
  usedCount: number;
  maxUsesPerUser: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  status: CouponStatus;
}

// Alias for plural naming compatibility
export type Coupons = Coupon;

export interface CouponsData {
  coupons: Coupon[];
  total: number;
  page: number;
  limit: number;
}

export interface GetCouponsResponse {
  message: string;
  data: CouponsData;
}

export type CouponsResponse = GetCouponsResponse;

export interface CreateCouponPayload {
  name: string;
  code: string;
  discountType: CouponDiscountType;
  discountValue: string | number;
  startDate: string;
  expirationDate: string;
  usageLimit?: number;
  maxUsesPerUser?: number;
}

export interface UpdateCouponPayload extends Partial<CreateCouponPayload> {}

