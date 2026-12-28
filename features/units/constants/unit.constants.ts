import { PaginationParams } from "@/shared/types/pagination.type";

export const unitKeys = {
  all: ["units"] as const,
  lists: () => [...unitKeys.all, "list"] as const,
  list: (params: PaginationParams) => [...unitKeys.lists(), params] as const,
};
