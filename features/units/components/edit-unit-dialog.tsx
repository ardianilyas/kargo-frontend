"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Unit } from "../types/unit.types";
import { CreateUnitInput } from "../schemas/unit.schema";
import { useUpdateUnit } from "../hooks/use-update-unit";
import { UnitForm } from "./unit-form";

interface EditUnitDialogProps {
  unit: Unit;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const EditUnitDialog = ({
  unit,
  open,
  onOpenChange,
}: EditUnitDialogProps) => {
  const { mutateAsync, isPending } = useUpdateUnit();

  const handleUpdate = async (values: CreateUnitInput) => {
    await mutateAsync({
      id: unit.id,
      payload: values,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Unit</DialogTitle>
          <DialogDescription>
            Update measurement unit information.
          </DialogDescription>
        </DialogHeader>

        <UnitForm
          key={unit.id}
          defaultValues={{
            name: unit.name,
            abbreviation: unit.abbreviation,
          }}
          onSubmit={handleUpdate}
          isPending={isPending}
          submitLabel="Update Unit"
          />
      </DialogContent>
    )}
    </Dialog>
  );
};
