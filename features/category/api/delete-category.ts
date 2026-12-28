import { api } from "@/shared/api/axios"

export const deleteCategory = async (id: string): Promise<void> => {
  await api.delete(`/categories/${id}`);
}
