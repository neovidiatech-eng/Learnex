import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createStudent, deleteStudent, exportStudents, getStudentById, getStudents, updateStudent, updateStudentStatus } from "../services/studentsServices"
import type { CreateStudentPayload } from "../../../types/student"

export const useStudents = (page: number | string, limit: number | string, search?: string, status?: string) => {
    return useQuery({
        queryKey: ["students", page, limit, search,status],
        queryFn: () => getStudents(page, limit, search,status),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useStudentById = (studentId:string , enabled: boolean) => {
    return useQuery({
        queryKey: ["student", studentId],
        queryFn: () => getStudentById(studentId),
        enabled : !!studentId && enabled,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useExportStudents = () => {
    return useMutation({
        mutationFn: () => exportStudents(),
    })
}

export const useCreateStudent = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateStudentPayload) => createStudent(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
        }
    })
}

export const useUpdateStudent = (studentId:string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateStudentPayload) => updateStudent(studentId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
            queryClient.invalidateQueries({ queryKey: ["student", studentId] });
        }
    })
}

export const useDeleteStudent = (studentId:string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => deleteStudent(studentId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
        }
    })
}

export const useUpdateStudentStatus = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ studentId, status }: { studentId: string; status: string }) =>
            updateStudentStatus(studentId, status),
        onSuccess: (res, variables) => {
            const newStatus = res?.data?.status ?? variables.status;
            queryClient.setQueriesData({ queryKey: ["students"] }, (old: any) => {
                if (!old?.data?.students) return old;
                return {
                    ...old,
                    data: {
                        ...old.data,
                        students: old.data.students.map((s: any) =>
                            s.id === variables.studentId
                                ? { ...s, user: { ...s.user, status: newStatus } }
                                : s
                        ),
                    },
                };
            });
            queryClient.invalidateQueries({ queryKey: ["students"] });
            queryClient.invalidateQueries({ queryKey: ["student", variables.studentId] });
        }
    })
}
