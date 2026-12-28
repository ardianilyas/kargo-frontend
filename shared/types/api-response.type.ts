import { PaginationMeta } from "./pagination.type";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T
}

export interface PaginatedData<T> {
  data: T[];
  pagination: PaginationMeta;
}
