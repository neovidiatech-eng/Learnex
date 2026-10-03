import api from "../../../lib/axios";
import type { CreateStudent, GetStudentsResponse, Student } from "../../../types/student";

export const getStudents = async (page:string,limit:string,search?:string): Promise<GetStudentsResponse> => {
    const response = await api.get(`api/v1/admin/students?page=${page}&limit=${limit}&search=${search}`)
    return response.data
}

export const createStudent = async (data: CreateStudent) =>{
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

export const updateStudent = async (studentId:string, data: CreateStudent) =>{
    const response = await api.put(`api/v1/admin/students/${studentId}`, data)
    return response.data
}

export const deleteStudent = async (studentId:string) =>{
    const response = await api.delete(`api/v1/admin/students/${studentId}`)
    return response.data
}

export const updateStudentStatus = async (studentId:string) =>{
    const response = await api.put(`api/v1/admin/students/${studentId}/status`)
    return response.data
}