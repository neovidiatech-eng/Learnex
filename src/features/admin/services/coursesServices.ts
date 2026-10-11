import api from "../../../lib/axios";
import type { CourseDetailsResponse, CoursesResponse, CreateCoursePayload } from "../../../types/course";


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
        formData.append("translations", JSON.stringify(data.translations));
    }

    return formData;
};

export const getCourses = async (page: number = 1, limit: number = 10): Promise<CoursesResponse> => {
    const response = await api.get(`/api/v1/admin/courses?page=${page}&limit=${limit}`);
    return response.data;
};

export const getCourseById = async (id: string): Promise<CourseDetailsResponse> => {
    const response = await api.get(`/api/v1/admin/courses/${id}`);
    return response.data;
};


export const createCourse = async (data: CreateCoursePayload): Promise<any> => {
    const formData = createCourseFormData(data);
    const response = await api.post('/api/v1/admin/courses', formData);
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