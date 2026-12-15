import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    getAllNotifications,
    markAllNotificationsAsRead,
    deleteNotification,
    createNotification,
    readNotification,
    getOffersNotifications,
    getUnreadNotificationCount
} from "../services/notificationServices";

export const useNotifications = (page: number = 1, limit: number = 10) => {
    return useQuery({
        queryKey: ["notifications", page, limit],
        queryFn: () => getAllNotifications(page, limit),
    });
};

export const useUnreadNotificationCount = () => {
    return useQuery({
        queryKey: ["notifications", "unread-count"],
        queryFn: getUnreadNotificationCount,
    });
};

export const useMarkAllNotificationsAsRead = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: markAllNotificationsAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
            queryClient.invalidateQueries({ queryKey: ["notifications", "unread-count"] });
            queryClient.invalidateQueries({ queryKey: ["Offersnotifications"] });
        }
    });
};

export const useMarkNotificationAsRead = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => readNotification(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
            queryClient.invalidateQueries({ queryKey: ["notifications", "unread-count"] });
            queryClient.invalidateQueries({ queryKey: ["Offersnotifications"] });
        }
    });
};

export const useDeleteNotification = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteNotification(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
            queryClient.invalidateQueries({ queryKey: ["notifications", "unread-count"] });
            queryClient.invalidateQueries({ queryKey: ["Offersnotifications"] });
        }
    });
};

export const useCreateNotification = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
            queryClient.invalidateQueries({ queryKey: ["notifications", "unread-count"] });
            queryClient.invalidateQueries({ queryKey: ["Offersnotifications"] });
        }
    });
};

export const useOffersNotifications = (page: string | number = "1", limit: string | number = "10", type: string = "OFFER",scope:string="all") => {
    return useQuery({
        queryKey: ['Offersnotifications', String(page), String(limit), type],
        queryFn: () => getOffersNotifications(String(page), String(limit), type,scope)
    });
};
