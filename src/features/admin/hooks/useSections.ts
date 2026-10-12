import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    createSection,
    updateSection,
    deleteSection,
    createLesson,
    updateLesson,
    deleteLesson,
} from "../services/sectionService";
import type { CreateSection, UpdateSection, CreateLesson, UpdateLesson } from "../../../types/sections";

export const useCreateSection = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ courseId, data }: { courseId: string; data: CreateSection }) =>
            createSection(courseId, data),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            if (variables.courseId) {
                queryClient.invalidateQueries({ queryKey: ["course", variables.courseId] });
            }
        },
    });
};

export const useUpdateSection = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ sectionId, data }: { sectionId: string; data: UpdateSection; courseId?: string }) =>
            updateSection(sectionId, data),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            if (variables.courseId) {
                queryClient.invalidateQueries({ queryKey: ["course", variables.courseId] });
            }
        },
    });
};

export const useDeleteSection = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ sectionId }: { sectionId: string; courseId?: string }) =>
            deleteSection(sectionId),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            if (variables.courseId) {
                queryClient.invalidateQueries({ queryKey: ["course", variables.courseId] });
            }
        },
    });
};

export const useCreateLesson = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ sectionId, data }: { sectionId: string; data: CreateLesson; courseId?: string }) =>
            createLesson(sectionId, data),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            if (variables.courseId) {
                queryClient.invalidateQueries({ queryKey: ["course", variables.courseId] });
            }
        },
    });
};

export const useUpdateLesson = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ lessonId, data }: { lessonId: string; data: UpdateLesson; courseId?: string }) =>
            updateLesson(lessonId, data),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            if (variables.courseId) {
                queryClient.invalidateQueries({ queryKey: ["course", variables.courseId] });
            }
        },
    });
};

export const useDeleteLesson = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ lessonId }: { lessonId: string; courseId?: string }) =>
            deleteLesson(lessonId),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["courses"] });
            if (variables.courseId) {
                queryClient.invalidateQueries({ queryKey: ["course", variables.courseId] });
            }
        },
    });
};