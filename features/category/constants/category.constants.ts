import { PaginationParams } from "@/shared/types/pagination.type";

export const categoryKeys = {
  all: ["categories"] as const,
  lists: () => [...categoryKeys.all, "list"] as const,
  list: (params: PaginationParams) => [...categoryKeys.lists(), params] as const,
}
