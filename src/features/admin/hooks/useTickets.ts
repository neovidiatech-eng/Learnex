import { useQuery } from "@tanstack/react-query"
import { getAllTickets, type GetTicketsParams } from "../services/ticketsService"


export const useGetAllTickets = (params: GetTicketsParams = {}) => {
    return useQuery({
        queryKey: ['tickets', params],
        queryFn: () => getAllTickets(params)
    })
}