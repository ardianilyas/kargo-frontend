import { Suspense } from "react";
import UnitListContent from "./unit-list-content";
import { UnitTableSkeleton } from "./unit-table-skeleton";

export default function UnitList() {
  return (
    <Suspense fallback={<UnitTableSkeleton />}>
      <UnitListContent />
    </Suspense>
  );
}
