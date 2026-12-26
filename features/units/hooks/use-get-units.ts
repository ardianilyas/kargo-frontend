import { useQuery } from "@tanstack/react-query"
import { unitKeys } from "../constants/unit.constants"
import { getUnits } from "../api/get-units"

export const useGetUnits = () => {
  return useQuery({
    queryKey: unitKeys.all,
    queryFn: getUnits,
  });
}
