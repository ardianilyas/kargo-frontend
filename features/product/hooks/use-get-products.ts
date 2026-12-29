import { PaginationParams } from "@/shared/types/pagination.type";
import { useQuery } from "@tanstack/react-query";
import { productKeys } from "../constants/product.constant";
import { getProducts } from "../api/get-products";

export const useGetProducts = (params: PaginationParams) => {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => getProducts(params),
    placeholderData: (prevData) => prevData,
  });
}
