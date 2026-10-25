import api from "../../../lib/axios";
import type { AssignTicketPayload, MessageResponse, MessagesPayload, Ticket, TicketsResponse } from "../../../types/tickets";
import type { TicketStatus, Priority } from "../../../types/tickets";

export interface GetTicketsParams {
    limit?: number;
    page?: number;
    search?: string;
    status?: TicketStatus;
    priority?: Priority;
    assignedStaffId?: string;
    sort?: "asc" | "desc";
}

export interface GetMessagesByTicketIdParams {
    ticketId: string;
    id?: string;
    createdAt?: string;
    limit?: number;

}

export const getAllTickets = async (params: GetTicketsParams = {}): Promise<TicketsResponse> => {
    const query = new URLSearchParams();

    if (params.page !== undefined) query.append("page", String(params.page));
    if (params.limit !== undefined) query.append("limit", String(params.limit));
    if (params.search?.trim()) query.append("search", params.search.trim());
    if (params.status) query.append("status", params.status);
    if (params.priority) query.append("priority", params.priority);
    if (params.assignedStaffId) query.append("assignedStaffId", params.assignedStaffId);
    if (params.sort) query.append("sort", params.sort);

    const queryString = query.toString();
    const endpoint = queryString ? `/api/v1/admin/tickets?${queryString}` : `/api/v1/admin/tickets`;

    const response = await api.get<TicketsResponse>(endpoint);
    return response.data;
};


export const getTicketById = async (ticketId: string) => {

    const response = await api.get<Ticket>(`/api/v1/admin/tickets/${ticketId}`);
    return response.data;
};

export const getMessagesByTicketId = async (params: GetMessagesByTicketIdParams) => {
    const query = new URLSearchParams();
    if (params.id) query.append("id", params.id);
    if (params.createdAt) query.append("createdAt", params.createdAt);
    if (params.limit) query.append("limit", String(params.limit));

    const queryString = query.toString();
    const endpoint = queryString ? `/api/v1/admin/tickets/${params.ticketId}/messages?${queryString}` : `/api/v1/admin/tickets/${params.ticketId}/messages`;

    const response = await api.get<MessageResponse>(endpoint);
    return response.data;
};

export const sendMessages = async (ticketId: string, payload: MessagesPayload) => {
    if (payload.attachment) {
        const formData = new FormData()
        formData.append("message", payload.message);
        formData.append("attachment", payload.attachment)

        const response = await api.post(`/api/v1/admin/tickets/${ticketId}/send-message`, formData)
        return response.data
    }

    const response = await api.post(`/api/v1/admin/tickets/${ticketId}/send-message`, payload)
    return response.data

}

export const closeTicket = async (ticketId: string) => {
    const response = await api.post(`/api/v1/admin/tickets/${ticketId}/close`)
    return response.data

}

export const changeTicketStatus = async (ticketId: string, status: TicketStatus) => {
    const response = await api.patch(`/api/v1/admin/tickets/${ticketId}/status`, { status })
    return response.data
}

export const assignTicket = async (ticketId: string, payload: AssignTicketPayload) => {
    const response = await api.patch(`/api/v1/admin/tickets/${ticketId}/assign`, payload)
    return response.data

}