export type PaginationParams = {
  page?: number;
  perPage?: number;
};

export type PaginationMeta = {
  total: number;
  perPage: number;
  from: number;
  to: number;
  currentPage: number;
  totalPages: number;
  nextPage: number | null;
  prevPage: number | null;
};

export type PaginatedResponse<T> = {
  data: T[];
  pagination: PaginationMeta;
};
