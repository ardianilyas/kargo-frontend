import { api } from "@/shared/api/axios";
import { CreateCategoryInput } from "../schemas/category.schema";
import { ApiResponse } from "@/shared/types/api-response.type";
import { Category } from "../types/category.types";

export const updateCategory = async (id: string, payload: CreateCategoryInput) => {
  const { data } = await api.patch<ApiResponse<Category>>(`/categories/${id}`, payload);

  return data.data;
}
