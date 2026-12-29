import { api } from "@/shared/api/axios";
import { CreateProductInput } from "../schemas/product.schema";
import { ApiResponse } from "@/shared/types/api-response.type";
import { Product } from "../types/product.types";

export const createProduct = async (payload: CreateProductInput) => {
  const { data } = await api.post<ApiResponse<Product>>("/products", payload);

  return data.data;
}
