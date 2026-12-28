import { api } from "@/shared/api/axios";
import { CreateCategoryInput } from "../schemas/category.schema";
import { ApiResponse } from "@/shared/types/api-response.type";
import { Category } from "../types/category.types";

export const createCategory = async (payload: CreateCategoryInput) => {
  const { data } = await api.post<ApiResponse<Category>>("/categories", payload);

  return data.data
}
