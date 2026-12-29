import { Suspense } from "react";
import CategoryListContent from "./category-list-content";
import { CategoryTableSkeleton } from "./category-table-skeleton";

export default function CategoryList() {
  return (
   <Suspense fallback={<CategoryTableSkeleton />}>
     <CategoryListContent />
   </Suspense>
  )
}
