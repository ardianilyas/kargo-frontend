import CreateSupplierDialog from "@/features/supplier/components/create-supplier-dialog";
import SupplierList from "@/features/supplier/components/supplier-list";

export default function SuppliersPage() {
  return (
    <div>
      <h2 className="text-xl font-medium mb-2">Suppliers</h2>
      <CreateSupplierDialog />
      <SupplierList />
    </div>
  )
}
