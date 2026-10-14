import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createOffer, deleteoffer, getOfferById, getOffers, updateOffer, updateOfferStatus } from "../services/offersServices"
import type { CreateOfferPayload , UpdateOfferPayload, UpdateOfferStatusPayload } from "../../../types/offers"

export const useOffers = (page: string, limit: string, locale: string) => {
    return useQuery({
        queryKey: ["offers", page, limit, locale],
        queryFn: () => getOffers(limit, page, locale),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useOfferById = (offerId: string) => {
    return useQuery({
        queryKey: ["offer", offerId],
        queryFn: () => getOfferById(offerId),
        enabled: !!offerId,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useAddOffer = () =>{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn : (payload: CreateOfferPayload)=> createOffer(payload),
        onSuccess : () => {
            queryClient.invalidateQueries({queryKey: ["offers"]})
        }
    })
}

export const useUpdateOffer = () =>{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn : ({payload, offerId}: {payload: UpdateOfferPayload, offerId: string})=> updateOffer(offerId, payload),
        onSuccess : (_data, variables) => {
            queryClient.invalidateQueries({queryKey: ["offers"]});
            if (variables?.offerId) {
                queryClient.invalidateQueries({queryKey: ["offer", variables.offerId]});
            }
            queryClient.invalidateQueries({queryKey: ["offer"]});
        }
    })
}

export const useUpdateStatus =() =>{
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn : ({ offerId, payload}: { offerId: string, payload: UpdateOfferStatusPayload})=> updateOfferStatus(offerId, payload),
        onSuccess : (_data, variables) => {
            queryClient.invalidateQueries({queryKey: ["offers"]});
            if (variables?.offerId) {
                queryClient.invalidateQueries({queryKey: ["offer", variables.offerId]});
            }
            queryClient.invalidateQueries({queryKey: ["offer"]});
        }
    })
}


export const useDeleteOffer = () =>{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn : (offerId: string)=> deleteoffer(offerId),
        onSuccess : () => {
            queryClient.invalidateQueries({queryKey: ["offers"]})
        }
    })
}