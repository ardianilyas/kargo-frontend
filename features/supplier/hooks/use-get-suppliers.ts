import { PaginationParams } from "@/shared/types/pagination.type";
import { useQuery } from "@tanstack/react-query";
import { supplierKeys } from "../constants/supplier.constant";
import { getSuppliers } from "../api/get-suppliers";

export const useGetSuppliers = (params: PaginationParams) => {
  return useQuery({
    queryKey: supplierKeys.list(params),
    queryFn: () => getSuppliers(params),
    placeholderData: (prevData) => prevData,
  });
}
