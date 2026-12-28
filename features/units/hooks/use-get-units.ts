import { useQuery } from "@tanstack/react-query"
import { unitKeys } from "../constants/unit.constants"
import { getUnits } from "../api/get-units"
import { PaginationParams } from "@/shared/types/pagination.type";

export const useGetUnits = (params: PaginationParams) => {
  return useQuery({
    queryKey: unitKeys.all(params),
    queryFn: () => getUnits(params),
    placeholderData: (previousData) => previousData,
  });
}
