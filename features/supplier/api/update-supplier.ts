import { api } from "@/shared/api/axios";
import { CreateSupplierInput } from "../schemas/supplier.schema";
import { ApiResponse } from "@/shared/types/api-response.type";
import { Supplier } from "../types/supplier.type";

export const updateSupplier = async (id: string, payload: CreateSupplierInput) => {
  const { data } = await api.patch<ApiResponse<Supplier>>(`/suppliers/${id}`, payload);

  return data.data;
}
