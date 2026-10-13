import api from "../../../lib/axios";
import type { ReviewType, ReviewsResponse } from "../../../types/reviews";

export type { ReviewType };

export interface GetReviewsParams {
    page?: number;
    limit?: number;
    search?: string;
    type?: ReviewType;
    subType?: "COURSE" | "SESSION" | string;
    isHidden?: boolean;
    rating?: number;
    courseId?: string;
    teacherId?: string;
}

export interface ReviewDetailsResponse {
    message: string;
    data: unknown;
}

export interface ReviewStatsData {
    totalReviews?: number;
    courseReviewsCount?: number;
    teacherReviewsCount?: number;
    averageRating?: number | string;
    hiddenReviewsCount?: number;
    visibleReviewsCount?: number;
    [key: string]: unknown;
}

export interface ReviewStatsResponse {
    message: string;
    data: ReviewStatsData;
}

export const getReviews = async (params: GetReviewsParams = {}): Promise<ReviewsResponse> => {
    const { page = 1, limit = 10, search, teacherId, type, subType, isHidden, rating, courseId } = params;
    const query = new URLSearchParams();
    query.append("page", String(page));
    query.append("limit", String(limit));
    if (search) query.append("search", search);
    if (teacherId) query.append("teacherId", teacherId);
    if (type) query.append("type", type);
    if (subType) query.append("subType", subType);
    if (isHidden !== undefined) query.append("isHidden", String(isHidden));
    if (rating !== undefined && rating !== null) query.append("rating", String(rating));
    if (courseId) query.append("courseId", courseId);

    const response = await api.get(`/api/v1/admin/reviews?${query.toString()}`);
    return response.data;
};

export const getReviewById = async (id: string, type?: ReviewType): Promise<ReviewDetailsResponse> => {
    const query = type ? `?type=${type}` : "";
    const response = await api.get(`/api/v1/admin/reviews/${id}${query}`);
    return response.data;
};

export const deleteReview = async (id: string, type?: ReviewType) => {
    const query = type ? `?type=${type}` : "";
    const response = await api.delete(`/api/v1/admin/reviews/${id}${query}`);
    return response.data;
};

export const updateReviewVisibility = async (
    id: string,
    data: { isHidden: boolean; type?: ReviewType }
) => {
    const payload: { isHidden: boolean; type?: ReviewType } = {
        isHidden: data.isHidden,
    };
    if (data.type) {
        payload.type = data.type;
    }
    const response = await api.patch(`/api/v1/admin/reviews/${id}/visibility`, payload);
    return response.data;
};

export const getReviewsStats = async (): Promise<ReviewStatsResponse> => {
    const response = await api.get('/api/v1/admin/reviews/stats');
    return response.data;
};
