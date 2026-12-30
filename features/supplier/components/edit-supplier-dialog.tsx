"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SupplierForm } from "./supplier-form";
import { Supplier } from "../types/supplier.type";
import { useUpdateSupplier } from "../hooks/use-update-supplier";
import { CreateSupplierInput } from "../schemas/supplier.schema";

interface EditSupplierDialogProps {
  supplier: Supplier;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EditSupplierDialog({ supplier, open, onOpenChange }: EditSupplierDialogProps) {
  const { mutateAsync, isPending } = useUpdateSupplier();

  const handleUpdate = async ( values: CreateSupplierInput ) => {
    await mutateAsync({
      id: supplier.id,
      payload: values,
    });

    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Supplier</DialogTitle>
          <DialogDescription>
            Update category information
          </DialogDescription>
        </DialogHeader>

        <SupplierForm
          key={supplier.id}
          defaultValues={{
            name: supplier.name,
            contactPerson: supplier.contactPerson,
            phone: supplier.phone,
            email: supplier.email,
            address: supplier.address,
          }}
          onSubmit={handleUpdate}
          isPending={isPending}
          submitLabel="Update Category"
          />
      </DialogContent>
    )}
    </Dialog>
  )
}
