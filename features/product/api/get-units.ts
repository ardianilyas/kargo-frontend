import { Unit } from "@/features/units/types/unit.types";
import { api } from "@/shared/api/axios"
import { ApiResponse } from "@/shared/types/api-response.type";

export const getUnits = async () => {
  const { data } = await api.get<ApiResponse<Unit[]>>("/products/get-units");

  return data.data;
}
