"use client"

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { SupplierForm } from "./supplier-form";
import { useCreateSupplier } from "../hooks/use-create-supplier";
import { CreateSupplierInput } from "../schemas/supplier.schema";

export default function CreateSupplierDialog() {
  const [open, setOpen] = useState(false);
  const { mutateAsync, isPending } = useCreateSupplier();

  const handleCreate = async (values: CreateSupplierInput) => {
    await mutateAsync(values);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button className="w-fit">
          <PlusIcon />
          Add Supplier
        </Button>
      } />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Supplier</DialogTitle>
          <DialogDescription>
            Add a new category to your warehouse
          </DialogDescription>
        </DialogHeader>

        <SupplierForm
          onSubmit={handleCreate}
          isPending={isPending}
          />
      </DialogContent>
    </Dialog>
  )
}
