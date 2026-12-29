import { api } from "@/shared/api/axios"
import { ApiResponse } from "@/shared/types/api-response.type"
import { Product } from "../types/product.types"
import { CreateProductInput } from "../schemas/product.schema"

export const updateProduct = async (id: string, payload: CreateProductInput) => {
  const { data } = await api.patch<ApiResponse<Product>>(`/products/${id}`, payload);

  return data.data;
}
