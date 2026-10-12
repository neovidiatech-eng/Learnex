import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCoupons,
  getCouponById,
  createCoupons,
  updateCoupon,
  activeCoupon,
  deleteCoupon,
} from "../services/couponsServices";
import type { CreateCouponPayload, UpdateCouponPayload, CouponsResponse, Coupon } from "../../../types/coupons";

export const useCoupons = (page: number = 1, limit: number = 10, search?: string) => {
  return useQuery<CouponsResponse>({
    queryKey: ["coupons", page, limit, search],
    queryFn: () => getCoupons(page, limit, search),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useCouponById = (id?: string, enabled = true) => {
  return useQuery<Coupon>({
    queryKey: ["coupon", id],
    queryFn: () => getCouponById(id!),
    enabled: !!id && enabled,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useCreateCoupon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateCouponPayload) => createCoupons(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
    },
  });
};

export const useUpdateCoupon = (id?: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id: couponId, data }: { id: string; data: UpdateCouponPayload }) =>
      updateCoupon(couponId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      if (id) {
        queryClient.invalidateQueries({ queryKey: ["coupon", id] });
      }
    },
  });
};

export const useToggleCouponStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => activeCoupon(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      if (id) {
        queryClient.invalidateQueries({ queryKey: ["coupon", id] });
      }
    },
  });
};

export const useDeleteCoupon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteCoupon(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
    },
  });
};
