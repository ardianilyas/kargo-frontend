import { api } from "@/shared/api/axios";
import { CreateUnitInput } from "../schemas/unit.schema";
import { Unit } from "../types/unit.types";
import { ApiResponse } from "@/shared/types/api-response.type";

export const createUnit = async (payload: CreateUnitInput): Promise<Unit> => {
  const { data } = await api.post<ApiResponse<Unit>>("/units", payload);

  return data.data;
}
