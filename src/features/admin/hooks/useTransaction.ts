import { useQuery } from "@tanstack/react-query";
import { getAllTransactions, getTransactionById, type GetTransactionParams } from "../services/transactionService";

export const useGetTransaction = (params: GetTransactionParams) => {
  return useQuery({
    queryKey: ['transactions', params],
    queryFn: () => getAllTransactions(params),
  });
};

export const useGetTransactionById = (id?: string | null) => {
  return useQuery({
    queryKey: ['transaction', id],
    queryFn: () => getTransactionById(id!),
    enabled: Boolean(id),
  });
};
