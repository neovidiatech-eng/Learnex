import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getAllTeachers, getTeacherById, exportTeachers, updateTeacherStatus, deleteTeacher, createTeacher, updateTeacher, assignCourse, uploadCV } from "../services/teachersServices"
import type { CreateTeacher } from "../../../types/teacher"

export const useTeachers = (page: number | string = 1, limit: number | string = 10, search?: string, status?: string) => {
    return useQuery({
        queryKey: ["teachers", page, limit, search, status],
        queryFn: () => getAllTeachers(page, limit, search, status),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useTeacherById = (teacherId: string, enabled: boolean) => {
    return useQuery({
        queryKey: ["teacher", teacherId],
        queryFn: () => getTeacherById(teacherId),
        enabled: !!teacherId && enabled,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useExportTeachers = () => {
    return useMutation({
        mutationFn: () => exportTeachers(),
    })
}

export const useDeleteTeacher = (teacherId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => deleteTeacher(teacherId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["teachers"] });
        }
    })
}

export const useUpdateTeacherStatus = (teacherId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => updateTeacherStatus(teacherId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["teachers"] });
            queryClient.invalidateQueries({ queryKey: ["teacher", teacherId] });
        }
    })
}
export const useCreateTeacher = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateTeacher) => createTeacher(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["teachers"] });
        }
    })
}

export const useUpdateTeacher = (teacherId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateTeacher) => updateTeacher(teacherId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["teachers"] });
            queryClient.invalidateQueries({ queryKey: ["teacher", teacherId] });
        }
    })
}

export const useAssignCourses = (teacherId:string)=>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (courseIds: string[]) => assignCourse(teacherId, courseIds),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["teachers"] });
            queryClient.invalidateQueries({ queryKey: ["teacher", teacherId] });
        }
    })
}

export const useUploadCV = (teacherId:string)=>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (cvUrl: File) => uploadCV(teacherId, cvUrl),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["teachers"] });
            queryClient.invalidateQueries({ queryKey: ["teacher", teacherId] });
        }
    })
}