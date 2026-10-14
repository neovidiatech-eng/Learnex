import {
  getReviews,
  getReviewById,
  updateReviewVisibility,
  deleteReview,
  getReviewsStats,
  type GetReviewsParams,
} from "../services/reviewsService";
import type { ReviewType } from "../../../types/reviews";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import ErrorService from "../../../utils/ErrorService";

export const useGetReviews = (params: GetReviewsParams = {}) => {
  return useQuery({
    queryKey: ["reviews", params],
    queryFn: () => getReviews(params),
  });
};

export const useGetReviewById = (
  id?: string | null,
  type?: ReviewType,
  enabled: boolean = true
) => {
  return useQuery({
    queryKey: ["review", id, type],
    queryFn: () => getReviewById(id!, type),
    enabled: Boolean(id) && enabled,
    staleTime: 2 * 60 * 1000,
  });
};

export const useGetReviewsStats = () => {
  return useQuery({
    queryKey: ["reviewsStats"],
    queryFn: () => getReviewsStats(),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useUpdateReviewVisibility = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      id: string;
      type?: ReviewType;
      isHidden: boolean;
    }) => updateReviewVisibility(data.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      queryClient.invalidateQueries({ queryKey: ["reviewsStats"] });
      queryClient.invalidateQueries({ queryKey: ["review"] });
      ErrorService.success("Review visibility updated successfully");
    },
    onError: (err: any) => {
      ErrorService.error(ErrorService.parseErrorMessage(err));
    },
  });
};

export const useDeleteReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, type }: { id: string; type?: ReviewType }) =>
      deleteReview(id, type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      queryClient.invalidateQueries({ queryKey: ["reviewsStats"] });
      ErrorService.success("Review deleted successfully");
    },
    onError: (err: any) => {
      ErrorService.error(ErrorService.parseErrorMessage(err));
    },
  });
};
