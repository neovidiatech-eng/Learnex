import { useQuery,useQueryClient,useMutation } from "@tanstack/react-query";
import { deleteCourses, getCourseById, getCourses } from "../services/coursesServices";

export const useCourses = (page: number = 1, limit: number = 10) => {
    return useQuery({
        queryKey: ["courses", String(page), String(limit)],
        queryFn: () => getCourses(page, limit),
    });
};

export const useGetCourseById = (id?: string) => {
    return useQuery({
        queryKey: ['course', id],
        queryFn: () => getCourseById(id!),
        enabled: !!id,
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

