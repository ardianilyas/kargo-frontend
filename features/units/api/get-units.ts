import { api } from "@/shared/api/axios";
import { ApiResponse, PaginatedData } from "@/shared/types/api-response.type";
import { Unit } from "../types/unit.types";

export const getUnits = async (): Promise<PaginatedData<Unit>> => {
  const { data } = await api.get<ApiResponse<PaginatedData<Unit>>>("/units");

  return data.data;
}
