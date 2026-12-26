import { api } from "@/shared/api/axios";
import { CreateUnitInput } from "../schemas/unit.schema";
import { Unit } from "../types/unit.types";
import { ApiResponse } from "@/shared/types/api-response.type";

export const updateUnit = async (id: string, payload: CreateUnitInput): Promise<Unit> => {
  const { data } = await api.patch<ApiResponse<Unit>>(`/units/${id}`, payload);

  return data.data;
}
