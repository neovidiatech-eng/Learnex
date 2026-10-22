import { useQuery,useMutation, useQueryClient } from "@tanstack/react-query"
import { getAllTickets, type GetTicketsParams, getTicketById, getMessagesByTicketId, type GetMessagesByTicketIdParams, sendMessages } from "../services/ticketsService"
import type { MessagesPayload } from "../../../types/tickets";


export const useGetAllTickets = (params: GetTicketsParams = {}) => {
    return useQuery({
        queryKey: ['tickets', params],
        queryFn: () => getAllTickets(params)
    })
}


export const useGetTicketById = (ticketId?: string | null, enabled: boolean = true) => {
    return useQuery({
        queryKey: ['ticket', ticketId],
        queryFn: () => getTicketById(ticketId!),
        enabled: Boolean(ticketId) && enabled,
    });
};


export const useGetmessagesByIdTicket = (params: GetMessagesByTicketIdParams) => {
    return useQuery({
        queryKey: ["tickets", params],
        queryFn: () => getMessagesByTicketId(params),
        enabled: !!params.ticketId
    })

}


export const useSendMessage = ()=>{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn:({ticketId,payload}:{ticketId:string,payload:MessagesPayload})=>sendMessages(ticketId,payload),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["tickets"]})
        }
    })

}
