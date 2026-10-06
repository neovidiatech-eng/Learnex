import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getAllTeachers, getTeacherById, exportTeachers, updateTeacherStatus, deleteTeacher } from "../services/teachersServices"

export const useTeachers = (page: string, limit: string, search?: string, status?: string) => {
    return useQuery({
        queryKey: ["teachers", page, limit, search, status],
        queryFn: () => getAllTeachers(page, limit, search, status),
    })
}

export const useTeacherById = (teacherId: string, enabled: boolean) => {
    return useQuery({
        queryKey: ["teacher", teacherId],
        queryFn: () => getTeacherById(teacherId),
        enabled: !!teacherId && enabled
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