import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getAllTeachers, getTeacherById, exportTeachers, updateTeacherStatus, deleteTeacher, createTeacher, updateTeacher } from "../services/teachersServices"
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

export const useUpdateTeacherStatus = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ teacherId, status }: { teacherId: string; status: string }) =>
            updateTeacherStatus(teacherId, status),
        onSuccess: (res, variables) => {
            const newStatus = res?.data?.status ?? variables.status;
            queryClient.setQueriesData({ queryKey: ["teachers"] }, (old: any) => {
                if (!old?.data?.teachers) return old;
                return {
                    ...old,
                    data: {
                        ...old.data,
                        teachers: old.data.teachers.map((t: any) =>
                            t.id === variables.teacherId
                                ? { ...t, user: { ...t.user, status: newStatus } }
                                : t
                        ),
                    },
                };
            });
            queryClient.invalidateQueries({ queryKey: ["teachers"] });
            queryClient.invalidateQueries({ queryKey: ["teacher", variables.teacherId] });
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