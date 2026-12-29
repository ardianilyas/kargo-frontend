import { api } from "@/shared/api/axios"

export const deleteUnit = async (id: string): Promise<void> => {
  await api.delete(`/units/${id}`);
}
