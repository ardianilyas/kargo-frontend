import { useQuery } from "@tanstack/react-query"
import { getUnits } from "../api/get-units"

export const useGetUnits = () => {
  return useQuery({
    queryKey: ["units"],
    queryFn: getUnits,
  });
}
