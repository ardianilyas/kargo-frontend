import { CreateUnitDialog } from "@/features/units/components/create-unit-dialog";
import UnitList from "@/features/units/components/unit-list";

export default function UnitsPage() {
  return (
    <div>
      <h2 className="text-xl font-medium mb-2">Units</h2>
      <CreateUnitDialog />
      <UnitList />
    </div>
  )
}
