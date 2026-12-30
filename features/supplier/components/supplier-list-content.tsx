"use client"

import { useValidatedPagination, useValidatePagination } from "@/shared/hooks/use-validated-pagination";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Pagination from "@/components/pagination";
import { useGetSuppliers } from "../hooks/use-get-suppliers";
import { SupplierTableSkeleton } from "./supplier-table-skeleton";
import SupplierActions from "./supplier-actions";
import { SupplierStatusSwitch } from "./supplier-status-switch";
import SupplierStatusBadge from "./supplier-status-badge";

export default function SupplierListContent() {
  const { page, perPage, handlePageChange } = useValidatedPagination();

  const { data, isPending, isError, error } = useGetSuppliers({
    page, perPage
  });

  const suppliers = data?.data;
  const can = usePermission();

  const isInvalidPage = useValidatePagination(
    page,
    data?.pagination.totalPages,
  );

  if (isPending || isInvalidPage) return <SupplierTableSkeleton />

  if (isError) return <p>{error.message}</p>

  if (!suppliers?.length) return <p>Supplier is empty</p>

  return (
    <div>
      <div className="mt-6 overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              {(can("suppliers", "update")) && (
                <TableHead>Actions</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {suppliers.map((supplier, i) => (
              <TableRow key={supplier.id}>
                <TableCell>{(data.pagination.from ?? 1) + i}</TableCell>
                <TableCell>{supplier.name}</TableCell>
                <TableCell>{supplier.code}</TableCell>
                <TableCell>{supplier.email}</TableCell>
                <TableCell>
                  {(can("suppliers", "changeStatus")) ? (
                    <SupplierStatusSwitch id={supplier.id} isActive={supplier.isActive} />
                  ) : (
                    <SupplierStatusBadge isActive={supplier.isActive} />
                  )}
                </TableCell>
                {(can("suppliers", "update")) && (
                  <TableCell>
                    <SupplierActions supplier={supplier} />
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
