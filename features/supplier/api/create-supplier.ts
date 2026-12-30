import { api } from "@/shared/api/axios";
import { CreateSupplierInput } from "../schemas/supplier.schema";
import { ApiResponse } from "@/shared/types/api-response.type";
import { Supplier } from "../types/supplier.type";

export const createSupplier = async (payload: CreateSupplierInput) => {
  const { data } = await api.post<ApiResponse<Supplier>>("/suppliers", payload);

  return data.data;
}
