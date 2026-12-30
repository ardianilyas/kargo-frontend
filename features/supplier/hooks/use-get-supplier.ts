import { useQuery } from "@tanstack/react-query"
import { supplierKeys } from "../constants/supplier.constant"
import { getSupplier } from "../api/get-supplier"

export const useGetSupplier = (id: string) => {
  return useQuery({
    queryKey: supplierKeys.detail(id),
    queryFn: () => getSupplier(id),
    enabled: !!id
  });
}
