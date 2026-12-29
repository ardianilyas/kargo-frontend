"use client"

import { useState } from "react";
import { useCreateCategory } from "../hooks/use-create-category";
import { CreateCategoryInput } from "../schemas/category.schema";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { CategoryForm } from "./category-form";

export default function CreateCategoryDialog() {
  const [open, setOpen] = useState(false);
  const { mutateAsync, isPending } = useCreateCategory();

  const handleCreate = async (values: CreateCategoryInput) => {
    await mutateAsync(values);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button className="w-fit">
          <PlusIcon />
          Add Category
        </Button>
      } />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Category</DialogTitle>
          <DialogDescription>
            Add a new category to your warehouse
          </DialogDescription>
        </DialogHeader>

        <CategoryForm
          onSubmit={handleCreate}
          isPending={isPending}
          />
      </DialogContent>
    </Dialog>
  )
}
