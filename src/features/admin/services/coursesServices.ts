import api from "../../../lib/axios";
import type {
    CourseDetailsResponse,
    CoursesResponse,
    CreateCoursePayload,
    GetAdminCoursesParams,
    GetTeacherCoursesParams,
    TeacherCoursesResponse,
} from "../../../types/course";

const createCourseFormData = (data: CreateCoursePayload): FormData => {
    const formData = new FormData();
    if (data.categoryId) formData.append("categoryId", data.categoryId);
    if (data.instructorId) formData.append("instructorId", data.instructorId);
    if (data.level) formData.append("level", data.level);
    if (data.status) formData.append("status", data.status);
    if (data.enrollmentType) formData.append("enrollmentType", data.enrollmentType);
    if (data.language) formData.append("language", data.language);
    if (data.originalPrice !== undefined && data.originalPrice !== null) {
        formData.append("originalPrice", String(data.originalPrice));
    }
    if (data.salePrice !== null && data.salePrice !== undefined) {
        formData.append("salePrice", String(data.salePrice));
    }
    formData.append("currency", data.currency || "USD");
    if (data.durationHours !== undefined) {
        formData.append("durationHours", String(data.durationHours));
    }
    if (data.totalLessonsCount !== undefined) {
        formData.append("totalLessonsCount", String(data.totalLessonsCount));
    }
    if (data.hasCertificate !== undefined) {
        formData.append("hasCertificate", String(data.hasCertificate));
    }
    if (data.scheduledAt && data.scheduledAt.trim() !== "") {
        formData.append("scheduledAt", data.scheduledAt);
    }

    if (data.thumbnail) {
        formData.append("thumbnail", data.thumbnail);
    }
    if (data.previewVideo) {
        formData.append("previewVideo", data.previewVideo);
    }

    if (data.tags && data.tags.length > 0) {
        data.tags.forEach((tag) => formData.append("tags", tag));
    }

    if (data.translations) {
        console.log(">>> [Learnix] FormData translations JSON:", JSON.stringify(data.translations));
        formData.append("translations", JSON.stringify(data.translations));
    }

    return formData;
};

export const getCourses = async (
    page: number = 1,
    limit: number = 10,
    params?: Omit<GetAdminCoursesParams, "page" | "limit">
): Promise<CoursesResponse> => {
    const query = new URLSearchParams();
    query.append("page", String(page));
    query.append("limit", String(limit));
    if (params?.search?.trim()) query.append("search", params.search.trim());
    if (params?.categoryId && params.categoryId !== "all") query.append("categoryId", params.categoryId);
    if (params?.instructorId) query.append("instructorId", params.instructorId);
    if (params?.level && params.level !== "all") query.append("level", params.level);
    if (params?.status && params.status !== "all") query.append("status", params.status);
    if (params?.enrollmentType && params.enrollmentType !== "all") query.append("enrollmentType", params.enrollmentType);
    if (params?.sort) query.append("sort", params.sort);

    const queryString = query.toString();
    const response = await api.get(`/api/v1/admin/courses?${queryString}`);
    return response.data;
};

export const getTeacherCourses = async (
    page: number = 1,
    limit: number = 10,
    params?: Omit<GetTeacherCoursesParams, "page" | "limit">
): Promise<TeacherCoursesResponse> => {
    const query = new URLSearchParams();
    query.append("page", String(page));
    query.append("limit", String(limit));
    if (params?.search?.trim()) query.append("search", params.search.trim());
    if (params?.teacherId) query.append("teacherId", params.teacherId);
    if (params?.status && params.status !== "all") query.append("status", params.status);
    if (params?.sort) query.append("sort", params.sort);

    const queryString = query.toString();
    const response = await api.get(`/api/v1/admin/courses/teacher-courses?${queryString}`);
    return response.data;
};

export const getCourseById = async (id: string): Promise<CourseDetailsResponse> => {
    const response = await api.get(`/api/v1/admin/courses/${id}`);
    return response.data;
};

export const changeTeacherCourseStatus = async (
    courseId: string,
    payload: { status: "APPROVED" | "REJECTED"; rejectionReason?: string }
) => {
    const response = await api.patch(`/api/v1/admin/teachers/${courseId}/change-status`, payload);
    return response.data;
};


export const createCourse = async (data: CreateCoursePayload): Promise<any> => {
    const formData = createCourseFormData(data);
    const response = await api.post("/api/v1/admin/courses", formData);
    return response.data;
};

export const updateCourse = async (courseId: string, data: CreateCoursePayload): Promise<any> => {
    const formData = createCourseFormData(data);
    const response = await api.patch(`/api/v1/admin/courses/${courseId}`, formData);
    return response.data;
};
export const deleteCourses = async (id:string)=>{
    const response= await api.delete(`/api/v1/admin/courses/${id}`)
    return response.data
}
