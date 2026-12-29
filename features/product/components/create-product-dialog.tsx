"use client"

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useCreateProduct } from "../hooks/use-create-product";
import { CreateProductInput } from "../schemas/product.schema";
import { ProductForm } from "./product-form";

export default function CreateProductDialog() {
  const [open, setOpen] = useState(false);
  const { mutateAsync, isPending } = useCreateProduct();

  const handleCreate = async (values: CreateProductInput) => {
    await mutateAsync(values);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button className="w-fit">
          <PlusIcon />
          Add Product
        </Button>
      } />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Product</DialogTitle>
          <DialogDescription>
            Add a new product to your warehouse
          </DialogDescription>
        </DialogHeader>

        <ProductForm
          onSubmit={handleCreate}
          isPending={isPending}
          />
      </DialogContent>
    </Dialog>
  )
}
