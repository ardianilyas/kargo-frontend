import { api } from "@/shared/api/axios"
import { ApiResponse, PaginatedData } from "@/shared/types/api-response.type";
import { Supplier } from "../types/supplier.type";
import { PaginationParams } from "@/shared/types/pagination.type";

export const getSuppliers = async (params: PaginationParams) => {
  const { data } = await api.get<ApiResponse<PaginatedData<Supplier>>>("/suppliers", { params });

  return data.data;
}
