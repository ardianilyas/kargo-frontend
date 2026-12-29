import { api } from "@/shared/api/axios";
import { ApiResponse, PaginatedData } from "@/shared/types/api-response.type";
import { PaginationParams } from "@/shared/types/pagination.type";
import { Category } from "../types/category.types";

export const getCategories = async (params: PaginationParams) => {
  const { data } = await api.get<ApiResponse<PaginatedData<Category>>>("/categories", { params });

  return data.data;
}
