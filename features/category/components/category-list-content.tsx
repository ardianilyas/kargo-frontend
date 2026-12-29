"use client"

import { useValidatedPagination, useValidatePagination } from "@/shared/hooks/use-validated-pagination";
import { useGetCategories } from "../hooks/use-get-categories";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { CategoryTableSkeleton } from "./category-table-skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Pagination from "@/components/pagination";
import CategoryActions from "./category-actions";

export default function CategoryListContent() {
  const { page, perPage, handlePageChange } = useValidatedPagination();

  const { data, isPending, isError, error } = useGetCategories({
    page, perPage
  });

  const categories = data?.data;
  const can = usePermission();

  const isInvalidPage = useValidatePagination(
    page,
    data?.pagination.totalPages,
  );

  if (isPending || isInvalidPage) return <CategoryTableSkeleton />

  if (isError) return <p> {error.message} </p>

  if (!categories?.length) return <p className="mt-4"> Category is empty </p>

  return (
    <div>
      <div className="mt-6 overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              {(can("categories", "update") || can("categories", "delete")) && (
                <TableHead>Actions</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category, i) => (
              <TableRow key={category.id}>
                <TableCell> {(data.pagination.from ?? 1) + i}</TableCell>
                <TableCell> {category.name} </TableCell>
                <TableCell> {category.description} </TableCell>
                {(can("categories", "update") || can("categories", "delete")) && (
                  <TableCell>
                    <CategoryActions category={category} />
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Pagination
        pagination={data.pagination}
        onPageChangeAction={handlePageChange}
        />
    </div>
  )
}
