import CreateProductDialog from "@/features/product/components/create-product-dialog";
import ProductList from "@/features/product/components/product-list";

export default function ProductPage() {
  return (
    <div>
      <h2 className="text-xl font-medium mb-2">Products</h2>
      <CreateProductDialog />
      <ProductList />
    </div>
  )
}
