import api from "../../../lib/axios";
import type { CreateStudentPayload, GetStudentsResponse, Student } from "../../../types/student";

export const getStudents = async (page: number | string, limit: number | string, search?: string, status?: string): Promise<GetStudentsResponse> => {
     const params: any = { page, limit };
    if (search) params.search = search;
    if (status) params.status = status;
    const response = await api.get(`api/v1/admin/students`,{params})
    return response.data
}

export const createStudent = async (data: CreateStudentPayload) =>{
    const response = await api.post(`api/v1/admin/students`, data)
    return response.data
}

export const exportStudents = async () =>{
    const response = await api.get(`api/v1/admin/students/export`, { responseType: 'blob' })
    return response.data
}

export const getStudentById = async (studentId:string):Promise<Student> =>{
    const response = await api.get(`api/v1/admin/students/${studentId}`)
    return response.data.data.student
}

export const updateStudent = async (studentId:string, data: CreateStudentPayload) =>{
    const response = await api.patch(`api/v1/admin/students/${studentId}`, data)
    return response.data
}

export const deleteStudent = async (studentId:string) =>{
    const response = await api.delete(`api/v1/admin/students/${studentId}`)
    return response.data
}

export const updateStudentStatus = async (studentId: string, status: string) => {
    const response = await api.patch(`api/v1/admin/students/${studentId}/status`, { status });
    return response.data;
}