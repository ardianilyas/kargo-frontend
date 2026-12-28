import { PaginationParams } from "@/shared/types/pagination.type";
import { useQuery } from "@tanstack/react-query";
import { categoryKeys } from "../constants/category.constants";
import { getCategories } from "../api/get-categories";

export const useGetCategories = (params: PaginationParams) => {
  return useQuery({
    queryKey: categoryKeys.list(params),
    queryFn: () => getCategories(params),
    placeholderData: (prevData) => prevData,
  });
}
