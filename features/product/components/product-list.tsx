import { Suspense } from "react";
import ProductListContent from "./product-list-content";
import { ProductTableSkeleton } from "./product-table-skeleton";

export default function ProductList() {
  return (
    <Suspense fallback={<ProductTableSkeleton />}>
      <ProductListContent />
    </Suspense>
  )
}
