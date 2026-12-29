"use client"

import { useValidatedPagination, useValidatePagination } from "@/shared/hooks/use-validated-pagination";
import { useGetProducts } from "../hooks/use-get-products";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ProductTableSkeleton } from "./product-table-skeleton";
import ProductActions from "./product-actions";
import ProductStatusBadge from "./product-status-badge";
import Pagination from "@/components/pagination";

export default function ProductListContent() {
  const { page, perPage, handlePageChange } = useValidatedPagination();

  const { data, isPending, isError, error } = useGetProducts({
    page, perPage
  });

  const products = data?.data;
  const can = usePermission();

  const isInvalidPage = useValidatePagination(
    page,
    data?.pagination.totalPages,
  );

  if (isPending || isInvalidPage) return <ProductTableSkeleton />

  if (isError) return <p>{error.message}</p>

  if (!products?.length) return <p>Product is empty</p>

  return (
    <div>
      <div className="mt-6 overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Status</TableHead>
              {(can("products", "update") || can("products", "delete")) && (
                <TableCell>Actions</TableCell>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product, i) => (
              <TableRow key={product.id}>
                <TableCell>{(data.pagination.from ?? 1) + i}</TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.sku}</TableCell>
                <TableCell>
                  <ProductStatusBadge isActive={product.isActive} />
                </TableCell>
                {(can("products", "update") || can("products", "delete")) && (
                  <TableCell>
                    <ProductActions key={product.id} product={product} />
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Pagination pagination={data.pagination} onPageChangeAction={handlePageChange} />
    </div>
  )
}
