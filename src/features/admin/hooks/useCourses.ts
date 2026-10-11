import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { deleteCourses, getCourseById, getCourses, createCourse, updateCourse } from "../services/coursesServices";
import type { CreateCoursePayload } from "../../../types/course";

export const useCourses = (page: number = 1, limit: number = 10) => {
    return useQuery({
        queryKey: ["courses", page, limit],
        queryFn: () => getCourses(page, limit),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}


export const useGetCourseById = (id?: string) => {
    return useQuery({
        queryKey: ['course', id],
        queryFn: () => getCourseById(id!),
        enabled: !!id,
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

