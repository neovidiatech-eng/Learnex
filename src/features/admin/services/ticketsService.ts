import api from "../../../lib/axios";
import type { TicketsResponse } from "../../../types/tickets";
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


// export const getTicketById = async