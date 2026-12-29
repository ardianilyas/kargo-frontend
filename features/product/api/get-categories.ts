import { Category } from "@/features/category/types/category.types"
import { api } from "@/shared/api/axios"
import { ApiResponse } from "@/shared/types/api-response.type"

export const getCategories = async () => {
  const { data } = await api.get<ApiResponse<Category[]>>("/products/get-categories");

  return data.data;
}
