"use client";

import { useEffect } from "react";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

export function useValidatedPagination(defaultPerPage = 10) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawPage = searchParams.get("page");
  const rawPerPage = searchParams.get("perPage");

  const parsedPage = Number(rawPage);
  const parsedPerPage = Number(rawPerPage);

  const page =
    Number.isInteger(parsedPage) && parsedPage > 0
    ? parsedPage
    : 1;

  const perPage =
    Number.isInteger(parsedPerPage) &&
    parsedPerPage > 0 &&
    parsedPerPage <= 100
    ? parsedPerPage
    : defaultPerPage;

  const handlePageChange = (nextPage: number) => {
    if (!Number.isInteger(nextPage) || nextPage < 1) return;

    const params = new URLSearchParams(searchParams.toString());

    params.set("page", String(nextPage));
    params.set("perPage", String(perPage));

    router.push(`${pathname}?${params.toString()}`);
  };

  return {
    page,
    perPage,
    handlePageChange,
  };
}

export function useValidatePagination(
  page: number,
  totalPages?: number,
) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (totalPages === undefined) return;

    if (page > Math.max(totalPages, 1)) {
      const params = new URLSearchParams(searchParams.toString());

      params.set("page", "1");

      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [page, totalPages, pathname, router, searchParams]);

  return totalPages !== undefined && page > Math.max(totalPages, 1);
}
