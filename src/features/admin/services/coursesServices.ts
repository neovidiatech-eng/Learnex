import api from "../../../lib/axios";
import type { CourseDetailsResponse, CoursesResponse } from "../../../types/course";

export const getCourses = async (page: number = 1, limit: number = 10): Promise<CoursesResponse> => {
    const response = await api.get(`/api/v1/admin/courses?page=${page}&limit=${limit}`);
    return response.data;
};

export const getCourseById = async (id: string): Promise<CourseDetailsResponse> => {
    const response = await api.get(`/api/v1/admin/courses/${id}`);
    return response.data;
};

export const deleteCourses = async (id:string)=>{
    const response= await api.delete(`/api/v1/admin/courses/${id}`)
    return response.data
}