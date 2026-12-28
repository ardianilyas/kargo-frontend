import CategoryList from "@/features/category/components/category-list";
import CreateCategoryDialog from "@/features/category/components/create-category-dialog";

export default function CategoriesPage() {
  return (
    <div>
      <h2 className="text-xl font-medium mb-2">Categories</h2>
      <CreateCategoryDialog />
      <CategoryList />
    </div>
  )
}
