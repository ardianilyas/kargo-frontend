import { PaginationParams } from "@/shared/types/pagination.type";

export const unitKeys = {
  all: (params: PaginationParams) => ["units", params] as const,
};
