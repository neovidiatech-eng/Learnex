import api from "../../../lib/axios";
import type { CoursesResponse } from "../../../types/course";

export const getCourses = async (page: string, limit: string) : Promise<CoursesResponse> => {
    const response = await api.get(`/api/v1/admin/courses?page=${page}&limit=${limit}`)
    return response.data
}