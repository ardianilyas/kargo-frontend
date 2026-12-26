export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T
}

export interface PaginatedData<T> {
  data: T[];
  pagination: {
    total: number;
    perPage: number;
    from: number;
    to: number;
    currentPage: number;
    nextCursor: string | null;
    prevCursor: string | null;
  }
}
