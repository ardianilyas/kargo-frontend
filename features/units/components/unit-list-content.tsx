"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useGetUnits } from "../hooks/use-get-units";
import { UnitActions } from "./unit-actions";
import { UnitTableSkeleton } from "./unit-table-skeleton";
import { usePermission } from "@/features/auth/hooks/use-permission";
import Pagination from "@/components/pagination";
import { useRouter, useSearchParams } from "next/navigation";
import { useValidatedPagination, useValidatePagination } from "@/shared/hooks/use-validated-pagination";

export default function UnitListContent() {
  const { page, perPage, handlePageChange } =
    useValidatedPagination();

  const { data, isPending, isError, error } = useGetUnits({
    page,
    perPage,
  });

  const units = data?.data;
  const can = usePermission();

  const isInvalidPage = useValidatePagination(
    page,
    data?.pagination.totalPages,
  );

  if (isPending || isInvalidPage) {
    return <UnitTableSkeleton />;
  }

  if (isError) return <p>{error.message}</p>;

  if (!units?.length) {
    return <p className="mt-4">Unit is empty.</p>;
  }

  return (
    <div>
      <div className="mt-6 overflow-hidden rounded-lg border">
        <Table>
          <TableCaption> Total : {data.pagination.total} Data</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Abbreviation</TableHead>
              {(can("units", "update") || can("units", "delete")) && (
                <TableHead>Actions</TableHead>
              )}
            </TableRow>
          </TableHeader>

          <TableBody>
            {units.map((unit, i) => (
              <TableRow key={unit.id}>
                <TableCell>{(data.pagination.from ?? 1) + i}</TableCell>
                <TableCell>{unit.name}</TableCell>
                <TableCell>{unit.abbreviation}</TableCell>

                {(can("units", "update") || can("units", "delete")) && (
                <TableCell>
                  <UnitActions unit={unit} />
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
  );
}
