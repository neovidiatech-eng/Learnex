import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
    deleteCourses,
    getCourseById,
    getCourses,
    getTeacherCourses,
    createCourse,
    updateCourse,
    changeTeacherCourseStatus,
} from "../services/coursesServices";
import type {
    CreateCoursePayload,
    GetAdminCoursesParams,
    GetTeacherCoursesParams,
} from "../../../types/course";

export const useCourses = (
    page: number = 1,
    limit: number = 10,
    params?: Omit<GetAdminCoursesParams, "page" | "limit">,
    options?: { enabled?: boolean }
) => {
    return useQuery({
        queryKey: ["courses", page, limit, params],
        queryFn: () => getCourses(page, limit, params),
        staleTime: 0,
        refetchOnWindowFocus: false,
        enabled: options?.enabled !== undefined ? options.enabled : true,
    });
};

export const useTeacherCourses = (
    page: number = 1,
    limit: number = 10,
    params?: Omit<GetTeacherCoursesParams, "page" | "limit">,
    options?: { enabled?: boolean }
) => {
    return useQuery({
        queryKey: ["teacher-courses", page, limit, params],
        queryFn: () => getTeacherCourses(page, limit, params),
        staleTime: 0,
        refetchOnWindowFocus: false,
        enabled: options?.enabled !== undefined ? options.enabled : true,
    });
};


export const useGetCourseById = (id?: string) => {
    return useQuery({
        queryKey: ['course', id],
        queryFn: () => getCourseById(id!),
        enabled: !!id,
        retry: 1,
    });
};


export const useCreateCourse = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateCoursePayload) => createCourse(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
        },
    });
};


export const useUpdateCourse = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: CreateCoursePayload }) => updateCourse(id, data),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            queryClient.invalidateQueries({ queryKey: ["course", variables.id] });
            queryClient.refetchQueries({ queryKey: ["courses"] });
        },
    });
};

export const useDeleteCourse = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteCourses(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
        },
    });
};

export const useChangeTeacherCourseStatus = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({
            courseId,
            status,
            rejectionReason,
        }: {
            courseId: string;
            status: "APPROVED" | "REJECTED";
            rejectionReason?: string;
        }) => changeTeacherCourseStatus(courseId, { status, rejectionReason }),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            queryClient.invalidateQueries({ queryKey: ["teacher-courses"] });
            queryClient.invalidateQueries({ queryKey: ["course", variables.courseId] });
        },
    });
};

