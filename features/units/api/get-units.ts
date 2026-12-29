import { api } from "@/shared/api/axios";
import { ApiResponse, PaginatedData } from "@/shared/types/api-response.type";
import { Unit } from "../types/unit.types";
import { PaginationParams } from "@/shared/types/pagination.type";

export const getUnits = async (params: PaginationParams): Promise<PaginatedData<Unit>> => {
  const { data } = await api.get<ApiResponse<PaginatedData<Unit>>>("/units", {
    params
  });

  return data.data;
}
