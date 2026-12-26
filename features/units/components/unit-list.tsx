"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetUnits } from "../hooks/use-get-units";
import { Card } from "@/components/ui/card";
import { UnitActions } from "./unit-actions";
import { UnitTableSkeleton } from "./unit-table-skeleton";
import { usePermission } from "@/features/auth/hooks/use-permission";

export default function UnitList() {
  const { data, isPending, isError, error } = useGetUnits();
  const units = data?.data;
  const can = usePermission();

  if (isPending) return <UnitTableSkeleton />

  if (isError) return <p>{error.message}</p>

  if ( !units || !units.length) return <p>Unit is empty.</p>

  return (
    <div>
      <div className="mt-6 rounded-lg border overflow-hidden">
        <Table>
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
                <TableCell>{data.pagination.from + i}</TableCell>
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
    </div>
  )
}
