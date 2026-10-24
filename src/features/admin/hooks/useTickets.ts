import { useQuery,useMutation, useQueryClient } from "@tanstack/react-query"
import { getAllTickets, type GetTicketsParams, getTicketById, getMessagesByTicketId, type GetMessagesByTicketIdParams, sendMessages, assignTicket, closeTicket, changeTicketStatus } from "../services/ticketsService"
import type { AssignTicketPayload, MessagesPayload, TicketStatus } from "../../../types/tickets";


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

export const useCloseTicket = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:({ticketId}:{ticketId:string})=>closeTicket(ticketId),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["tickets"]})
            queryClient.invalidateQueries({queryKey:["ticket"]})
        }
    })

}


export const useChangeTicketStatus = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:({ticketId,status}:{ticketId:string,status:TicketStatus})=>changeTicketStatus(ticketId,status),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey: ["tickets"]})
            queryClient.invalidateQueries({queryKey: ["ticket"]})
        },
    })

}


export const useAssignTickets = () =>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:({ticketId,payload}:{ticketId:string,payload:AssignTicketPayload})=>assignTicket(ticketId,payload),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["tickets"]})
            queryClient.invalidateQueries({queryKey:["ticket"]})
        }

    })
}
