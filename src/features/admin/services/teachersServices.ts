import api from "../../../lib/axios";
import type { CreateTeacher, Teacher, TeacherListResponse } from "../../../types/teacher";

export const getAllTeachers = async (page: number | string, limit: number | string, search?: string, status?: string): Promise<TeacherListResponse> => {
    const params: any = { page, limit };
    if (search) params.search = search;
    if (status) params.status = status;
    const response = await api.get(`/api/v1/admin/teachers`, { params })
    return response.data
}

export const getTeacherById = async (teacherId:string):Promise<Teacher | null> =>{
    const response = await api.get(`/api/v1/admin/teachers/${teacherId}`)
    return response.data?.data?.teacher ?? response.data?.data ?? response.data ?? null;
}

export const exportTeachers = async () =>{
    const response = await api.get(`/api/v1/admin/teachers/export`, { responseType: 'blob' })
    return response.data
}

export const updateTeacherStatus = async (teacherId:string) =>{
    const response = await api.patch(`/api/v1/admin/teachers/${teacherId}/status`)
    return response.data
}

export const deleteTeacher = async (teacherId:string) =>{
    const response = await api.delete(`/api/v1/admin/teachers/${teacherId}`)
    return response.data
}

export const updateTeacher = async (teacherId:string, data: CreateTeacher) =>{
    const response = await api.patch(`/api/v1/admin/teachers/${teacherId}`, data)
    return response.data
}

export const createTeacher = async (data: CreateTeacher) =>{
    const response = await api.post(`/api/v1/admin/teachers`, data)
    return response.data
}

export const assignCourse = async (teacherId:string , courseIds :string[]) =>{
    const response = await api.patch(`api/v1/admin/teachers/${teacherId}`, { courseIds });
    return response.data;
}

export const uploadCV = async (teacherId:string , cvUrl: File) =>{
    const formData = new FormData();
    formData.append('cvUrl', cvUrl);

    const response = await api.patch(`api/v1/admin/teachers/${teacherId}/cv`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
}