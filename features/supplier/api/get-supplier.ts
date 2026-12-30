import { api } from "@/shared/api/axios"
import { ApiResponse } from "@/shared/types/api-response.type"
import { Supplier } from "../types/supplier.type"

export const getSupplier = async (id: string) => {
  const { data } = await api.get<ApiResponse<Supplier>>(`/suppliers/${id}`);

  return data.data;
}
