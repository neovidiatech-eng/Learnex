import api from "../../../lib/axios";
import type { Status, TransactionResponse, TransactionResponseById } from "../../../types/transaction";

export interface GetTransactionParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: Status | string;
  paymentMethod?: string;
  locale?: string;
}

export const getAllTransactions = async (params: GetTransactionParams) => {
  const cleanParams: Record<string, any> = {};
  if (params.page) cleanParams.page = params.page;
  if (params.limit) cleanParams.limit = params.limit;
  if (params.search?.trim()) cleanParams.search = params.search.trim();
  if (params.status && params.status !== "ALL" && params.status !== "all") cleanParams.status = params.status;
  if (params.paymentMethod && params.paymentMethod !== "all") cleanParams.paymentMethod = params.paymentMethod;
  if (params.locale) cleanParams.locale = params.locale;

  const response = await api.get<TransactionResponse>(`/api/v1/admin/finance/transactions`, {
    params: cleanParams,
  });
  return response.data;
};

export const getTransactionById = async (id: string) => {
  const response = await api.get<TransactionResponseById>(`/api/v1/admin/finance/transactions/${id}`);
  return response.data;
};
