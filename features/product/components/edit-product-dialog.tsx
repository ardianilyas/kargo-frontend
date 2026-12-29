"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Product } from "../types/product.types";
import { useUpdateProduct } from "../hooks/use-update-product";
import { CreateProductInput } from "../schemas/product.schema";
import { ProductForm } from "./product-form";

interface EditProductDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EditProductDialog({ product, open, onOpenChange }: EditProductDialogProps) {
  const { mutateAsync, isPending } = useUpdateProduct();

  const handleUpdate = async ( values: CreateProductInput ) => {
    await mutateAsync({
      id: product.id,
      payload: values,
    });

    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
          <DialogDescription>
            Update product information
          </DialogDescription>
        </DialogHeader>

        <ProductForm
          key={product.id}
          defaultValues={{
            name: product.name,
            description: product.description,
            unitId: product.unitId,
            categoryId: product.categoryId
          }}
          onSubmit={handleUpdate}
          isPending={isPending}
          submitLabel="Update Product"
          />
      </DialogContent>
    )}
    </Dialog>
  )
}
