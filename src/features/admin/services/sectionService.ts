import api from "../../../lib/axios";
import type { CreateLesson, CreateSection, UpdateLesson, UpdateSection } from "../../../types/sections";

export const createSection = async (courseId: string, data: CreateSection) => {
    const response = await api.post(`/api/v1/admin/courses/${courseId}/sections`, data);
    return response.data;
};

export const updateSection = async (sectionId: string, data: UpdateSection) => {
    const response = await api.patch(`/api/v1/admin/courses/sections/${sectionId}`, data);
    return response.data;
};

export const deleteSection = async (sectionId: string) => {
    const response = await api.delete(`/api/v1/admin/courses/sections/${sectionId}`);
    return response.data;
};

export const createLesson = async (sectionId: string, data: CreateLesson) => {
    const response = await api.post(`/api/v1/admin/courses/sections/${sectionId}/lessons`, data);
    return response.data;
};

export const updateLesson = async (lessonId: string, data: UpdateLesson) => {
    const response = await api.patch(`/api/v1/admin/courses/lessons/${lessonId}`, data);
    return response.data;
};

export const deleteLesson = async (lessonId: string) => {
    const response = await api.delete(`/api/v1/admin/courses/lessons/${lessonId}`);
    return response.data;
};