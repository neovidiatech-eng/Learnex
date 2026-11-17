export interface NotificationTranslation {
  id: string;
  notificationId: string;
  locale: "ar" | "en" | string;
  title: string;
  message: string;
}

export interface Notification {
  id: string;
  receiverId: string;
  receiverType: "USER" | "ADMIN" | "SYSTEM" | string;
  type: "SYSTEM" | "PROMOTION" | string;
  priority: "HIGH" | "MEDIUM" | "LOW" | string;
  link?: string | null;
  isRead: boolean;
  readAt: string | null;
  title: string;
  message: string;
  translations: NotificationTranslation[];
  createdAt: string;
  updatedAt: string;
}

export interface NotificationPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface NotificationsData {
  notifications: Notification[];
  unreadCount: number;
  pagination: NotificationPagination;
}

export interface GetNotificationsResponse {
  message: string;
  data: NotificationsData;
}

export interface CreateNotificationTranslation {
  locale: string;
  title: string;
  message: string;
}

export interface CreateNotificationPayload {
  receiverId?: string;
  receiverType: "USER" | "ADMIN" | "SYSTEM" | "ALL_STUDENTS" | "ALL_TEACHERS" | string;
  type: string;
  priority: "HIGH" | "MEDIUM" | "LOW" | string;
  link?: string;
  translations: CreateNotificationTranslation[];
}
