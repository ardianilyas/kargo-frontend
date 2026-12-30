import { Suspense } from "react";
import { SupplierTableSkeleton } from "./supplier-table-skeleton";
import SupplierListContent from "./supplier-list-content";

export default function SupplierList() {
  return (
   <Suspense fallback={<SupplierTableSkeleton />}>
     <SupplierListContent />
   </Suspense>
  )
}
