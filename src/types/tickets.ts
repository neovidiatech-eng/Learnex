
export type Priority = "LOW" | "NORMAL" | "HIGH" | "URGENT"

export type TicketStatus = "OPEN" | "RESOLVED" | "IN_PROGRESS" | "CLOSED"

export interface RoleTranslation {
    id?: string;
    name: string;
    lang?: string;
    locale?: string;
}

export interface Role {
    slug: string;
    roleTranslation?: RoleTranslation[];
    roleTranslations?: RoleTranslation[];
}

export interface TicketUser {
    id: string;
    fullName?: string;
    email?: string;
    profilePhoto?: string | null;
    role?: Role;
}

export interface TicketAssignedStaff {
    id: string;
    fullName?: string;
    name?: string;
    email?: string;
    profilePhoto?: string | null;
}

export interface Ticket {
    id: string;
    ticketNumber: number;
    subject: string;
    status: TicketStatus;
    priority: Priority;
    userId: TicketUser | string;
    assignedStaffId?: string | null;
    user?: TicketUser;
    staff?: TicketAssignedStaff;
    assignedTo?: TicketAssignedStaff;
    assignedStaff?: TicketAssignedStaff;
    lastMessageAt?: string;
    resolvedAt?: string | null;
    closedAt?: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface Pagination {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    limit: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;

}

export interface TicketsResponse {
    message: string;
    data: {
        data:
        Ticket[],
        pagination: Pagination
    }
}

export interface Attachments{
    id:string;
    messageId:string;
    fileName:string;
    storageKey:string;
    mimeType:string;
    size:number;
    createdAt:string;

}

export interface Message{
    id:string;
    ticketId:string;
    senderId:string;
    body:string;
    createdAt:string;
    sender:TicketUser;
    attachments:Attachments[];
}

export interface MessageResponse{
    messsage:string;
    data:{
        data:Message[];
        pagination:Pagination;
    }
}

export interface MessagesPayload{
    message:string;
    attachment?:File

}

export interface AssignTicketPayload{
    staffId:string;
}