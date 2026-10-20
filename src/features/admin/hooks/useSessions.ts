import { getAllSessions, type Tabs } from "../services/sessionService";
import { useQuery } from "@tanstack/react-query"


export const useGetAllSessions = (page: number = 1, limit: number = 10, tab: Tabs = 'today', search?: string) => {
    return useQuery({
        queryKey: ["sessions", page, limit, tab, search],
        queryFn: () => getAllSessions(page, limit, tab, search)
    })
}