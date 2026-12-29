import { PaginationParams } from "@/shared/types/pagination.type";

export const productKeys = {
  all: ["product"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (params: PaginationParams) => [...productKeys.lists(), params] as const,
}
