"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useUpdateCategory } from "../hooks/use-update-category";
import { CreateCategoryInput } from "../schemas/category.schema";
import { Category } from "../types/category.types";
import { CategoryForm } from "./category-form";

interface EditCategoryDialogProps {
  category: Category;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EditCategoryDialog({ category, open, onOpenChange }: EditCategoryDialogProps) {
  const { mutateAsync, isPending } = useUpdateCategory();

  const handleUpdate = async ( values: CreateCategoryInput ) => {
    await mutateAsync({
      id: category.id,
      payload: values,
    });

    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>
              Update category information
            </DialogDescription>
          </DialogHeader>

          <CategoryForm
            key={category.id}
            defaultValues={{
              name: category.name,
              description: category.description,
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
