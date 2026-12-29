import { api } from "@/shared/api/axios"

export const deleteProduct = async (id: string) => {
  await api.delete(`/products/${id}`);
}
