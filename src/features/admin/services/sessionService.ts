import api from "../../../lib/axios"
import type { SessionsResponse, Session } from "../../../types/sessions"

export type Tabs = "history" | "today" | "upcoming"

export const getAllSessions = async (page: number = 1, limit: number = 10, tab: Tabs = 'today', search: string = ''): Promise<SessionsResponse> => {
    const response = await api.get<SessionsResponse>(`/api/v1/admin/sessions?tab=${tab}&page=${page}&limit=${limit}&search=${search}`)
    return response.data
}


export const getSessionById = async (id: string): Promise<Session> => {
    const response = await api.get<Session>(`/api/v1/admin/sessions/${id}`)
    return response.data
}