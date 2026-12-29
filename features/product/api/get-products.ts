import { api } from "@/shared/api/axios";
import { ApiResponse, PaginatedData } from "@/shared/types/api-response.type";
import { PaginationParams } from "@/shared/types/pagination.type";
import { Product } from "../types/product.types";

export const getProducts = async (params: PaginationParams) => {
  const { data } = await api.get<ApiResponse<PaginatedData<Product>>>("/products", { params });

  return data.data;
}
